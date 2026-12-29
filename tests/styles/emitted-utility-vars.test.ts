// The emitted utilities' bytes: every custom property a published sheet's utilities read is
// either defined somewhere in the shipped cascade or carries a `var()` fallback. Glass
// declares none of Tailwind's defaults for a site, so a reference with no fallback resolves
// to nothing on the page: a transition of 0s, a pad of none.
//
// Every property is held to it, glass's own inline-set ones too. The runtime-set families
// below are the only exemptions, named one by one.
//
// Build ACCEPTANCE: with no `dist/` on disk there is nothing to accept, so it skips.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import postcss from "postcss";
import { describe, expect, it } from "vitest";

import { PART_SHEETS } from "../../scripts/lib/part-sheets.mjs";

const DIST = join(process.cwd(), "dist");
const COMPONENTS = join(DIST, "styles/components.css");

/** The utilities of every published sheet: its rules in the `utilities` layers. */
function emittedUtilities(): string {
    const out: string[] = [];
    for (const name of ["components", ...Object.keys(PART_SHEETS)]) {
        postcss.parse(readFileSync(join(DIST, `styles/${name}.css`), "utf-8")).walkAtRules("layer", (layer) => {
            if (layer.nodes && /^utilities\b/.test(layer.params)) out.push(layer.toString());
        });
    }
    return out.join("\n");
}

function cssFilesUnder(directory: string): string[] {
    return readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
        entry.isDirectory()
            ? cssFilesUnder(join(directory, entry.name))
            : entry.name.endsWith(".css")
              ? [join(directory, entry.name)]
              : [],
    );
}

/** Every `var(--x[, fallback])` reference, nested bodies included. */
function varReferences(css: string): Array<{ property: string; hasFallback: boolean }> {
    const references: Array<{ property: string; hasFallback: boolean }> = [];
    for (let index = 0; index < css.length; index++) {
        if (!css.startsWith("var(", index)) continue;
        let depth = 0;
        let end = index;
        for (; end < css.length; end++) {
            if (css[end] === "(") depth++;
            else if (css[end] === ")" && --depth === 0) break;
        }
        const body = css.slice(index + 4, end);
        const comma = body.indexOf(",");
        references.push({
            property: (comma === -1 ? body : body.slice(0, comma)).trim(),
            hasFallback: comma !== -1,
        });
    }
    return references;
}

function shippedProperties(): Set<string> {
    const defined = new Set<string>();
    for (const file of cssFilesUnder(DIST)) {
        const parsed = postcss.parse(readFileSync(file, "utf-8"));
        parsed.walkDecls((declaration) => {
            if (declaration.prop.startsWith("--")) defined.add(declaration.prop);
        });
        parsed.walkAtRules("property", (rule) => {
            defined.add(rule.params.trim());
        });
    }
    return defined;
}

/**
 * Set on the ELEMENT at runtime, never in a stylesheet: the Reka primitives'
 * measured values, the dock's live offset, and the easing picker's per-instance
 * curve tint. Nothing else is exempt.
 */
function isRuntimeSet(property: string): boolean {
    return (
        property.startsWith("--reka-") ||
        property === "--dock-pos" ||
        property === "--easing-curve-accent"
    );
}

describe.skipIf(!existsSync(COMPONENTS))("emitted component utilities", () => {
    it("resolves every var it reads in-cascade, through a fallback, or at runtime", () => {
        const defined = shippedProperties();
        const references = varReferences(emittedUtilities());
        expect(references.length).toBeGreaterThan(0);
        const weightless = [
            ...new Set(
                references
                    .filter(
                        ({ property, hasFallback }) =>
                            !hasFallback && !defined.has(property) && !isRuntimeSet(property),
                    )
                    .map(({ property }) => property),
            ),
        ].sort();
        expect(weightless).toEqual([]);
    });

    // The duration every `.transition-*` utility reads comes from the house clock
    // (`--duration-fast`), with Tailwind's 150ms behind it, so a site that retunes the clock
    // governs the emitted utilities. `themeDefaults` in `vite.utility-emit.ts` sets it.
    const emittedDurations = (): string[] =>
        [...emittedUtilities().matchAll(/transition-duration:([^;}]*)/g)]
            .map(([, value]) => value.trim());

    it("routes the emitted DEFAULT transition-duration chain through --duration-fast", () => {
        const defaults = emittedDurations().filter((value) =>
            value.includes("--default-transition-duration"),
        );
        expect(defaults.length).toBeGreaterThan(0);
        for (const value of defaults) expect(value).toContain("var(--duration-fast");
    });

    it("emits no duration LITERAL — every other transition-duration is a house token or 0s", () => {
        // The whole point of the gate, stated over the whole emission rather than over
        // the one emission that existed when it was written: a duration in the shipped
        // bytes is either read from the house clock family or it is the un-draw. A
        // hardcoded `150ms`/`.3s`/`400ms` is the defect.
        const others = emittedDurations().filter(
            (value) => !value.includes("--default-transition-duration"),
        );
        // [2026-08-09 · CURE-66-5] NON-VACUITY. A forbidding arm passes trivially over an
        // empty set: if the emission ever stops carrying non-default durations — a build
        // regression, a changed regex, a stylesheet that fails to emit at all — `offenders`
        // is empty for the wrong reason and this case greens over nothing. Assert there is
        // a subject before judging it.
        expect(others.length).toBeGreaterThan(0);
        // The house clock may be tempo-scaled: `sheet-animate` (U/B7b X3, now emitted)
        // reads `calc(var(--duration-panel) * var(--motion-tempo))`. That is the clock
        // family, not a literal.
        // A list gives each property its own clock; the control surface's fill takes the
        // engage envelope's release (`--engage-*`), which is a house clock too.
        const houseClock =
            /^(?:var\(--(?:duration|engage)-[a-z-]+\)|calc\(var\(--duration-[a-z-]+\) \* var\(--motion-tempo\)\))$/;
        const offenders = others.filter(
            (value) =>
                value !== "0s" &&
                !value.split(/,(?![^(]*\))/).every((part) => houseClock.test(part.trim())),
        );
        expect(offenders).toEqual([]);
    });

    // A-11d (O-20) — THE SYNTHESIZED LEGACY ARM THAT PAINTS FOREGROUND ON FOREGROUND.
    //
    // Tailwind splits an alpha-modified `color-mix` into a PAIR: the mix inside
    // `@supports (color: color-mix(in lab, red, red))`, and, outside it, a fallback that
    // simply drops the alpha. For a `/5` fill that fallback is the token at FULL
    // strength — `background-color: var(--foreground)` — so a pre-2023 engine paints the
    // plate solid ink. Where the ink on top is also `--foreground`, that is 1.00:1: the
    // control disappears. `tokens/light-dark.css` guards its own overrides behind
    // `@supports (color: light-dark(…))`, so the legacy engine really does keep the dark
    // `--foreground` and the collision really lands.
    //
    // No fallback at all is the correct answer and the house law's ("no masking
    // fallback"): a bare `color-mix` declaration is DROPPED whole by an engine that
    // cannot parse it, leaving the plate underneath — legible, just unhoveed. So the
    // library authors these fills in its own component stylesheets, where nothing
    // synthesizes an arm behind its back, and keeps the scanner-emitted utility off the
    // class strings.
    //
    // The arm forbids the SHAPE, not the one class: any background reading bare
    // `var(--foreground)` outside a color-mix `@supports` block is the same defect
    // wherever it is emitted from. RED at HEAD 2984e377 on exactly one rule —
    // `.hover\:bg-foreground\/5:hover`, emitted for the two configurator controls.
    it("synthesizes no background fallback that paints bare var(--foreground)", () => {
        const root = postcss.parse(emittedUtilities());
        const backgrounds: string[] = [];
        const offenders: string[] = [];

        root.walkDecls((declaration) => {
            if (declaration.prop !== "background" && declaration.prop !== "background-color")
                return;
            backgrounds.push(declaration.prop);
            if (!/^var\(\s*--foreground\s*\)$/.test(declaration.value.trim())) return;

            let node: postcss.AnyNode | undefined = declaration.parent;
            let guarded = false;
            while (node) {
                if (
                    node.type === "atrule" &&
                    node.name === "supports" &&
                    node.params.includes("color-mix") &&
                    !/\bnot\b/.test(node.params)
                ) {
                    guarded = true;
                    break;
                }
                node = node.parent;
            }
            if (!guarded) {
                const rule = declaration.parent;
                offenders.push(
                    `${rule && rule.type === "rule" ? rule.selector : "?"} { ${declaration.prop}: ${declaration.value} }`,
                );
            }
        });

        // Non-vacuity: a build that emitted no backgrounds at all would green this for
        // the wrong reason.
        expect(backgrounds.length).toBeGreaterThan(0);
        expect(offenders).toEqual([]);
    });
});
