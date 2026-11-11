// Design pass 4 (glass lane) — the static halves of three browser witnesses
// (tests-visual/dp4-glass.spec.ts): the pill dock is a stadium, the scroll cut cap runs
// only where a scroll timeline exists, and the segmented indicator takes the short rung.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const bare = (path: string) => readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

describe("design pass 4 — dock shape and indicator clock", () => {
    it("P4-dock-5 (glass 11.1.0): every dock rests on the stadium, no per-axis corner rule", () => {
        const shape = bare("src/components/dock/styles/shape.css");
        expect(shape).not.toMatch(/\.glass-dock:not\(\.vertical\)\s*\{[^}]*--radius-dock:/);
        const radius = bare("src/styles/theme/radius.css");
        expect(radius).toMatch(/--radius-stadium:\s*calc\(infinity \* 1px\)/);
        expect(radius).toMatch(/--radius-dock:\s*var\(--radius-stadium\)/);
    });

    it("P4-dock-5: the cut cap is declared only under a scroll-timeline @supports", () => {
        const css = bare("src/components/dock/styles/run.css");
        const gate = css.indexOf("@supports (animation-timeline: --dock-run)");
        expect(gate).toBeGreaterThan(-1);
        const first = css.indexOf("gl-dock-cap-inline-start linear both");
        expect(first).toBeGreaterThan(gate);
        expect(css.slice(0, gate)).not.toMatch(/animation:\s*\n?\s*gl-dock-cap/);
    });

    it("U-B9-MO-09: the indicator glides on the dock row's short rung", () => {
        const css = bare("src/styles/tokens/scale-paper.css");
        expect(css).toMatch(/--tab-indicator-duration:\s*var\(--spring-dock-exit-duration\)/);
    });
});
