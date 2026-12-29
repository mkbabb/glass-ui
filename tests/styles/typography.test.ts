import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const scale = readFileSync("src/styles/typography/scale.css", "utf8");

describe("proportional headline and kicker", () => {
    it("publishes the exact 1/√φ proportional pair", () => {
        const ratio = Number(
            scale.match(/--type-proportional-ratio:\s*([\d.]+)/)?.[1],
        );
        const phi = (1 + Math.sqrt(5)) / 2;

        expect(ratio).toBeCloseTo(1 / Math.sqrt(phi), 15);
        expect(scale).toMatch(
            /--type-proportional-ratio:\s*0\.7861513777574233\s*;/,
        );
        expect(scale).toMatch(
            /--type-proportional-headline-size:\s*var\(--type-display-2\)\s*;/,
        );
        expect(scale).toMatch(
            /--type-proportional-kicker-size:\s*calc\(\s*var\(--type-proportional-headline-size\)\s*\*\s*var\(--type-proportional-ratio\)\s*\)\s*;/s,
        );
        expect(scale).toMatch(/--type-proportional-leading:\s*1\s*;/);
    });
});

/* BK.#33 — the Alert type ladder. Not a gate seat: one row into the standing typography
   suite, because the invariant is a proportion between two shipped tokens and the
   register that owns proportions is this file.

   THE DEFECT IT LOCKS OUT is not a size, it is a token CLASS. The alert root bound
   `--control-text` (= `--type-small` × `--ui-scale`, `tokens/sizing.css`) and the title
   inherited it, while the description bound the bare `--type-small`. `--ui-scale` is the
   coarse-pointer comfort scalar (1 fine, 1.25 coarse), so the title:body ratio was 1.00 on
   a mouse and 1.50 on a finger — the ladder inverted itself with the pointer class, and
   the coarse title reached 24.6px, which is what made a `line-clamp-1` look necessary.
   Reading BOTH steps off the content scale is what makes the ratio a constant:
   `--type-body` and `--type-small` share the same clamp shape and neither multiplies
   `--ui-scale`, so the ratio is 16/14 = 1.1428… at the floor and 1.375/1.25 = 1.10 at the
   ceiling, sitting on the ≈1.13 content step at both pointer classes.

   The row asserts the CLASS (no `--ui-scale` on either step, in the component source and
   in the token declarations) and the resulting floor ratio band, so re-binding either
   step to a control token REDs even if the rendered pixels happen to look similar at one
   viewport. */
/* Comments are stripped before every scan, and the strip is load-bearing rather than
   tidy: these rows assert the ABSENCE of two things (`--control-text`, `line-clamp-*`),
   and a source file that explains why it removed them names them in prose. Without the
   strip the rows are unsatisfiable by their own cut — a gate that can never go green,
   which is the mirror image of one that self-certifies. HTML comments for the template,
   block + line comments for the script. */
const stripSource = (text: string): string =>
    text
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/(^|[^:])\/\/.*$/gm, "$1");

const alertTitle = stripSource(
    readFileSync("src/components/alert/AlertTitle.vue", "utf8"),
);
const alertDescription = stripSource(
    readFileSync("src/components/alert/AlertDescription.vue", "utf8"),
);
const alertIndex = stripSource(readFileSync("src/components/alert/index.ts", "utf8"));

const clampFloorRem = (token: string): number => {
    const decl = scale.match(
        new RegExp(`--${token}:\\s*clamp\\(\\s*([\\d.]+)rem`, "s"),
    );
    return Number(decl?.[1]);
};

describe("alert type ladder — content scale on both steps, one constant ratio", () => {
    it("neither step is a control token, and neither multiplies --ui-scale", () => {
        // The title declares its own size off the content scale.
        expect(alertTitle).toMatch(/text-\[length:var\(--type-body\)\]/);
        // The description keeps the bare content token.
        expect(alertDescription).toMatch(/\btext-small\b/);
        // The root binds NO type size at all — bare slot content inherits page body type.
        expect(alertIndex).not.toMatch(/--control-text/);
        expect(alertTitle).not.toMatch(/--control-text/);
        // And the two tokens themselves are `--ui-scale`-free by declaration.
        for (const token of ["type-body", "type-small"]) {
            const decl = scale.match(new RegExp(`--${token}:\\s*([^;]*);`, "s"));
            expect(decl, `--${token} not declared in scale.css`).not.toBeNull();
            expect(decl![1]).not.toMatch(/--ui-scale/);
        }
    });

    it("the floor ratio lands on the content step [1.10, 1.20]", () => {
        const body = clampFloorRem("type-body");
        const small = clampFloorRem("type-small");
        expect(body).toBeGreaterThan(0);
        expect(small).toBeGreaterThan(0);
        const ratio = body / small;
        expect(ratio).toBeGreaterThanOrEqual(1.1);
        expect(ratio).toBeLessThanOrEqual(1.2);
    });

    it("the title is not clamped to one line", () => {
        expect(alertTitle).not.toMatch(/\bline-clamp-\d/);
    });
});

/* BK register wave 10-5 (10.0.0) — italic is notation, not decoration. The library ships
   one upright axis (R-12: `italicAngle 0`), so every `font-style: italic` it authors is a
   synthesized oblique. `text-caption` reads as a caption by size, leading and weight, and
   an oblique on running prose is a masking fallback for a face the library does not ship;
   it goes. `text-math`, `text-math-body` and `fourier-f` keep it: mathematical italic is
   notation, and they are the declared synthesis-dependent set. */
const utilityBody = (css: string, name: string): string =>
    css.match(new RegExp(`@utility ${name}\\s*\\{([^}]*)\\}`))?.[1] ?? "";

describe("italic is notation — the caption is upright, the math keeps its slant", () => {
    const semantic = readFileSync("src/styles/typography/semantic.css", "utf8");
    const utilities = readFileSync("src/styles/typography/utilities.css", "utf8");

    it("`text-caption` declares no font-style and keeps its size, leading and weight", () => {
        const caption = utilityBody(semantic, "text-caption");
        expect(caption).toMatch(/font-size:\s*var\(--type-caption\)/);
        expect(caption).toMatch(/line-height:\s*var\(--type-leading-caption\)/);
        expect(caption).toMatch(/font-weight:\s*var\(--tw-font-weight,\s*400\)/);
        expect(caption).not.toMatch(/font-style/);
    });

    it("`text-math`, `text-math-body` and `fourier-f` stay italic", () => {
        for (const name of ["text-math", "text-math-body", "fourier-f"])
            expect(utilityBody(utilities, name), name).toMatch(/font-style:\s*italic/);
    });
});

/* The caption step's 14px floor stands in the base (tokens/sizing.css) and is said again in
   two arms in tokens/light-dark.css, for a site that lowers the base. The touch arm sits in
   the coarse block with every other touch token, so a page that inlines that block ahead of
   the sheet (a critical-CSS slice that matches `@media (pointer: coarse)` exactly) still
   floors a phone's captions; a combined `(pointer: coarse), (width < 768px)` query left such a
   page at 12px. The width block adds the narrow mouse window. */
describe("the caption floor's two arms", () => {
    const tokens = readFileSync("src/styles/tokens/light-dark.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const rootIn = (prelude: string): string =>
        tokens.match(new RegExp(`@media ${prelude}\\s*\\{\\s*:root\\s*\\{([^}]*)\\}`))?.[1] ?? "";

    it("the base is 14px, and the menu family's second rung never reads below it", () => {
        const sizing = readFileSync("src/styles/tokens/sizing.css", "utf8");
        expect(sizing).toMatch(/--type-caption-floor:\s*0\.875rem/);
        expect(sizing).toMatch(/--dropdown-text-secondary:\s*max\(0\.875rem,\s*var\(--control-text-sm\)\)/);
    });

    it("the coarse block carries the touch floor", () => {
        expect(rootIn("\\(pointer: coarse\\)")).toMatch(/--type-caption-floor:\s*0\.875rem/);
    });

    it("the width block carries the narrow window's floor", () => {
        expect(rootIn("\\(width < 768px\\)")).toMatch(/--type-caption-floor:\s*0\.875rem/);
    });
});
