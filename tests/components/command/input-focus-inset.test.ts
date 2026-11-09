// Design pass 5 (P5-dock-8): the search field's focus ring sits INSIDE the palette.
//
// The field is borderless and has no plate, so a ring on the input box itself is a
// rectangle that runs into the dialog's top edge and ignores its 16px corner (atlas
// dock search, 1440). The indicator now belongs to the input ROW: a ring inset from
// the plate by 4px with radius `--radius-card` - 4px (the rounding law, pad = r - r'),
// shown while the field has keyboard focus. The input itself paints no outline.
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

describe("command input focus ring", () => {
    it("draws the ring on the input row, inset from the plate at r - 4", () => {
        const ring = declarations(".command__input-wrapper::after");
        expect(ring.inset).toBe("var(--command-focus-inset)");
        expect(ring["border-radius"]).toBe(
            "calc(var(--radius-card) - var(--command-focus-inset))",
        );
        expect(ring["pointer-events"]).toBe("none");
        expect(ring.opacity).toBe("0");
        expect(declarations(".command__input-wrapper")["--command-focus-inset"]).toBe("4px");
        expect(declarations(".command__input-wrapper")["position"]).toBe("relative");
        const shown = declarations(".command__input-wrapper:has(.command__input:focus-visible)::after");
        expect(shown.opacity).toBe("1");
    });

    it("keeps the input itself free of an outline", () => {
        expect(declarations(".command__input").outline).toBe("0");
    });
});
