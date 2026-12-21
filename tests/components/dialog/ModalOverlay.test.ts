import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref, type PropType } from "vue";
import { DialogRoot } from "reka-ui";
import ModalOverlay from "@glass/components/dialog/ModalOverlay.vue";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const DialogHost = defineComponent({
    props: { veil: { type: Boolean, default: false } },
    setup(props) {
        return () =>
            h(DialogRoot, { open: true }, () => h(ModalOverlay, { veil: props.veil }));
    },
});

const AlphaHost = defineComponent({
    props: {
        alpha: { type: Number as unknown as PropType<number | null>, default: null },
    },
    setup(props) {
        return () =>
            h(DialogRoot, { open: true }, () =>
                h(ModalOverlay, { opacity: props.alpha, forceMount: true }),
            );
    },
});

// A mount a failing expectation leaves behind is unmounted here, so the next test starts
// on an empty page.
const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount();
    document.body.innerHTML = "";
});

describe("ModalOverlay", () => {
    // The weight is the host's, through the dialog family's `scrim` (below); unset, the
    // scrim paints the one default material.
    it("paints the default scrim material, dim only", () => {
        const wrapper = mount(DialogHost, { attachTo: document.body });
        const overlay = document.querySelector("[data-state]") as HTMLElement;
        expect(overlay.classList.contains("bg-overlay-scrim")).toBe(true);
        // The `backdrop-filter` wash is gone: a blur pulls bright neighbours into every
        // sampled pixel, so it measurably BRIGHTENED the page it was meant to recede.
        expect(overlay.className).not.toMatch(/backdrop-filter/);
        wrapper.unmount();
    });

    // The shared `.glass-focus-veil` is the re-derived primitive the scrim composes, and
    // the retired `backdrop="graded"` knob (which gated the old brightening recipe) is
    // gone. What survives is a GEOMETRY selector, not an opt-in: the veil's core is fixed
    // at the viewport centre, so it is true for a centred plate and false for an
    // edge-anchored one.
    it("composes the shared focus veil when the caller asks for it", () => {
        const wrapper = mount(DialogHost, { attachTo: document.body, props: { veil: true } });
        const veil = document.querySelector(".glass-focus-veil") as HTMLElement;
        expect(veil).not.toBeNull();
        expect(veil.getAttribute("aria-hidden")).toBe("true");
        wrapper.unmount();
    });

    it("paints NO veil by default — the dim is the whole scrim", () => {
        const wrapper = mount(DialogHost, { attachTo: document.body });
        expect(document.querySelector(".glass-focus-veil")).toBeNull();
        const overlay = document.querySelector("[data-state]") as HTMLElement;
        expect(overlay.classList.contains("bg-overlay-scrim")).toBe(true);
        wrapper.unmount();
    });

    // The scrim holds NO law: its surface computes the alpha off the SAME live scalar
    // it reads itself (`scrimOpacity` on the slide, `scrimDetentOpacity` on the rung),
    // so the two never desync through an interrupt and the scrim carries one knob.
    it("paints the alpha it is handed and drops the sheet-animate fade keyframe", () => {
        const wrapper = mount(AlphaHost, {
            attachTo: document.body,
            props: { alpha: 0.75 },
        });
        const overlay = document.querySelector("[data-state]") as HTMLElement;
        expect(overlay).not.toBeNull();
        // scrimOpacity(0.25) === 0.75.
        expect(overlay.style.opacity).toBe("0.75");
        expect(overlay.classList.contains("sheet-animate")).toBe(false);
        wrapper.unmount();
    });

    // The veil follows the scrim's spring only while the scrim moves. At rest (1) its
    // opacity and its clocks are the sheet's, so the site's opaque switch fades it out and
    // back rather than an inline `transition: none` stepping it in one frame.
    it("hands the veil the scrim's alpha only while the scrim moves", async () => {
        const alpha = ref(0.6);
        const wrapper = mount(
            defineComponent({
                setup: () => () =>
                    h(DialogRoot, { open: true }, () =>
                        h(ModalOverlay, { veil: true, opacity: alpha.value, forceMount: true }),
                    ),
            }),
            { attachTo: document.body },
        );
        mounted.push(wrapper);
        const veil = () => document.querySelector(".glass-focus-veil") as HTMLElement;
        expect(veil().style.opacity).toBe("0.6");
        expect(veil().style.transition).toBe("none");
        alpha.value = 1;
        await nextTick();
        expect(veil().style.opacity).toBe("");
        expect(veil().style.transition).toBe("");
    });

    // The COMPOSITION half of the geometry claim. Its negative twin — a side sheet
    // paints no veil — is `tests/components/sheet/sheet-graded-edge.test.ts`.
    it("is asked for the veil by the CENTRED plate", async () => {
        const Host = defineComponent(() => () =>
            h(Dialog, { open: true }, () =>
                h(DialogContent, null, () => [
                    h(DialogTitle, null, () => "Centred"),
                    h(DialogDescription, null, () => "Body"),
                ]),
            ),
        );
        const wrapper = mount(Host, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();
        expect(document.querySelector(".glass-focus-veil")).not.toBeNull();
        wrapper.unmount();
    });

    // Null comes only from a surface whose motion is off: its plate stands and goes at once,
    // and a fade of the scrim's own would leave it dimming the page after the plate is gone.
    it("takes no fade keyframe and no opacity override when the alpha is null", () => {
        const wrapper = mount(AlphaHost, {
            attachTo: document.body,
            props: { alpha: null },
        });
        const overlay = document.querySelector("[data-state]") as HTMLElement;
        expect(overlay).not.toBeNull();
        expect(overlay.classList.contains("sheet-animate")).toBe(false);
        expect(overlay.style.opacity).toBe("");
        wrapper.unmount();
    });

    it.each([
        ["a Dialog", `<DialogContent motion="off"><DialogTitle>T</DialogTitle></DialogContent>`],
        ["a side sheet", `<SheetContent side="right" motion="off"><DialogTitle>T</DialogTitle></SheetContent>`],
        ["a detented sheet", `<SheetContent side="bottom" :detents="[0.5, 1]" motion="off"><DialogTitle>T</DialogTitle></SheetContent>`],
    ])("under %s with motion off, stands whole and goes with the close", async (_name, inner) => {
        const open = ref(false);
        const Host = defineComponent({
            components: { Dialog, DialogContent, DialogTitle, SheetContent },
            setup: () => ({ open }),
            template: `<Dialog :open="open">${inner}</Dialog>`,
        });
        const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
        const scrim = () => document.querySelector<HTMLElement>('[data-slot="modal-scrim"]');
        open.value = true;
        await nextTick();
        await nextTick();
        expect(scrim()).not.toBeNull();
        expect(scrim()!.classList.contains("sheet-animate")).toBe(false);
        expect(scrim()!.style.opacity).toBe("");
        open.value = false;
        for (let tick = 0; tick < 3; tick += 1) await nextTick();
        expect(scrim()).toBeNull();
        wrapper.unmount();
    });
    it.each([
        ["subtle", "bg-overlay-scrim-subtle"],
        ["default", "bg-overlay-scrim"],
        ["strong", "bg-overlay-scrim-strong"],
    ])("takes the %s weight from a Dialog, a sheet and a palette", async (weight, fill) => {
        const { CommandDialog } = await import("@glass/components/command");
        for (const inner of [
            `<Dialog :open="true"><DialogContent scrim="${weight}"><DialogTitle>T</DialogTitle><DialogDescription>D</DialogDescription></DialogContent></Dialog>`,
            `<Dialog :open="true"><SheetContent side="right" scrim="${weight}"><DialogTitle>T</DialogTitle><DialogDescription>D</DialogDescription></SheetContent></Dialog>`,
            `<CommandDialog :open="true" scrim="${weight}"><DialogTitle>T</DialogTitle><DialogDescription>D</DialogDescription></CommandDialog>`,
        ]) {
            const Host = defineComponent({
                components: { CommandDialog, Dialog, DialogContent, DialogDescription, DialogTitle, SheetContent },
                template: inner,
            });
            const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
            mounted.push(wrapper);
            await nextTick();
            const scrim = document.querySelector<HTMLElement>('[data-slot="modal-scrim"]')!;
            expect(scrim.classList.contains(fill)).toBe(true);
            expect([...scrim.classList].filter((c) => c.startsWith("bg-overlay-scrim"))).toEqual([fill]);
            const plate = document.querySelector<HTMLElement>(
                '[data-slot="dialog-content"], [data-slot="sheet-content"]',
            )!;
            expect(plate.dataset.scrim).toBe(weight);
            mounted.pop()!.unmount();
        }
    });

    it("firms a light Dialog's plate under the strong scrim, short of the reduced-transparency plate", () => {
        const css = readFileSync(
            resolve(__dirname, "../../../src/components/dialog/styles.css"),
            "utf8",
        ).replace(/\/\*[\s\S]*?\*\//g, "");
        const strong = css.indexOf('[data-scrim="strong"]:not(.dark *))');
        const half = css.indexOf('[data-surface="glass"]:not(.dark *)) {\n        --glass-level: 0.5;');
        const clear = css.indexOf("@media (prefers-reduced-transparency: reduce)");
        expect(css.slice(strong).match(/--glass-level:\s*([\d.]+)/)?.[1]).toBe("0.3");
        // After the half plate, so it wins over it; before the reduced-transparency plate,
        // which still wins over it.
        expect(half).toBeGreaterThan(-1);
        expect(strong).toBeGreaterThan(half);
        expect(clear).toBeGreaterThan(strong);
    });

    it("firms a light glass sheet's plate and seats its muted ink under the strong scrim", () => {
        const read = (path: string) =>
            readFileSync(resolve(__dirname, "../../../src", path), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
        const sheet = read("components/sheet/styles.css");
        const strong = '[data-slot="sheet-content"][data-surface="glass"][data-scrim="strong"]:not(.dark *)';
        const at = sheet.indexOf(strong);
        expect(sheet.slice(at).match(/--glass-level:\s*([\d.]+)/)?.[1]).toBe("0.3");
        // Reduced transparency still lays it down solid.
        const clear = sheet.indexOf("@media (prefers-reduced-transparency: reduce)", at);
        expect(sheet.slice(clear).match(/--glass-level:\s*([\d.]+)/)?.[1]).toBe("0");
        expect(sheet.slice(clear).indexOf(strong)).toBeGreaterThan(-1);
        // Its muted inks ride the carriers: the on-glass inks at any other weight, the seat
        // under the strong scrim.
        const ink = read("styles/glass/surface-axis.css");
        const body = (selector: string) => {
            const at = ink.indexOf(`:where(${selector})`);
            expect(at, selector).toBeGreaterThan(-1);
            return ink.slice(ink.indexOf("{", at), ink.indexOf("}", at));
        };
        // The carriers hold their inks in every scheme: a carrier given a value only in
        // light rests at its initial transparent in dark, and a flip to light tweens it up
        // from transparent, blanking the muted lines. The pointers to them stay light only.
        const carriers = body('[data-slot="sheet-content"][data-surface="glass"]');
        expect(carriers).toMatch(/--_plate-muted:\s*var\(--on-glass-muted\);/);
        expect(carriers).toMatch(/--_plate-muted-strong:\s*var\(--on-glass-muted-strong\);/);
        const lightOnly = ink.match(/:where\([^)]*:not\(\.dark \*\)\)\s*\{[^}]*\}/g) ?? [];
        for (const rule of lightOnly) {
            if (!rule.includes('[data-slot="sheet-content"][data-surface="glass"]:not')) continue;
            expect(rule).not.toMatch(/--_plate-muted(-strong)?:\s*var\(--on-glass/);
        }
        const sheetSeat = body('[data-slot="sheet-content"][data-surface="glass"]:not(.dark *)');
        expect(sheetSeat).toMatch(/--muted-foreground:\s*var\(--_plate-muted\);/);
        expect(sheetSeat).toMatch(/--muted-foreground-strong:\s*var\(--_plate-muted-strong\);/);
        const strongSeat = body(strong);
        expect(strongSeat).toMatch(/--_plate-muted:\s*hsl\(28 25% 22%\);/);
        expect(strongSeat).toMatch(/--_plate-muted-strong:\s*hsl\(28 25% 22%\);/);
    });

    it("tweens the plate's level and the sheet's muted inks on the scrim's clock", () => {
        const read = (path: string) =>
            readFileSync(resolve(__dirname, "../../../src", path), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
        const css = read("components/dialog/styles.css");
        const scrimClock = css
            .match(/:where\(\[data-slot="modal-scrim"\]\)\s*\{\s*transition:\s*background-color ([^;]*);/)?.[1];
        expect(scrimClock).toBe("var(--duration-normal) var(--ease-standard)");
        const legs = css.match(/--_plate-fade:([^;]*);/)?.[1] ?? "";
        const named = legs.split(",").map((leg) => leg.trim().split(/\s+/));
        // The edge and the frost ride with them, so a site's runtime `data-glass="opaque"`
        // firms the plate over the same clock.
        expect(named.map(([property]) => property)).toEqual([
            "--glass-level",
            "--_plate-muted",
            "--_plate-muted-strong",
            "border-color",
            "backdrop-filter",
        ]);
        for (const [, ...clock] of named) expect(clock.join(" ")).toBe(scrimClock);
        // The carriers interpolate: registered colours, each the sheet's own.
        const axis = read("styles/glass/surface-axis.css");
        for (const carrier of ["--_plate-muted", "--_plate-muted-strong"]) {
            const reg = axis.match(new RegExp(`@property ${carrier}\\s*\\{([^}]*)\\}`))?.[1] ?? "";
            expect(reg, carrier).toMatch(/syntax:\s*"<color>"/);
            expect(reg, carrier).toMatch(/inherits:\s*false/);
        }
        // Where no spring writes the list (a detented sheet, motion off) the stylesheet adds
        // it to the floating rung's legs; under Reduce Motion it keeps its clock, a carve
        // past the zero clock as the scrim's fill is.
        expect(css).toMatch(/\[data-detents\][\s\S]*?\{[^}]*outline-color[^;]*,\s*var\(--_plate-fade\);/);
        const reduced = css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)"));
        expect(reduced).toMatch(
            /:where\(\[data-slot="dialog-content"\], \[data-slot="sheet-content"\]\)\s*\{\s*transition:\s*var\(--_plate-fade\) !important;/,
        );
    });

    it("writes the plate's weight legs, not none, while its spring drives it; a non-modal plate carries no weight", async () => {
        const { CommandDialog } = await import("@glass/components/command");
        for (const [inner, slot] of [
            [`<Dialog :open="true"><DialogContent scrim="strong"><DialogTitle>T</DialogTitle><DialogDescription>D</DialogDescription></DialogContent></Dialog>`, "dialog-content"],
            [`<Dialog :open="true"><SheetContent side="right" scrim="strong"><DialogTitle>T</DialogTitle><DialogDescription>D</DialogDescription></SheetContent></Dialog>`, "sheet-content"],
            [`<CommandDialog :open="true" scrim="strong"><DialogTitle>T</DialogTitle><DialogDescription>D</DialogDescription></CommandDialog>`, "dialog-content"],
        ]) {
            const Host = defineComponent({
                components: { CommandDialog, Dialog, DialogContent, DialogDescription, DialogTitle, SheetContent },
                template: inner,
            });
            const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
            mounted.push(wrapper);
            await nextTick();
            const plate = document.querySelector<HTMLElement>(`[data-slot="${slot}"]`)!;
            expect(plate.style.transition, inner).toBe("var(--_plate-fade)");
            mounted.pop()!.unmount();
        }
        for (const inner of [
            `<Dialog :open="true" :modal="false"><DialogContent scrim="strong"><DialogTitle>T</DialogTitle><DialogDescription>D</DialogDescription></DialogContent></Dialog>`,
            `<Dialog :open="true" :modal="false"><SheetContent side="right" scrim="strong"><DialogTitle>T</DialogTitle><DialogDescription>D</DialogDescription></SheetContent></Dialog>`,
        ]) {
            const Host = defineComponent({
                components: { Dialog, DialogContent, DialogDescription, DialogTitle, SheetContent },
                template: inner,
            });
            const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
            mounted.push(wrapper);
            await nextTick();
            const plate = document.querySelector<HTMLElement>(
                '[data-slot="dialog-content"], [data-slot="sheet-content"]',
            )!;
            expect(plate.hasAttribute("data-scrim"), inner).toBe(false);
            mounted.pop()!.unmount();
        }
    });

    it("cross-fades the fill when the weight changes on an open modal", () => {
        const css = readFileSync(
            resolve(__dirname, "../../../src/components/dialog/styles.css"),
            "utf8",
        ).replace(/\/\*[\s\S]*?\*\//g, "");
        const rule = css.match(/:where\(\[data-slot="modal-scrim"\]\)\s*\{([^}]*)\}/)?.[1] ?? "";
        expect(rule).toMatch(
            /transition:\s*background-color var\(--duration-normal\) var\(--ease-standard\)/,
        );
        // Reduce Motion keeps it with no carve of its own: the normal clock is held to
        // 150 ms there, so the fade runs and moves nothing.
        expect(css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)"))).not.toContain("modal-scrim");
        const motion = readFileSync(
            resolve(__dirname, "../../../src/styles/tokens/scheme-motion.css"),
            "utf8",
        ).replace(/\/\*[\s\S]*?\*\//g, "");
        const reducedTokens = motion.slice(motion.indexOf("@media (prefers-reduced-motion: reduce)"));
        expect(reducedTokens).toMatch(/--duration-normal:\s*0\.15s;/);
    });
});
