// A held slider shows the hand in its ink, never in its shape. While held, the fill and the
// knob each take a press plate of their own ink moved toward the middle of the lightness
// scale (`--fill-selected` times 2.5 of the way), laid over them on a `::before`, eased in
// and out on the press clock, so a dark fill lightens and a light one darkens. The knob's own
// background stays as the site set it; its plate is masked by the knob's colour, so a knob
// painted in the fill's colour stays one with the fill. The plates ride `data-held`, which a
// mouse's main button sets at the press and a finger once its slide starts, and which a
// disabled slider never takes; `:active` also matches a disabled press and a finger that has
// not yet moved. A press of another button is not the hand, and a context menu, which takes
// the press's release, ends the hold unless the page cancels it.
import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Slider } from "@glass/components/slider";

const css = readFileSync("src/components/slider/styles.css", "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ");
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
    parts: selector.split(/,(?![^(]*\))/).map((s) => s.trim()),
    body: body.trim(),
}));
const SCRUBBER = '.glass-slider:not([data-variant="spectrum"])';
const PLATES = `${SCRUBBER} :is(.slider-range, .slider-knob)::before`;
const HELD_FILL = '.glass-slider[data-held]:not([data-variant="spectrum"]) .slider-range::before';
const HELD_KNOB = '.glass-slider[data-held]:not([data-variant="spectrum"]) .slider-knob::before';
const PRESS_CLOCK = "--slider-press-clock: var(--spring-press-duration) var(--spring-press)";
const bodyOf = (part: string) => rules.filter((r) => r.parts.includes(part)).map((r) => r.body).join(" ");
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

describe("a held slider's ink", () => {
    it("lays a press plate of the fill's own ink, moved toward the middle, over the fill and the thumb", () => {
        expect(bodyOf(SCRUBBER)).toContain("--slider-press-shift: calc(var(--fill-selected) * 2.5)");
        expect(bodyOf(HELD_FILL)).toMatch(
            /background-color: oklch\( ?from var\(--slider-fill\) calc\(l \+ \(0\.5 - l\) \* var\(--slider-press-shift\)\) c h ?\)/,
        );
        // A knob a site paints takes the same step from its own colour, so a knob in the
        // fill's colour stays one with the fill.
        expect(bodyOf(HELD_KNOB)).toMatch(
            /background-color: oklch\( ?from var\(--slider-thumb-bg, var\(--slider-fill\)\) calc\(l \+ \(0\.5 - l\) \* var\(--slider-press-shift\)\) c h ?\)/,
        );
        expect(bodyOf(PLATES)).toMatch(/content: ""; position: absolute; inset: 0; border-radius: inherit;/);
        // The fill's plate is masked whole, as the thumb's is masked by its colour, so the
        // two blend by one path.
        expect(bodyOf(PLATES)).toContain("mask-image: linear-gradient(#000, #000)");
        // Forced colours keep their system colours: no plate is drawn there.
        expect(css).toMatch(new RegExp(`@media not \\(forced-colors: active\\) \\{ ?${esc(PLATES)} \\{`));
    });

    it("steps under data-held only, never on :active", () => {
        const painters = rules.filter((r) => /(?:^|; ?)(?:background-color|--liquid-fill-paint):/.test(r.body));
        expect(painters.length).toBeGreaterThan(0);
        for (const r of painters) for (const part of r.parts) expect(part).not.toContain(":active");
    });

    it("eases in and out on the press clock, and fades on the short clock under reduced motion", () => {
        expect(bodyOf(PLATES)).toContain("transition: background-color var(--slider-press-clock)");
        expect(css).toContain(PRESS_CLOCK);
        const reduced = css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)"));
        const SHORT = "--slider-press-clock: var(--duration-instant) var(--ease-standard)";
        expect(reduced).toContain(SHORT);
        expect(bodyOf('.glass-slider:is([data-motion="reduced"], [data-motion="off"])')).toContain(SHORT);
        expect(reduced).not.toContain("transition-duration: 0s");
    });

    it("keeps its shape: no state rule moves the fill, and its place comes from the value alone", () => {
        for (const r of rules) {
            if (!r.parts.some((part) => /\.slider-range(?:::before)?$/.test(part))) continue;
            const state = r.parts.some((part) => /\[data-held\]|:active|:hover|:focus/.test(part));
            if (state) expect(r.body).not.toMatch(/(?:^|;) ?(?:transform|scale|translate|rotate) ?:/);
            expect(r.body).not.toMatch(/(?:^|;) ?(?:transform|scale|rotate) ?:/);
            const moved = r.body.match(/(?:^|;) ?translate ?:([^;]*)/);
            if (moved) expect(r.body).toMatch(/--slider-shift: calc\( ?var\(--slider-sign\)/);
        }
    });

    it("leaves the knob's own background as the site set it, and masks its plate by that colour", () => {
        for (const r of rules)
            if (r.parts.some((part) => /\.slider-(?:thumb|knob)$/.test(part) && part.includes("[data-held]")))
                expect(r.body).not.toMatch(/background/);
        expect(css).not.toMatch(/\.slider-(?:thumb|knob) \{[^}]*background-image/);
        expect(bodyOf(`${SCRUBBER} .slider-knob::before`)).toMatch(
            /mask-image: linear-gradient\( ?var\(--slider-thumb-bg, transparent\), var\(--slider-thumb-bg, transparent\) ?\)/,
        );
    });
});

describe("the hold the plates follow", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    const press = (target: EventTarget, type: string, button: number) =>
        target.dispatchEvent(
            new PointerEvent(type, {
                bubbles: true,
                cancelable: true,
                pointerId: 1,
                pointerType: "mouse",
                button,
                buttons: type === "pointerdown" ? (button === 2 ? 2 : 1) : 0,
            }),
        );
    const menu = () =>
        window.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 0, ctrlKey: true }));
    const afterDispatch = () => new Promise((resolve) => setTimeout(resolve, 0));
    const held = async () => {
        const wrapper = mount(Slider, {
            props: { modelValue: [40], "aria-label": "Volume" },
            attachTo: document.body,
        });
        await nextTick();
        return { wrapper, root: wrapper.element as HTMLElement };
    };

    it("is not taken by a right-button press, where the main button takes it", async () => {
        const { wrapper, root } = await held();
        press(root, "pointerdown", 2);
        await nextTick();
        expect(root.hasAttribute("data-held"), "a right-button press holds nothing").toBe(false);
        press(window, "pointerup", 2);

        press(root, "pointerdown", 0);
        await nextTick();
        expect(root.hasAttribute("data-held"), "the main button holds").toBe(true);
        press(window, "pointerup", 0);
        await nextTick();
        expect(root.hasAttribute("data-held")).toBe(false);
        wrapper.unmount();
    });

    it("ends when a context menu opens, once the event's dispatch is over", async () => {
        const { wrapper, root } = await held();
        press(root, "pointerdown", 0);
        await nextTick();
        expect(root.hasAttribute("data-held")).toBe(true);
        menu();
        await afterDispatch();
        await nextTick();
        expect(root.hasAttribute("data-held"), "the menu's opening ends the hold").toBe(false);
        press(window, "pointerup", 0);
        wrapper.unmount();
    });

    it("holds through a context menu the page cancels, until the release", async () => {
        const { wrapper, root } = await held();
        const cancel = (event: Event) => event.preventDefault();
        window.addEventListener("contextmenu", cancel);
        try {
            press(root, "pointerdown", 0);
            await nextTick();
            menu();
            await afterDispatch();
            await nextTick();
            expect(root.hasAttribute("data-held"), "a cancelled menu opens nothing").toBe(true);
            press(window, "pointerup", 0);
            await nextTick();
            expect(root.hasAttribute("data-held"), "the release still ends it").toBe(false);
        } finally {
            window.removeEventListener("contextmenu", cancel);
            wrapper.unmount();
        }
    });
});
