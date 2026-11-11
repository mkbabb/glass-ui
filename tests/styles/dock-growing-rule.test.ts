// GS-03 (U/OW glass-shell): the static half of the growing rule. The browser half, a
// per-frame log of box, clip and corner, is tests-visual/dock-growing-rule.spec.ts.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const bare = (path: string) => readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const STYLES = "src/components/dock/styles";

describe("dock growing rule — both axes on one scalar (GS-03)", () => {
    const layers = bare(`${STYLES}/layers.css`);
    const shape = bare(`${STYLES}/shape.css`);
    const shell = bare(`${STYLES}/shell.css`);
    const morph = bare(`${STYLES}/morph.css`);

    it("reserves and scales both axes while morphing", () => {
        expect(layers).toMatch(/\.glass-dock\[data-morphing\]:not\(\[data-morphing="resize"\]\):not\(\.vertical\)\s*\{\s*inline-size:\s*var\(--dock-reserve-px\);\s*block-size:\s*var\(--dock-reserve-cross-px\);/);
        expect(shape).toMatch(/scale:\s*var\(--dock-size-scale, 1\) var\(--dock-cross-scale, 1\);/);
        expect(layers).toMatch(/--dock-cross-scale:\s*clamp\(/);
    });

    it("clips every region to the plate on both axes in every frame", () => {
        expect(shell).toMatch(/\.glass-dock\[data-morphing\]:not\(:has\(\.is-press-keepalive\)\)\s*\{\s*overflow:\s*clip;/);
    });

    it("counter-scales the corner on both axes at half the visible cross size", () => {
        expect(shape).toMatch(/--dock-morph-corner:\s*min\(\s*var\(--radius-dock\),\s*calc\(min\(var\(--dock-live\), var\(--dock-live-cross\)\) \/ 2\)/);
    });

    it("fades the leaving pane out by 0.4 and the entering pane in from 0.4", () => {
        expect(layers).toMatch(/\.is-leaving\s*\{\s*opacity:\s*clamp\(0, calc\(1 - var\(--dock-morph-t\) \/ 0\.4\), 1\);/);
        expect(layers).toMatch(/:not\(\[data-morphing="resize"\]\) \.dock-layer\.is-active\s*\{\s*opacity:\s*clamp\(0, calc\(\(var\(--dock-morph-t\) - 0\.4\) \/ 0\.6\), 1\);/);
    });

    it("a resize morph runs from the painted box on the raw progress, reserves nothing, keeps the chrome", () => {
        expect(layers).toMatch(/\.glass-dock\[data-morphing="resize"\]\s*\{\s*--dock-size-t:\s*var\(--dock-morph-t\);/);
        // It arms inside a ResizeObserver delivery: a layout change there is a loop.
        expect(layers).not.toMatch(/\.glass-dock\[data-morphing="resize"\][.\w-]*\s*\{[^}]*(inline|block)-size:/);
        expect(morph).toMatch(/\.glass-dock\.expanded\[data-morphing\]:not\(\[data-morphing="resize"\]\)/);
    });

    it("reduced motion cross-fades the content in 120 ms", () => {
        expect(layers).toMatch(/prefers-reduced-motion: reduce\)\s*\{\s*:where\(\.glass-dock, \.dock-layer-group\) \.dock-layer\s*\{\s*transition:\s*opacity 120ms linear,\s*visibility 0s linear 120ms;/);
    });
});
