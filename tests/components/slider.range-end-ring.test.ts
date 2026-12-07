// A two-value range rings the end that has keyboard focus, beside the track's ring, and a
// press leaves no ring on either end.
//
// With two thumbs the track's ring alone cannot say which end the keys move, so focus
// passing from one end to the other changed nothing on screen. The root marks a range
// (`data-range`), and a range's focused thumb takes the house outline recipe, with a
// forced-colours arm, since the thumb opts out of forced colours. happy-dom runs no
// cascade, so the rules are read from the stylesheet and the hook from the mounted tree.
//
// reka focuses a thumb from script on a press, and an engine matches that focus as
// `:focus-visible`. happy-dom matches `:focus-visible` on any focus and ignores focus
// options, so the press case stands in an engine's answer on each thumb: a focus is
// visible unless it was taken with `focusVisible: false`.
import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import { Slider } from "@glass/components/slider";

const css = readFileSync("src/components/slider/styles.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const RANGE_END = '.glass-slider[data-range]:not([data-variant="spectrum"]) .slider-thumb:focus-visible';
const forced = css.slice(css.indexOf("@media (forced-colors: active)"));

describe("Slider range focus ring", () => {
    it("marks a two-value range and leaves a single thumb unmarked", () => {
        const range = mount(Slider, { props: { modelValue: [20, 80], "aria-label": "Enrollment" } });
        const single = mount(Slider, { props: { modelValue: [40], "aria-label": "Opacity" } });
        expect(range.attributes("data-range")).toBe("true");
        expect(single.attributes("data-range")).toBeUndefined();
    });

    it("rings a range's focused end on the house outline", () => {
        const at = css.indexOf(RANGE_END);
        expect(at).toBeGreaterThan(-1);
        const body = css.slice(css.indexOf("{", at) + 1, css.indexOf("}", at));
        expect(body).toMatch(/outline:\s*var\(--focus-ring-width\)\s+solid\s+color-mix\(in oklab, var\(--foreground\) calc\(var\(--ink-perimeter\) \* 100%\), transparent\)/);
        expect(body).toMatch(/outline-offset:\s*2px/);
        // the single-thumb suppressor stays: a lone thumb rings through its track only
        expect(css).toMatch(/\.glass-slider:not\(\[data-variant="spectrum"\]\) \.slider-thumb:focus-visible\s*\{\s*outline:\s*none;/);
    });

    it("draws the focused end in Highlight under forced colours", () => {
        const at = forced.indexOf(RANGE_END);
        expect(at).toBeGreaterThan(-1);
        const body = forced.slice(forced.indexOf("{", at) + 1, forced.indexOf("}", at));
        expect(body).toMatch(/outline:\s*var\(--focus-ring-width\)\s+solid\s+Highlight/);
    });

    it("takes back the ring a press leaves on either end, and a key brings it back", () => {
        const w = mount(Slider, {
            props: { modelValue: [20, 80], "aria-label": "Enrollment" },
            attachTo: document.body,
        });
        const thumbs = [...(w.element as HTMLElement).querySelectorAll<HTMLElement>(".slider-thumb")];
        expect(thumbs).toHaveLength(2);
        const ringed = new Set<HTMLElement>();
        for (const thumb of thumbs) {
            // happy-dom lays nothing out, so reka cannot read a value from a move: the
            // grab's own move at the press point (onPointerDown) is left out here
            thumb.hasPointerCapture = () => false;
            const focus = thumb.focus.bind(thumb);
            const matches = thumb.matches.bind(thumb);
            thumb.focus = (options?: FocusOptions) => {
                focus(options);
                if (options?.focusVisible === false) ringed.delete(thumb);
                else ringed.add(thumb);
            };
            thumb.matches = ((selector: string) =>
                selector === ":focus-visible"
                    ? document.activeElement === thumb && ringed.has(thumb)
                    : matches(selector)) as HTMLElement["matches"];
        }
        const press = (el: HTMLElement, pointerId: number) => {
            el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId }));
            el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId }));
        };
        for (const [i, thumb] of thumbs.entries()) {
            press(thumb, i + 1);
            expect(document.activeElement).toBe(thumb);
            expect(thumb.matches(":focus-visible")).toBe(false);
            // a modifier alone asks for nothing
            thumb.dispatchEvent(new KeyboardEvent("keydown", { key: "Shift", bubbles: true }));
            expect(thumb.matches(":focus-visible")).toBe(false);
            thumb.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
            expect(document.activeElement).toBe(thumb);
            expect(thumb.matches(":focus-visible")).toBe(true);
        }
        // a thumb that already had keyboard focus loses its ring to a press as well
        expect(thumbs[1].matches(":focus-visible")).toBe(true);
        press(thumbs[1], 9);
        expect(thumbs[1].matches(":focus-visible")).toBe(false);
        w.unmount();
    });
});
