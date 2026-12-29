// Glass's own `@utility` classes ride the published sheets.
//
// The utility emit (`vite.utility-emit.ts`) compiles every class a published chunk names
// against glass's theme and its `@utility` names, and writes each to the sheet of the part
// that names it, or to `dist/styles/components.css` for a shared module. A site scans none
// of glass's files, so a class with no rule here has no rule on the page.
//
// Build ACCEPTANCE: it reads `dist/`, as `emitted-utility-vars.test.ts` does.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import postcss from "postcss";
import { describe, expect, it } from "vitest";

import { PART_SHEETS } from "../../scripts/lib/part-sheets.mjs";
import { collectStyleClosure } from "../../vite.style-fold";

const DIST = join(process.cwd(), "dist");
const COMPONENTS = join(DIST, "styles/components.css");
const emittedCss = (): string =>
    ["components", ...Object.keys(PART_SHEETS)].map((name) => readFileSync(join(DIST, `styles/${name}.css`), "utf8")).join("\n");

/** Every class token a shipped chunk carries in a string literal. */
function shippedClassTokens(): Set<string> {
    const sources = readdirSync(DIST)
        .filter((file) => file.endsWith(".js"))
        .map((file) => readFileSync(join(DIST, file), "utf8"));
    const tokens = new Set<string>();
    for (const source of sources) {
        for (const match of source.matchAll(/["'`]([^"'`\n]*?)["'`]/g)) {
            for (const part of match[1].split(/\s+/)) if (part) tokens.add(part);
        }
    }
    return tokens;
}

/** The static (non-functional) `@utility` names glass-ui declares in its style closure. */
function ownUtilities(): string[] {
    const names = new Set<string>();
    for (const path of collectStyleClosure(process.cwd()).orderedCssSources) {
        postcss.parse(readFileSync(path, "utf8")).walkAtRules("utility", (rule) => {
            if (!rule.params.endsWith("-*")) names.add(rule.params.trim());
        });
    }
    return [...names].sort();
}

describe.skipIf(!existsSync(COMPONENTS))("glass-ui's own utilities in the published sheets", () => {
    it("emits `.shadow-cartoon`, which the Configurator preset chips carry", () => {
        expect(shippedClassTokens().has("shadow-cartoon")).toBe(true);
        const css = emittedCss();
        expect(/\.shadow-cartoon\s*\{[^}]*box-shadow:\s*var\(--shadow-cartoon\)/.test(css), "no .shadow-cartoon rule").toBe(true);
    });

    it("emits every glass @utility a shipped chunk names", () => {
        const tokens = shippedClassTokens();
        const emitted = new Set<string>();
        postcss.parse(emittedCss()).walkRules((rule) => {
            for (const match of rule.selector.matchAll(/\.((?:\\.|[\w-])+)/g)) emitted.add(match[1].replace(/\\/g, ""));
        });
        const missing = ownUtilities().filter((name) => tokens.has(name) && !emitted.has(name));
        expect(missing).toEqual([]);
    });
});
