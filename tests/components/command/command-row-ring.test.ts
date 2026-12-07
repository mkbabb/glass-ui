// The palette's field shows keyboard focus: the row draws the house ring inside itself.
//
// In the dialog the field is borderless and sets `outline: 0`, so a palette showed no
// focus. The palette's row (`.command__input-wrapper[data-register="palette"]`) draws the
// ring on its `::after`, inset 4px at radius r - 4 so the plate's clipped corner never
// cuts it, with a forced-colours arm. A field rings its own edge (field-register.test.ts).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/components/command/styles.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const ROW = '.command__input-wrapper[data-register="palette"]';
const RING = `${ROW}:has(.command__input:focus-visible)::after`;

const bodyOf = (src: string, sel: string) => {
    const at = src.indexOf(sel);
    return at < 0 ? "" : src.slice(src.indexOf("{", at) + 1, src.indexOf("}", at));
};

describe("Command palette focus ring", () => {
    it("draws the house ring inside the palette's row", () => {
        const body = bodyOf(css, RING);
        expect(body).toMatch(/inset:\s*4px/);
        expect(body).toMatch(/border-radius:\s*calc\(var\(--radius-card\) - 4px\)/);
        // inside the plate the ring sits on the plate's tint, so it takes one rung more
        // than the page's perimeter ink to hold 3:1
        expect(body.replace(/\s+/g, " ")).toMatch(/outline: var\(--focus-ring-width\) solid color-mix\( in oklab, var\(--foreground\) calc\(\(var\(--ink-perimeter\) \+ var\(--ink-edge\)\) \* 100%\), transparent \);/);
        expect(body).toMatch(/outline-offset:\s*calc\(-1 \* var\(--focus-ring-width\)\)/);
        expect(bodyOf(css, `${ROW} {`)).toMatch(/position:\s*relative/);
    });

    it("draws it in Highlight under forced colours", () => {
        const forced = css.slice(css.indexOf("@media (forced-colors: active)"));
        expect(bodyOf(forced, RING)).toMatch(/outline-color:\s*Highlight/);
    });
});
