// BK row #31 (W-A11Y) — the A11Y family's `G-COARSE-TARGET` seat, W2-F's half.
//
// The Slider's coarse target is the shared touch area, 44px (`_shared/hit`), round a box
// that keeps the band's height, and every thumb takes a target of its own, as wide: the thumb's own `::after`, so a press on it is that thumb's and
// grabs it where it is. Where the two ends of a range sit close their targets share
// some ground, and a press there is the nearer end's (Slider.vue).
// The rungs it raises, derived here from the authored bytes: sm 12px, md 20px, lg 28px,
// all under 44.
//
// The floor is `--touch-target`, every glass control's. The slider has no token of its own.

// [2026-08-05 · BK #41 W-SORTABLE] THE A6 ARM, seats +0. CWT-2 §5's fold ruling gives
// this seat sortable's G-6 ("every handle ≥32×32 fine, ≥44×44 coarse") along with the
// tags/pager/dialog target clauses — "ONE A6 target-size gate", −3 local gates. The
// sortable arm is the second `describe` below; it is an ARM of this seat, not a seat,
// and it mints no `G-*` id of its own.

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const SLIDER = "src/components/slider/styles.css";
const SORTABLE = "src/components/sortable-list/styles.css";
const RESPONSIVE = "src/styles/utilities/responsive.css";
const SIZING = "src/styles/tokens/sizing.css";
const source = readFileSync(SLIDER, "utf8");
/** Live bytes only — a rule quoted inside a cure note is not a shipped rule. */
const live = source.replace(/\/\*[\s\S]*?\*\//g, "");

/** The `--slider-track-height` each `[data-size]` rung declares, in px.
 *  [2026-09-22 · O-23 L-3] The rungs read `--slider-track-height-{sm,md,lg}` from the
 *  token :root, so the authored values are read there; the slider rule is held to
 *  reading its own size's token. */
function rungHeights(): Record<string, number> {
    const tokens = readFileSync(SIZING, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const out: Record<string, number> = {};
    for (const [, size, value] of tokens.matchAll(
        /--slider-track-height-(\w+):\s*([\d.]+)rem/g,
    )) {
        const rung = live.match(
            new RegExp(`\\.glass-slider\\[data-size="${size}"\\]\\s*\\{[^}]*?--slider-track-height:\\s*var\\(--slider-track-height-${size}\\)`),
        );
        if (rung) out[size] = Number(value) * 16;
    }
    return out;
}

// WCAG 2.5.5 Target Size, the library's coarse floor (`--touch-target`).
const TARGET_FLOOR_PX = 44;
// WCAG 2.5.8 Target Size (Minimum), the sortable grip's fine floor.
const FINE_FLOOR_PX = 24;

describe("G-COARSE-TARGET — the Slider's operable target clears the measured floor", () => {
    it("the three authored rungs are the ones the finding is sized against", () => {
        // Stated as a measurement, not a memory: if a rung moves, the sentence above
        // about "two of three under 24" stops being true and this reds.
        expect(rungHeights()).toEqual({ sm: 12, md: 20, lg: 28 });
    });

    const coarse = live.match(/@media \(pointer: coarse\)\s*\{([\s\S]*?\n\})\s*\n/)![1]!;

    it("the slider takes the shared touch area, first in the root so its thumbs lie over it", () => {
        const sfc = readFileSync("src/components/slider/Slider.vue", "utf8");
        const root = sfc.slice(sfc.indexOf("<SliderRoot"), sfc.indexOf("</SliderRoot>"));
        expect(root).toMatch(/\sdata-control-target\s/);
        expect(root.indexOf("<HitArea shared />")).toBeGreaterThan(0);
        expect(root.indexOf("<HitArea shared />")).toBeLessThan(root.indexOf('class="slider-body"'));
    });

    it("the box keeps the band's height on touch", () => {
        expect(coarse).not.toMatch(/(?:min-|max-)?(?:block|inline)-size:|(?<![-\w])(?:min-)?(?:height|width):/);
    });

    it("the floor is the shared target, and no token of the slider's own", () => {
        expect(coarse).toMatch(
            /--slider-target-floor:\s*max\(var\(--slider-track-height, 0\.375rem\), var\(--touch-target, 2\.75rem\)\)/,
        );
        expect(readFileSync(SIZING, "utf8") + source).not.toContain("--slider-touch-target");
        for (const height of Object.values(rungHeights())) expect(height).toBeLessThan(TARGET_FLOOR_PX);
    });

    it("a thumb's target ends where the slider's area does", () => {
        // one rule for either pointer: the limits are written on touch alone
        for (const side of ["top", "right", "bottom", "left"])
            expect(live).toMatch(new RegExp(`${side}: calc\\(max\\(var\\(--slider-reach-across\\), var\\(--_hit-${side}, -100vmax\\)\\)`));
        expect(coarse).toMatch(/\.slider-thumb\s*\{\s*contain: layout;/);
    });

    it("every thumb is its own target, inside the box, and gives way to a site's mark", () => {
        // A pseudo on the ROOT would sit over the thumb reka captures on; the thumb's own
        // `::after` is the thumb, so a press on it grabs that thumb. It reaches p·slop back
        // and (1 − p)·slop on, so every target is H + slop = the floor wide, starts at the
        // box's start at p = 0 and ends at its end at p = 1. One set of rules serves both
        // pointers. They paint nothing, weigh nothing, so a rule of a site's own wins in
        // either order, and name no `translate`, which would move a mark that names none.
        const rules = [...live.matchAll(/([^{}]*\.slider-thumb[^{},]*::after)\s*\{([^}]*)\}/g)];
        expect(rules).toHaveLength(5);
        for (const [, selector, body] of rules) {
            expect(selector!.trim()).toMatch(/^:where\(\.glass-slider\S* \.slider-thumb\)::after$/);
            expect(body).not.toMatch(/background|box-shadow|border|outline|translate:|transform:/);
        }
        expect(rules[0]![2]).toMatch(/--slider-reach-back:\s*calc\(-1 \* var\(--slider-p, 0\) \* var\(--slider-end-slop\) - var\(--slider-thumb-edge, 0px\)\)/);
        expect(rules[0]![2]).toMatch(/--slider-reach-on:\s*calc\(\(var\(--slider-p, 0\) - 1\) \* var\(--slider-end-slop\) - var\(--slider-thumb-edge, 0px\)\)/);
        expect(coarse).not.toMatch(/::after/);
    });

    it("under a mouse the floor is 24 px, taken by the targets and never by the box", () => {
        const mouse = live.slice(0, live.indexOf("@media (pointer: coarse)"));
        expect(mouse).toMatch(/--slider-target-floor:\s*max\(var\(--slider-track-height, 0\.375rem\), 24px\)/);
        expect(mouse).toMatch(/:where\(\.glass-slider\)::before\s*\{[^}]*inset-block:\s*calc\(-0\.5 \* var\(--slider-end-slop\)\)/);
        expect(mouse).not.toMatch(/min-(?:block|inline)-size:\s*var\(--slider-target-floor\)/);
    });

    it("the standard thumb is the track's own height — the target is still the TRACK", () => {
        // The premise the whole exoneration rests on. The scrubber's thumb paints so its
        // value end shows at min and max: a disc of `--slider-track-height` on both axes,
        // whose travel (the track's length less that height) keeps it inside the track,
        // so it adds no region a pointer could acquire that the track does not already
        // cover, and the operable target is the track (reka binds the slide to the root).
        const thumb = live.match(/\n\.glass-slider \.slider-thumb\s*\{(\s*display: block;[\s\S]*?)\}/);
        expect(thumb).not.toBeNull();
        expect(thumb![1]).toMatch(/width:\s*var\(--slider-track-height, 0\.375rem\);/);
        expect(thumb![1]).toMatch(/height:\s*var\(--slider-track-height, 0\.375rem\);/);
        expect(live).toMatch(/--slider-travel:\s*calc\(100cqi - var\(--slider-track-height, 0\.375rem\)\);/);
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// THE SORTABLE ARM (BK #41 W-SORTABLE, CWT-2 §5 fold — G-6 absorbed here).
//
// RED at HEAD: the grip was a bare `<button>` with `display:inline-flex` and no size
// of its own, so it measured 15.28 × 18.61 = 284px² on a fine pointer — under WCAG
// 2.5.8's 24px minimum, which carries no modality exemption. The coarse floor already
// worked (the shared `[data-control-target]` block, 15/15 verified), and `README.md`
// claimed 44 unconditionally, which was true of exactly one of the two pointers.
//
// The fine floor is asserted as a DERIVATION, never as the number 32: the grip is a
// glyph plus its own padding on both sides, so `--icon-md + 2 × --space-atom` is the
// size, and it moves if either rung moves.
// ─────────────────────────────────────────────────────────────────────────────
describe("G-COARSE-TARGET · sortable arm — the grip clears both pointers", () => {
    const sortable = readFileSync(SORTABLE, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const handleRule = sortable.match(/\n\s*\.sortable-handle\s*\{([\s\S]*?)\n\s*\}/);

    it("the grip sizes itself on BOTH axes — a floor on one axis is not a target", () => {
        expect(handleRule, `${SORTABLE} declares .sortable-handle`).not.toBeNull();
        expect(handleRule![1]).toMatch(/inline-size:\s*calc\(/);
        expect(handleRule![1]).toMatch(/block-size:\s*calc\(/);
    });

    it("the fine floor is DERIVED from the glyph and its padding, not typed", () => {
        const inline = handleRule![1].match(/inline-size:\s*calc\(([^;]+)\);/)![1];
        const block = handleRule![1].match(/\n\s*block-size:\s*calc\(([^;]+)\);/)![1];
        // Same expression on both axes — a square target, one source.
        expect(block.replace(/\s+/g, " ")).toBe(inline.replace(/\s+/g, " "));
        expect(inline).toContain("var(--sortable-grip-glyph)");
        expect(inline).toContain("var(--space-atom)");
        // …and it resolves at or above 2.5.8's floor. Computed from the token
        // declarations, so a rung change reds here rather than shipping a small grip.
        const sizing = readFileSync(SIZING, "utf8");
        const glyph =
            Number(sizing.match(/--icon-md:\s*([\d.]+)rem/)![1]) * 16;
        const atom = Number(sizing.match(/--space-atom:\s*([\d.]+)rem/)![1]) * 16;
        expect(glyph + atom * 2).toBeGreaterThanOrEqual(FINE_FLOOR_PX);
    });

    it("the coarse floor is the SHARED one — composed, never forked", () => {
        // The grip wears `[data-control-target]`, so its 44 comes from the one place
        // every interactive face reads it. A second coarse block inside the component
        // would be a fork of a floor that already exists.
        const handleVue = readFileSync(
            "src/components/sortable-list/SortableHandle.vue",
            "utf8",
        );
        expect(handleVue).toContain("data-control-target");
        expect(readFileSync(RESPONSIVE, "utf8")).toMatch(
            /@media \(pointer: coarse\)[\s\S]*\[data-control-target\]/,
        );
        expect(sortable).not.toMatch(/@media\s*\(pointer:\s*coarse\)/);
    });

    it("the README no longer claims 44 unconditionally", () => {
        // The doc-side half of the same defect: one number stated for two pointers.
        const readme = readFileSync("src/components/sortable-list/README.md", "utf8");
        expect(readme).not.toMatch(/44px minimum target/);
        expect(readme).toMatch(/fine pointer/);
    });
});
