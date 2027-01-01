// `--ui-base-size` is the one length glass is drawn from: the build turns each `rem` a rule
// states into a multiple of it, and leaves alone what is not a length glass draws.
import { describe, expect, it } from "vitest";
import postcss from "postcss";
import { baseSize, onBaseSize } from "../../vite.base-size";

const run = (css: string): string => postcss([baseSize()]).process(css, { from: undefined }).css;

describe("the base size", () => {
    it("multiplies a declaration's rem by the base, 1rem where a host sets none", () => {
        expect(onBaseSize("2.75rem")).toBe("calc(2.75*var(--ui-base-size,1rem))");
        expect(onBaseSize("clamp(1rem, 2vw, 1.5rem)")).toBe(
            "clamp(var(--ui-base-size,1rem), 2vw, calc(1.5*var(--ui-base-size,1rem)))",
        );
    });

    it("reaches a token's value and a rule's alike, and is stable on a second pass", () => {
        const once = run(":root { --a: 0.5rem } .b { padding: 1rem var(--a) }");
        expect(once).not.toMatch(/[\d.]+rem(?!\))/);
        expect(run(once)).toBe(once);
    });

    it("leaves strings, urls, px, em and the conditions of a rule as they are", () => {
        for (const css of [
            '.a { content: "2rem" }',
            ".a { background: url(x-2rem.png) }",
            ".a { border-radius: 6px; margin: 1em }",
            '@property --x { syntax: "<length>"; inherits: true; initial-value: 0px }',
        ])
            expect(run(css)).toBe(css);
        expect(run("@media (min-width: 40rem) { .a { gap: 1px } }")).toContain("(min-width: 40rem)");
    });
});
