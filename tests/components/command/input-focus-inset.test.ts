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
        expect(field["block-size"]).toBe("var(--control-h-md)");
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

// U/FOLD G1/4 and G1/5: the palette hangs from a fixed top so the field holds still as
// the results shrink, and the inline empty row is a caption, not a padded block.
describe("command palette seat and empty row", () => {
    it("seats the dialog palette at 18dvh, keeping inline centring and the rebuff", () => {
        const seat = declarations(".command-dialog__content");
        expect(seat["inset-block-start"]).toBe("18dvh");
        expect(seat.translate).toBe("calc(-50% + var(--rebuff-x, 0px)) 0");
        const dialog = resolve(process.cwd(), "src/components/dialog/DialogContent.vue");
        expect(readFileSync(dialog, "utf8")).not.toMatch(/top-1\/2/);
    });

    it("sets the inline empty row as a muted caption at the field's text inset", () => {
        const empty = declarations(".command__empty");
        expect(empty["padding-block"]).toBe("0.5rem");
        expect(empty["padding-inline-start"]).toMatch(/var\(--overlay-pad\)/);
        expect(empty["font-size"]).toBe("var(--type-caption)");
        expect(empty.color).toBe("var(--muted-foreground)");
        expect(empty["text-align"]).toBeUndefined();
        const dialog = declarations(".command-dialog__content .command__empty");
        expect(dialog["text-align"]).toBe("center");
    });
});
