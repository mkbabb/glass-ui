// The collapsed face sizes to its content. One glyph is a circular pane (and, with the
// root's symmetric padding, a circular dock); a glyph and a short reading ("⌁ 12") or a
// word widen the pane instead of being clipped, and the settled dock is a stadium.
// jsdom has no layout, so this is a source detector; the engines measure the face in
// docs/release-11.1.0/lane-L1 (the probe, both engines, 390 and 1440).
// The floor on both axes is one value, `--_dock-face`: the layer, a seat, or the open row,
// whichever is tallest, so the folded dock is as deep as the open one.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const morph = readFileSync(resolve(process.cwd(), "src/components/dock/styles/morph.css"), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "");

describe("the collapsed face", () => {
    const rule = morph.match(/\.glass-dock \.dock-layer--summary\s*\{([^}]*)\}/)?.[1] ?? "";

    it("is as wide as its content, never narrower than it is tall", () => {
        expect(rule).toMatch(/inline-size:\s*max-content;/);
        expect(rule).toMatch(/--_dock-face:\s*max\(var\(--dock-layer-height, 2\.5rem\), var\(--dock-control-size, 0px\), var\(--_dock-row, 0px\)\);/);
        expect(rule).toMatch(/min-inline-size:\s*var\(--_dock-face\);/);
        expect(rule).toMatch(/block-size:\s*var\(\s*--dock-collapsed-summary-min-size/);
        expect(rule).not.toMatch(/aspect-ratio/);
    });

    // W-I.8 RU-112, revised by RU-140: a folded face has no inline padding of its own; its floor
    // centres its content on both axes, so a one-glyph face is square in either orientation
    // (atlas's 44 px span folds to 52 by 52, where RU-112's glyph-share padding made it 74 by 52).
    it("has no inline padding of its own, and its floor centres its content on both axes", () => {
        expect(rule).toMatch(/padding-inline:\s*0;/);
        expect(rule).toMatch(/min-block-size:\s*var\(--_dock-face\);/);
        expect(rule).toMatch(/justify-content:\s*center;/);
        expect(rule).not.toMatch(/box-sizing/);
    });
});
