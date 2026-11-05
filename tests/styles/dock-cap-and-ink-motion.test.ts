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

describe("dock cut-cap (P1-motion-14, P1-dock-17)", () => {
    const run = read("src/components/dock/styles/run.css");

    it("scrubs on the cap curve token, and snaps under reduced motion", () => {
        const plain = rulesIn(run, null);
        // Design pass 2 (P2-dock-15): the cap rides the BOX, so rim, shadow and plate
        // share one radius; the plate inherits it.
        expect(plain.get(".glass-dock")).toMatch(/var\(--dock-cap-ease\) both/);
        const reduce = rulesIn(run, /prefers-reduced-motion:\s*reduce/);
        expect(reduce.get(".glass-dock")).toMatch(
            /--dock-cap-ease:\s*steps\(1,\s*jump-end\)/,
        );
    });

    it("drops the cap on a settled collapsed dock, so the plate inherits the box corner", () => {
        const plain = rulesIn(run, null);
        expect(plain.get(".glass-dock.collapsed:not([data-morphing])")).toMatch(
            /animation:\s*none/,
        );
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
