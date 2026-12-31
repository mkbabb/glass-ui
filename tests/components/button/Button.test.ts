// BK #80 W-BUTTON — the button lane's executable.
//
// TWO HOMES BECOME ONE. This file used to live at `tests/components/ui/button/`, a
// directory hop nothing in the tree explains and no other component's contract uses.
// It is here now, beside `tests/components/card/`, which is where a component's
// contract lives.
//
// SEATS +0. The lane's five §5 clauses (MATERIAL · FOCUS · STATE · RUNG · TONE) are
// EXECUTION-TIME PROBES, not gate seats: what a node runner can decide about them it
// decides here as ordinary cases over the component's own bytes, and what only paint
// can decide (resolved blur, resolved α, contrast ratios, pairwise pixel deltas) is
// owed to the π battery at #10 and is not faked with a jsdom `getComputedStyle` that
// applies no stylesheet. The register receipt is byte-identical across this cut.

import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import * as buttonModule from "@glass/components/button";
import { Button } from "@glass/components/button";

const STYLES = "src/components/button/styles.css";
const BASE = "src/styles/utilities/base.css";
const read = (path: string): string => readFileSync(path, "utf8");
/** The declarations only — a rule quoted inside a comment is not a rule. */
const live = (path: string): string => read(path).replace(/\/\*[\s\S]*?\*\//g, "");
/** Past Vue's next frame and the end of a transition that measures no clock. */
const frames = (): Promise<void> =>
    new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done))));

describe("Button — the command contract", () => {
    it("defaults to an ordinary native command", () => {
        const wrapper = mount(Button, { slots: { default: "Save" } });
        const button = wrapper.get("button");

        expect(button.attributes("type")).toBe("button");
        expect(button.attributes("data-emphasis")).toBe("secondary");
        expect(button.attributes("data-tone")).toBe("neutral");
        expect(button.attributes("data-size")).toBe("md");
        expect(button.classes()).toContain("button");
        expect(button.find(".cartoon-cast").exists()).toBe(false);
        expect("buttonVariants" in buttonModule).toBe(false);
    });

    it("publishes semantic emphasis, tone, size, and icon geometry", () => {
        const wrapper = mount(Button, {
            props: {
                emphasis: "primary",
                tone: "destructive",
                size: "sm",
                iconOnly: true,
            },
            attrs: { "aria-label": "Delete item" },
            slots: { default: "×" },
        });
        const button = wrapper.get("button");

        expect(button.attributes("data-emphasis")).toBe("primary");
        expect(button.attributes("data-tone")).toBe("destructive");
        expect(button.attributes("data-size")).toBe("sm");
        expect(button.attributes("data-icon-only")).toBe("true");
        expect(button.attributes("aria-label")).toBe("Delete item");
    });

    it("hands pointer and keyboard feedback to one hydrated press owner", async () => {
        vi.useFakeTimers();
        const wrapper = mount(Button, { slots: { default: "Save" } });
        const button = wrapper.get("button");

        try {
            expect(button.attributes("data-press-armed")).toBe("");
            await button.trigger("keydown", { key: "Enter" });
            await vi.advanceTimersByTimeAsync(400);
            expect(
                Number(
                    (button.element as HTMLElement).style.getPropertyValue(
                        "--glass-btn-press-t",
                    ),
                ),
            ).toBeGreaterThan(0.9);

            await button.trigger("blur");
            await vi.advanceTimersByTimeAsync(600);
            expect(
                Number(
                    (button.element as HTMLElement).style.getPropertyValue(
                        "--glass-btn-press-t",
                    ),
                ),
            ).toBeLessThan(0.1);
        } finally {
            wrapper.unmount();
            vi.useRealTimers();
        }
    });

    it("normalizes native disabled Booleanish values", async () => {
        const wrapper = mount(Button, {
            props: { disabled: "true" },
            slots: { default: "Save" },
        });
        expect((wrapper.get("button").element as HTMLButtonElement).disabled).toBe(
            true,
        );

        await wrapper.setProps({ disabled: "false" });
        expect((wrapper.get("button").element as HTMLButtonElement).disabled).toBe(
            false,
        );
    });

    it("preserves an asChild link and suppresses disabled activation", () => {
        const active = mount({
            components: { Button },
            template: '<Button as-child><a href="/docs">Docs</a></Button>',
        });
        const link = active.get("a");
        expect(link.attributes("href")).toBe("/docs");
        expect(link.attributes("data-slot")).toBe("button");
        expect(link.attributes("type")).toBeUndefined();
        expect(link.classes()).toContain("glass-capsule-hover");

        const disabled = mount({
            components: { Button },
            template: '<Button as-child disabled><a href="/docs">Docs</a></Button>',
        });
        const disabledLink = disabled.get("a");
        const event = new MouseEvent("click", { bubbles: true, cancelable: true });
        disabledLink.element.dispatchEvent(event);
        expect(disabledLink.attributes("aria-disabled")).toBe("true");
        expect(disabledLink.classes()).not.toContain("glass-capsule-hover");
        expect(event.defaultPrevented).toBe(true);
    });
});

describe("Button §5 MATERIAL — one owner, one attribute", () => {
    it("declares no backdrop-filter of its own", () => {
        // The material is `.glass-capsule`'s. A second declaration here is a second
        // owner, and on HEAD the louder rung's own declaration resolved to `none`
        // (`--glass-blur-deep` is scoped to `.glass-deep`, which the host did not
        // carry) while beating the capsule's working fallback on specificity.
        expect(live(STYLES)).not.toMatch(/backdrop-filter/);
    });

    it("never writes a BARE plate token into the capsule's fill", () => {
        const writes = live(STYLES).match(/--glass-capsule-fill:[\s\S]*?;/g) ?? [];
        expect(writes.length).toBeGreaterThan(0);
        for (const write of writes) {
            // Every write COMPOSES over `--glass-veil` — the element-composed plate,
            // so the tier, the earned-darken clamp and `--glass-level` all survive
            // inside the mix instead of being replaced by a `:root`-baked literal.
            expect(write).toMatch(/color-mix\(/);
            expect(write).toMatch(/var\(--glass-veil\)/);
            expect(write).not.toMatch(/var\(--glass-plate-[a-z]+\)/);
        }
    });

    it("mounts exactly one plate class, and it is not a ladder rung", () => {
        for (const emphasis of ["primary", "secondary"] as const) {
            const classes = mount(Button, {
                props: { emphasis },
                slots: { default: "Save" },
            }).classes();
            expect(classes).toContain("glass-capsule");
            expect(classes).not.toContain("glass-specular-track");
            for (const rung of [
                "glass-wash",
                "glass-quiet",
                "glass-resting",
                "glass-floating",
                "glass-overlay",
            ]) {
                expect(classes).not.toContain(rung);
            }
        }
    });

    it("primary carries `.glass-deep` AND the depth grade that makes it a button", () => {
        // Without the grade the registered `initial-value: 1` paints the 16px MENU
        // ceiling on a button: the tier map keys on the ladder classes this host
        // deliberately does not carry, so nothing else can supply it.
        expect(
            mount(Button, { props: { emphasis: "primary" } }).classes(),
        ).toContain("glass-deep");
        expect(live(STYLES)).toMatch(
            /\[data-emphasis="primary"\]\s*\{[^}]*--glass-depth:\s*var\(--glass-depth-content\)/,
        );
        // …and the two rungs it separates from are DIFFERENT rungs on both axes.
        expect(live(STYLES)).toMatch(
            /\[data-emphasis="secondary"\]\s*\{[^}]*--glass-veil-tier:\s*var\(--glass-veil-quiet\)[^}]*--glass-blur-floating:\s*var\(--glass-blur-quiet\)/,
        );
    });

    it("glass is decided by emphasis alone — a destructive command is still glass", () => {
        const classes = mount(Button, {
            props: { emphasis: "secondary", tone: "destructive" },
        }).classes();
        expect(classes).toContain("glass-capsule");
    });
});

describe("Button §5 FOCUS — an indicator that exists and mutates nothing", () => {
    it("the shared ring is an outline, and writes neither box-shadow nor radius", () => {
        const rule = live(BASE).match(/\.focus-ring:focus-visible\s*\{([\s\S]*?)\}/);
        expect(rule).not.toBeNull();
        expect(rule![1]).toMatch(/outline:\s*var\(--focus-ring-width\)\s*solid\s+var\(--focus-ring-color\);/);
        expect(rule![1]).not.toMatch(/box-shadow/);
        expect(rule![1]).not.toMatch(/border-radius/);
    });

    it("`.interactive-item` takes the same inversion", () => {
        const rule = live(BASE).match(
            /\.interactive-item:focus-visible\s*\{([\s\S]*?)\}/,
        );
        expect(rule).not.toBeNull();
        expect(rule![1]).toMatch(/outline:\s*var\(--focus-ring-width\)\s*solid/);
        expect(rule![1]).not.toMatch(/box-shadow/);
    });

    it("every mounted cell composes the ring — no cell is left without one", () => {
        for (const emphasis of ["primary", "secondary", "quiet", "text"] as const) {
            for (const tone of ["neutral", "destructive"] as const) {
                expect(
                    mount(Button, { props: { emphasis, tone } }).classes(),
                ).toContain("focus-ring");
            }
        }
    });
});

describe("Button §5 STATE — three states that differ", () => {
    it("a loading command keeps its focus seat and its own cursor", async () => {
        const wrapper = mount(Button, {
            props: { loading: true },
            slots: { default: "Saving" },
        });
        const button = wrapper.get("button");

        // NOT natively disabled: `disabled` takes it out of the tab order and puts
        // `pointer-events: none` in front of the cursor that explains the state.
        expect((button.element as HTMLButtonElement).disabled).toBe(false);
        expect(button.attributes("data-loading")).toBe("true");
        expect(button.attributes("aria-busy")).toBe("true");
        // …and it shows the library's ONE work-in-flight mark.
        expect(button.find(".glass-dot-ring").exists()).toBe(true);

        await wrapper.setProps({ loading: false });
        expect(button.attributes("aria-busy")).toBeUndefined();
        // The mark leaves under its <Transition>, the clock its slot closes on, and is
        // hidden once the leave ends.
        const mark = button.get(".button-mark");
        expect(mark.classes()).toContain("glass-dot-ring-leave-active");
        await frames();
        expect((mark.element as HTMLElement).style.display).toBe("none");
    });

    it("work that starts again while the mark leaves turns the same mark back", async () => {
        const wrapper = mount(Button, { slots: { default: "Saving" } });
        const button = wrapper.get("button");
        expect(button.find(".button-mark").exists()).toBe(false);

        await wrapper.setProps({ loading: true });
        const mark = button.get(".button-mark").element;
        const ring = button.get(".glass-dot-ring").element;
        expect(mark.classList).toContain("glass-dot-ring-enter-from");
        await frames();

        await wrapper.setProps({ loading: false });
        expect(mark.classList).toContain("glass-dot-ring-leave-active");
        await wrapper.setProps({ loading: true });
        // The same slot and ring, out of the leave: a new one would open from no width
        // and move the label back by what the leaving one still held.
        expect(button.findAll(".glass-dot-ring")).toHaveLength(1);
        expect(button.get(".button-mark").element).toBe(mark);
        expect(button.get(".glass-dot-ring").element).toBe(ring);
        expect(mark.classList).not.toContain("glass-dot-ring-leave-active");
        expect(mark.classList).not.toContain("glass-dot-ring-leave-to");
        await frames();
        expect((mark as HTMLElement).style.display).not.toBe("none");
    });

    it("an asChild command that is loading stays its child and shows no mark", () => {
        const wrapper = mount({
            components: { Button },
            template: '<Button as-child loading><a href="/docs">Docs</a></Button>',
        });
        const link = wrapper.get("a");
        expect(link.attributes("data-slot")).toBe("button");
        expect(link.attributes("aria-busy")).toBe("true");
        expect(wrapper.find(".glass-dot-ring").exists()).toBe(false);
    });

    it("a loading command still refuses to activate — including a form submit", () => {
        const onSubmit = vi.fn();
        const wrapper = mount({
            components: { Button },
            setup: () => ({ onSubmit }),
            template:
                '<form @submit.prevent="onSubmit"><Button type="submit" loading>Saving</Button></form>',
        });
        (wrapper.get("button").element as HTMLButtonElement).click();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it("disabled dims the INK and nothing else — no blanket opacity, no pointer kill", () => {
        const rule = live(STYLES).match(
            /\.button:disabled,\s*\.button\[aria-disabled="true"\]\s*\{([\s\S]*?)\}/,
        );
        expect(rule).not.toBeNull();
        expect(rule![1]).not.toMatch(/(^|[^-])opacity:/);
        expect(rule![1]).not.toMatch(/pointer-events/);
        expect(rule![1]).toMatch(/--button-ink:\s*oklch\(from/);
        expect(rule![1]).toMatch(/cursor:\s*not-allowed/);
    });

    it("the surface cross-fade survives reduced motion", () => {
        // HEAD zeroed the WHOLE list under PRM on a component that declared no
        // transition of its own, so the rule existed only to clobber the composed
        // surface legs that `base.css`'s own doctrine says survive PRM. The press's
        // reduced-motion rule re-points its fill and leaves the list alone; the other
        // eases the in-flight mark's slot (the next case).
        const css = live(STYLES);
        const prm = [...css.matchAll(/@media \(prefers-reduced-motion: reduce\)/g)].map((m) => {
            let depth = 0;
            const open = css.indexOf("{", m.index);
            for (let i = open; i < css.length; i++) {
                if (css[i] === "{") depth++;
                if (css[i] === "}" && --depth === 0) return css.slice(open, i + 1);
            }
            return css.slice(open);
        });
        expect(prm).toHaveLength(2);
        const press = prm.filter((block) => /--glass-veil-rung:/.test(block));
        expect(press).toHaveLength(1);
        expect(press[0]).not.toMatch(/transition/);
        const base = live(STYLES).match(/\.button\s*\{([\s\S]*?)\n    \}/);
        expect(base![1]).toMatch(/transition:[\s\S]*background-color/);
        expect(base![1]).toMatch(/scale var\(--transition-liquid-spatial-duration\)/);
    });

    it("under reduced motion the mark's slot eases its width and fades, in the reduced-motion layer", () => {
        // The layer's zero clock would land the mark and its gap in one frame, moving the
        // label and every neighbour; a rule in that layer outweighs it, and a site's own
        // unlayered rule still outranks both.
        const css = live(STYLES);
        const layer = css.slice(css.indexOf("@layer reduced-motion"));
        expect(layer).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
        const slot = layer.match(/\.button > \.button-mark\s*\{([^}]*)\}/);
        expect(slot![1]).toContain("transition-property: opacity, inline-size, margin-inline-end;");
        expect(slot![1]).toContain("transition-duration: min(var(--spring-dock-exit-duration), 150ms);");
        expect(slot![1]).toContain("transition-timing-function: var(--exit-curve);");
        expect(layer).toMatch(/\.button-mark\.glass-dot-ring-enter-from\s*\{\s*opacity: 0;/);
        // The ring keeps its size and stays open: nothing scales or fuses.
        expect(layer).toMatch(/\.glass-dot-ring\s*\{[^}]*--dot-ring-extent: 1;/);
    });
});

describe("Button §5 RUNG — four boxes, one derived pad, one gap pair, three faces", () => {
    it("`size` is exactly four members and every one is a real rung", () => {
        const sizes = ["xs", "sm", "md", "lg"] as const;
        for (const size of sizes) {
            expect(mount(Button, { props: { size } }).attributes("data-size")).toBe(
                size,
            );
        }
        const css = live(STYLES);
        expect(css.match(/\[data-size="[a-z]+"\]/g)?.length).toBe(3); // md is the base
        expect(css).not.toMatch(/\[data-size="(xl|icon|default)"\]/);
    });

    // THE PAIRING LAW, stadium arm (chicago inbound 2026-09-22, 10.0.1). The pad is
    // `r − residue` off the SAME rung the corner reads, so it cannot transpose away
    // from the corner under 768px. Source-read: happy-dom runs no cascade, so the
    // four rungs are parsed from the register and the derivation is done here.
    const STADIUM_PAD = "calc(var(--button-size) / 2 - var(--space-residue))";

    it("the stadium pad is the pairing law — one derivation on `.button`, no size-arm pad, gaps on the rank series", () => {
        const css = live(STYLES);
        // The ONE permitted calc: exactly once, on `.button`.
        expect(css.split(`padding-inline: ${STADIUM_PAD};`).length - 1).toBe(1);
        const base = css.match(/\.button\s*\{([\s\S]*?)\n    \}/);
        expect(base![1]).toContain(`padding-inline: ${STADIUM_PAD};`);
        // (a) no size arm declares a pad of its own.
        for (const arm of css.match(/\.button\[data-size="[a-z]+"\]\s*\{[^}]*\}/g) ?? []) {
            expect(arm).not.toMatch(/padding-inline:/);
        }
        // (b) every other pad and gap reads the rank series; no other calc, no breakpoint.
        expect(css).not.toMatch(/@media\s*\(max-width/);
        // `gap` reads its rung through `--_button-gap`, which the loading mark's slot
        // also reads; the rung itself is the `--_button-gap:` declarations.
        const others = (css.match(/(padding-inline|gap):[^;]*;/g) ?? []).filter(
            (decl) => decl !== `padding-inline: ${STADIUM_PAD};` && decl !== "gap: var(--_button-gap);",
        );
        expect(others.length).toBeGreaterThan(0);
        for (const decl of others) {
            expect(decl).not.toMatch(/calc\(/);
            expect(decl).toMatch(/var\(--space-(residue|atom|body)\)/);
        }
        // (d) the corner is the control role, never past half of one row; the pad reads the rung token.
        expect(base![1]).toMatch(/border-radius:\s*min\(var\(--radius-control\), var\(--_row-end\)\)/);
        expect(base![1].match(/padding-inline:\s*([^;]+);/)![1]).toContain("var(--button-size)");
    });

    it("the stadium pad over the four rungs is 10/14/16/18 — ≥ the residue floor, ≥ the standing desktop pads", () => {
        // (c) the rungs, read off the register rather than retyped.
        const sizing = read("src/styles/tokens/sizing.css");
        const rungs = (["xs", "sm", "md", "lg"] as const).map((size) => {
            const m = sizing.match(
                new RegExp(`--control-h-${size}:\\s*max\\(calc\\(([\\d.]+)rem`),
            );
            return Number(m![1]) * 16;
        });
        expect(rungs).toEqual([28, 36, 40, 44]);
        const residue = Number(sizing.match(/--space-residue:\s*([\d.]+)rem/)![1]) * 16;
        expect(residue).toBe(4);
        // Each rung's EFFECTIVE pad, resolved from the stylesheet: the size arm's own
        // `padding-inline` if it declares one, else `.button`'s. The derivation is
        // evaluated; a bare rank token is read off the register.
        const css = live(STYLES);
        const padOf = (selector: string): string | undefined =>
            css
                .match(new RegExp(`${selector}\\s*\\{([^}]*)\\}`))?.[1]
                ?.match(/padding-inline:\s*([^;]+);/)?.[1];
        const basePad = padOf("\\.button");
        const pads = (["xs", "sm", "md", "lg"] as const).map((size, i) => {
            const decl = padOf(`\\.button\\[data-size="${size}"\\]`) ?? basePad!;
            if (decl === STADIUM_PAD) return rungs[i]! / 2 - residue;
            const token = decl.match(/^var\((--space-[a-z]+)\)$/)![1];
            return Number(sizing.match(new RegExp(`${token}:\\s*([\\d.]+)rem`))![1]) * 16;
        });
        expect(pads).toEqual([10, 14, 16, 18]);
        const standing = [8, 8, 12, 12]; // atom/atom/body/body at desktop, pre-cure
        pads.forEach((pad, i) => {
            expect(pad).toBeGreaterThanOrEqual(residue);
            expect(pad).toBeGreaterThanOrEqual(standing[i]!);
        });
    });

    it("three distinct font-sizes across the four boxes", () => {
        const faces = new Set(
            (live(STYLES).match(/font-size:\s*var\((--[a-z-]+)\)/g) ?? []).map((d) =>
                d.replace(/font-size:\s*/, ""),
            ),
        );
        expect(faces).toEqual(
            new Set(["var(--control-text)", "var(--control-text-sm)", "var(--type-body)"]),
        );
    });

    it("the coarse-pointer floor is claimed by every command, not only the square one", () => {
        // The HEAD form stamped `data-control-target` on the `iconOnly` arm alone —
        // the exact inversion. `responsive.css`'s `min-inline-size` leg is live on a
        // NARROW-LABEL command under coarse; an icon button is already square.
        expect(mount(Button, { props: { iconOnly: true } }).attributes("data-control-target")).toBe("");
        expect(mount(Button, { slots: { default: "Ok" } }).attributes("data-control-target")).toBe("");
    });
});

describe("Button §5 TONE — it tints, it never replaces", () => {
    it("`tone` is exactly two members", () => {
        const source = read("src/components/button/Button.vue");
        expect(source).toMatch(
            /export type ButtonTone = Extract<Tone, "neutral" \| "destructive">/,
        );
        expect(source).not.toMatch(/"(success|warning|info)"/);
    });

    it("the toned arm paints no background, border or shadow of its own", () => {
        const blocks =
            live(STYLES).match(
                /\.button\[data-tone="destructive"\][^{]*\{[^}]*\}/g,
            ) ?? [];
        // The tone's block, its light arm for the words' ink, and under Reduce Motion
        // the words' ink held down on the glass arms, dark and light.
        expect(blocks.length).toBe(4);
        // Not `background:` — the fill rides the capsule's own knob; not `box-shadow:`
        // — the capsule's rim and lift ARE the elevation channel; not a fourth
        // boundary ink — the edge is the perimeter rung at the tone's hue.
        for (const block of blocks) {
            expect(block).not.toMatch(/\n\s*background:/);
            expect(block).not.toMatch(/\n\s*box-shadow:/);
            expect(block).not.toMatch(/--shadow-sm/);
        }
        expect(blocks[0]).toMatch(/var\(--feedback-tone-strength\)/);
        expect(blocks[0]).toMatch(/var\(--ink-perimeter\)/);
    });

    it("emphasis stays live under tone — no rule keys on two axes at once", () => {
        expect(live(STYLES)).not.toMatch(/\[data-emphasis="[a-z]+"\]\[data-tone=/);
        expect(live(STYLES)).not.toMatch(/\[data-tone="[a-z]+"\]\[data-emphasis=/);
        expect(live(STYLES)).not.toMatch(/font-weight:\s*650/);
    });
});
