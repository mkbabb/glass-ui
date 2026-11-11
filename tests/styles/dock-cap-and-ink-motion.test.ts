// U design pass 1 — the dock cut-cap under reduced motion and when collapsed, and the
// HandMark ink settle's curve. Read off the shipped source: happy-dom evaluates no
// media queries and runs no scroll timelines.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
import { describe, expect, it } from "vitest";

const read = (rel: string): string => readFileSync(join(process.cwd(), rel), "utf8");

const rulesIn = (css: string, media: RegExp | null): Map<string, string> => {
    const out = new Map<string, string>();
    postcss.parse(css).walkRules((rule) => {
        const parent = rule.parent;
        const inMedia =
            parent?.type === "atrule" && (parent as postcss.AtRule).name === "media"
                ? (parent as postcss.AtRule).params
                : null;
        if (media === null ? inMedia !== null : !(inMedia && media.test(inMedia))) return;
        out.set(rule.selector.replace(/\s+/g, " "), rule.toString());
    });
    return out;
};

describe("dock cut-cap (P1-motion-14, P1-dock-17; glass 11.1.0 capsule)", () => {
    const run = read("src/components/dock/styles/run.css");
    const bare = run.replace(/\/\*[\s\S]*?\*\//g, "");

    it("scrubs only under no-preference and only where a scroll timeline exists", () => {
        // happy-dom has no media, so read the nesting: the cap arms live inside
        // @media (prefers-reduced-motion: no-preference) > @supports (animation-timeline).
        const media = bare.indexOf("@media (prefers-reduced-motion: no-preference)");
        const gate = bare.indexOf("@supports (animation-timeline: --dock-run)");
        const arm = bare.indexOf("gl-dock-cap-inline-start linear both");
        expect(media).toBeGreaterThan(-1);
        expect(gate).toBeGreaterThan(media);
        expect(arm).toBeGreaterThan(gate);
        expect(bare.slice(0, media)).not.toMatch(/animation:\s*gl-dock-cap/);
        // Reduced motion holds the corner still: no arm, no stepped scrub.
        expect(rulesIn(run, /prefers-reduced-motion:\s*reduce/).size).toBe(0);
    });

    it("rides only an open dock, so a collapsed plate keeps the box's capsule corner", () => {
        // On the box (P2-dock-15), never through a morph, which owns the box's corner.
        expect(bare).toMatch(/\.glass-dock:not\(\.collapsed\):not\(\[data-morphing\]\)\s*\{\s*animation:/);
        expect(bare).toMatch(/--dock-cap-rest:\s*var\(--dock-corner\)/);
        expect(read("src/components/dock/styles/dock.css")).toMatch(
            /\.dock-plate\s*\{[^}]*border-radius:\s*inherit/,
        );
    });
});

describe("HandMark ink settle (P1-motion-15)", () => {
    it("fades on the effects bezier, never on a spring", () => {
        const sfc = read("src/components/handmark/HandMark.vue");
        const style = sfc.slice(sfc.indexOf("<style"));
        const ink = style
            .replace(/\/\*[\s\S]*?\*\//g, "")
            .match(/\.hm-ink\s*\{([^}]*)\}/)?.[1];
        expect(ink, "no .hm-ink rule").toBeTruthy();
        expect(ink).toMatch(/animation:\s*hm-settle var\(--duration-fast\) var\(--ease-out\)/);
        expect(ink).not.toMatch(/--spring-/);
    });
});
