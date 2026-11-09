// The search field's focus ring and its seat (design pass 5 P5-dock-8, design pass 6
// P6-dock-16, P6-filters-6).
//
// The input paints no outline; the ring belongs to the row. Inline, the row is a field
// with the Select trigger's height and stadium corner, and the ring is its own edge. In
// the dialog, the field sits inset from the plate by the dialog's pad (12, r - 4 for the
// 16 corner), so its stadium ring clears the top edge and the corner.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import postcss from "postcss";
import { describe, expect, it } from "vitest";

function declarations(selector: string): Record<string, string> {
    const file = resolve(process.cwd(), "src/components/command/styles.css");
    const out: Record<string, string> = {};
    postcss.parse(readFileSync(file, "utf8"), { from: file }).walkRules((rule) => {
        if (rule.selectors.includes(selector)) {
            rule.walkDecls((decl) => {
                out[decl.prop] = decl.value;
            });
        }
    });
    return out;
}

describe("command input row", () => {
    it("draws the ring on the row as a stadium, hidden until keyboard focus", () => {
        const ring = declarations(".command__input-wrapper::after");
        expect(ring.inset).toBe("0");
        expect(ring["border-radius"]).toBe("var(--radius-pill)");
        expect(ring["pointer-events"]).toBe("none");
        expect(ring.opacity).toBe("0");
        const shown = declarations(".command__input-wrapper:has(.command__input:focus-visible)::after");
        expect(shown.opacity).toBe("1");
    });

    it("insets the dialog field by the dialog pad, so the ring clears the plate", () => {
        const palette = declarations('.command__input-wrapper[data-register="palette"]');
        expect(palette["--command-field-inset"]).toBe("var(--overlay-pad)");
        expect(palette["border-block-end"]).toMatch(/--ink-seam/);
        const ring = declarations('.command__input-wrapper[data-register="palette"]::after');
        expect(ring.inset).toMatch(/^var\(--command-field-inset\) var\(--command-field-inset\)/);
    });

    it("gives the inline field the trigger's height and stadium corner, and no seam", () => {
        const field = declarations('.command__input-wrapper[data-register="field"]');
        expect(field["min-block-size"]).toBe("var(--control-h-md)");
        expect(field["border-radius"]).toBe("var(--radius-pill)");
        expect(declarations(".command__input-wrapper")["border-block-end"]).toBeUndefined();
    });

    it("holds the field off a plated palette's edge by the plate pad", () => {
        const plated = declarations(
            '.command:where(.glass-floating, .glass-overlay) > .command__input-wrapper[data-register="field"]',
        );
        expect(plated.margin).toBe("var(--overlay-pad) var(--overlay-pad) 0");
    });

    it("keeps the input itself free of an outline", () => {
        expect(declarations(".command__input").outline).toBe("0");
    });
});
