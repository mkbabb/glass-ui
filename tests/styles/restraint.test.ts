import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { chipVariants } from "@glass/components/chip";

/** A press is tone, at one size. The dock keeps its own. */
const files = execFileSync("git", ["ls-files", "src"], { encoding: "utf8" })
    .split("\n")
    .filter((f) => /\.(css|vue|ts)$/.test(f) && !f.startsWith("src/components/dock/"));
const strip = (s: string) =>
    s
        .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "))
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/^\s*\/\/.*$/gm, "");
const read = () =>
    files
        .filter((f) => {
            try {
                readFileSync(f);
                return true;
            } catch {
                return false;
            }
        })
        .map((f) => [f, strip(readFileSync(f, "utf8"))] as const);

const GONE =
    /vSpecular|v-specular|createSpecularWriter|useSpecularTracking|glass-specular|--specular-(x|y|intensity)|--scale-press(-sm)?\b(?!-dock)|tap-squish|--reka-(accordion|collapsible)-content/;

function shrinkOnPress(css: string): string[] {
    const out: string[] = [];
    for (const m of css.matchAll(
        /([^{};]*(?::active|\[data-glass-press\]|\[data-held\])[^{};]*)\{([^{}]*)/g,
    )) {
        const at =
            /(?:^|[;\s])(?:scale\s*:\s*|transform\s*:[^;]*scale\()\s*(0?\.\d+|var\(--scale-press[^)]*\))/.exec(
                m[2],
            );
        if (at) out.push(`${m[1].trim()} ${at[1]}`);
    }
    for (const m of css.matchAll(/(?:active|data-\[?press\]?):scale-[\w[\].]+/g))
        out.push(m[0]);
    return out;
}

describe("the restraint rows", () => {
    it("names none of the removed parts", () => {
        expect(
            read()
                .filter(([, s]) => GONE.test(s))
                .map(([f, s]) => `${f}: ${GONE.exec(s)![0]}`),
        ).toEqual([]);
        for (const plant of [
            "scale: var(--scale-press)",
            "var(--glass-specular-size)",
            'class="tap-squish"',
        ])
            expect(GONE.test(plant), plant).toBe(true);
        expect(GONE.test("--scale-press-dock: 0.96")).toBe(false);
    });

    it("shrinks nothing on a press", () => {
        expect(
            read().flatMap(([f, s]) => shrinkOnPress(s).map((m) => `${f}: ${m}`)),
        ).toEqual([]);
        expect(shrinkOnPress(".a:active { scale: 0.96; }")).toHaveLength(1);
        expect(
            shrinkOnPress(".a[data-glass-press] { transform: scale(0.95); }"),
        ).toHaveLength(1);
        expect(shrinkOnPress('class="active:scale-95"')).toHaveLength(1);
    });

    it("deepens a Toast's close under a press, and leaves a text field at its hover", () => {
        const corner = strip(readFileSync("src/styles/glass/dissolve.css", "utf8"));
        expect(corner).toMatch(
            /\.glass-corner-affordance \{[^}]*--_press: \d+%/,
        );
        const control = strip(readFileSync("src/styles/glass/control-surfaces.css", "utf8"));
        const pressed = control.match(/^\s*\.control-surface:is\(:active, \[data-glass-press\]\)[^{]*/m)![0];
        expect(pressed).toContain(":has(> input)");
    });

    it("draws a press in one layer that no fill of a site's covers", () => {
        const base = strip(readFileSync("src/styles/utilities/base.css", "utf8"));
        const [, parts] = base.match(/:where\(([^{}]*)\)\s*\{\s*--_press:/)!;
        for (const part of [".button", ".control-surface", ".glass-menu-row", ".glass-chip--interactive", ".glass-chip__remove", ".glass-corner-affordance", ".select-scroll-button", ".toast-action"])
            expect(parts).toContain(part);
        expect(base).toMatch(/&::before\s*\{[^}]*z-index: -1;[^}]*background-color: color-mix\(in oklab, var\(--_press-ink\)[^}]*opacity: 0;/);
        expect(base).toMatch(/&:where\(:active, \[data-glass-press\]\)[^{]*::before\s*\{\s*opacity: 1;/);
    });

    it("hangs a Chip's hover and press on the recipe's class, which a site's own control wears", () => {
        expect(chipVariants({ interactive: true })).toContain("glass-chip--interactive");
        expect(chipVariants()).not.toContain("glass-chip--interactive");
        const css = strip(readFileSync("src/components/chip/glass-chip.css", "utf8"));
        const steps = [...css.matchAll(/([^{}]*)\{[^{}]*var\(--_chip-step\)[^{}]*\}/g)].map((m) => m[1].trim());
        expect(steps).toHaveLength(2);
        for (const step of steps) expect(step).toMatch(/^\.glass-chip\.glass-chip--interactive:/);
        expect(steps[1]).toContain("[data-glass-press]");
    });
});
