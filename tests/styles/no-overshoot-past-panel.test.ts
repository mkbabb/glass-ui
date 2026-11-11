import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// U/FOLD G2/1 — motion order 2026-11-05: nothing overshoots past panel. The
// disclosure caret flips on the press spring, and the loud register that chips,
// slider thumbs and the atom ride is the panel spring itself, not a raw curve.
const strip = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "");
const motion = strip(readFileSync("src/styles/tokens/scheme-motion.css", "utf8"));
const btn = strip(readFileSync("src/styles/utilities/btn.css", "utf8"));

describe("no overshoot past panel", () => {
    it("the disclosure caret rotates on the press spring and its own clock", () => {
        const body = btn.match(/@utility transition-disclosure\s*\{([^}]*)\}/)?.[1] ?? "";
        expect(body.trim()).toBe("transition: rotate var(--spring-press-duration) var(--spring-press);");
    });

    it("--ease-cartoon-punch aliases the panel spring at :root", () => {
        const decls = [...motion.matchAll(/--ease-cartoon-punch:\s*([^;]+);/g)].map((m) => m[1].trim());
        expect(decls[0]).toBe("var(--spring-panel)");
        // the only other declaration is the reduced-motion floor
        expect(decls.slice(1)).toEqual(["var(--ease-standard)"]);
        expect(motion).not.toMatch(/--ease-cartoon-punch:\s*linear\(/);
    });
});
