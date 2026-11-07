// Design pass 4 (glass lane) — the static halves of three browser witnesses
// (tests-visual/dp4-glass.spec.ts): the pill dock is a stadium, the scroll cut cap runs
// only where a scroll timeline exists, and the segmented indicator takes the short rung.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const bare = (path: string) => readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

describe("design pass 4 — dock shape and indicator clock", () => {
    it("P4-dock-5: a horizontal dock's corner is r = size / 2 of its own single line", () => {
        const css = bare("src/components/dock/styles/shape.css");
        const rule = css.match(/\.glass-dock:not\(\.vertical\)\s*\{([^}]*)\}/)?.[1];
        expect(rule, "no horizontal dock corner rule").toBeTruthy();
        expect(rule).toMatch(
            /--radius-dock:\s*calc\(var\(--dock-layer-height\)\s*\/\s*2\s*\+\s*var\(--dock-padding-block\)\)/,
        );
    });

    it("P4-dock-5: the cut cap is declared only under a scroll-timeline @supports", () => {
        const css = bare("src/components/dock/styles/run.css");
        const gate = css.indexOf("@supports (animation-timeline: --dock-run)");
        expect(gate).toBeGreaterThan(-1);
        const first = css.indexOf("gl-dock-cap-inline-start var(");
        expect(first).toBeGreaterThan(gate);
        // No cap arm outside the gate.
        expect(css.slice(0, gate)).not.toMatch(/animation:\s*\n?\s*gl-dock-cap/);
    });

    it("U-B9-MO-09: the indicator glides on the dock row's short rung", () => {
        const css = bare("src/styles/tokens/scale-paper.css");
        expect(css).toMatch(/--tab-indicator-duration:\s*var\(--spring-dock-exit-duration\)/);
    });
});
