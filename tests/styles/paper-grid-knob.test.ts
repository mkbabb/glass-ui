// The paper grid's knob works on the element that sets it.
//
// `--paper-grid-line`, `--paper-grid-line-major` and `--paper-grid-texture` are declared
// on the token root, so `var(--paper-grid-opacity)` resolved there once and a ruled
// surface that set the knob on itself repainted nothing. The ruled element restates
// all three, so they read its own knob. happy-dom resolves no custom properties, so
// this reads the shipped rules: the restated values match the root's, word for word.
import { readFileSync } from "node:fs";
import postcss from "postcss";
import { describe, expect, it } from "vitest";

const decls = (file: string, selector: string) => {
    const out: Record<string, string> = {};
    postcss.parse(readFileSync(file, "utf8")).walkRules((rule) => {
        if (rule.selector.trim() !== selector) return;
        rule.walkDecls(/^--paper-grid-(line|line-major|texture)$/, (d) => {
            out[d.prop] = d.value.replace(/\s+/g, " ");
        });
    });
    return out;
};

describe("paper grid knob", () => {
    it("restates the ink and the texture on the ruled element, as the root states them", () => {
        const root = decls("src/styles/tokens/scale-paper.css", ":root");
        const ruled = decls("src/styles/paper.css", ".paper-grid");
        expect(Object.keys(ruled).sort()).toEqual([
            "--paper-grid-line",
            "--paper-grid-line-major",
            "--paper-grid-texture",
        ]);
        for (const [prop, value] of Object.entries(ruled)) expect(value).toBe(root[prop]);
    });
});
