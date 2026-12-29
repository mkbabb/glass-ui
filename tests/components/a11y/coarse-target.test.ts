// BK row #31 (W-A11Y) — the A11Y family's `G-COARSE-TARGET` seat, W2-F's half.
//
// The Slider's coarse floor is the 44px touch target. On a coarse pointer its box is
// that long on its short axis, and every thumb takes a target of its own inside the
// box, the floor wide: the thumb's own `::after`, so a press on it is that thumb's and
// grabs it where it is. Where the two ends of a range sit close their targets share
// some ground, and a press there is the nearer end's (Slider.vue).
// The rungs it raises, derived here from the authored bytes: sm 12px, md 20px, lg 28px,
// all under 44.
//
// The floor's own token is DECLARED with the other target floors in
// `src/styles/tokens/sizing.css`, held below against the `var()` fallback that reads it.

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

    it("a coarse-pointer floor exists, and it is scoped to coarse pointers", () => {
        const media = live.match(
            /@media \(pointer: coarse\)\s*\{([\s\S]*?\n\})\s*\n/,
        );
        expect(media, `${SLIDER} declares a (pointer: coarse) block`).not.toBeNull();
        expect(media![1]).toMatch(/\.glass-slider\s*\{/);
        expect(media![1]).toMatch(/min-block-size:/);
    });

    it("the floor is SELF-LIMITING — max(), so lg is a no-op and nothing shrinks", () => {
        const rule = live.match(
            /@media \(pointer: coarse\)[\s\S]*?\.glass-slider\s*\{([\s\S]*?)\}/,
        );
        expect(rule).not.toBeNull();
        const declaration = rule![1];
        expect(declaration).toMatch(/--slider-target-floor:\s*max\(/);
        // one arm is the rung's own height, the other the floor token
        expect(declaration).toMatch(/var\(--slider-track-height/);
        expect(declaration).toMatch(/var\(--slider-touch-target,\s*2\.75rem\)/);
    });

    it("the SHORT axis is floored, and only it — the narrow one swaps with the orientation", () => {
        // `[data-orientation="vertical"]` puts the 12/20/28px rung on the INLINE
        // axis (`width: var(--slider-track-height)`), so the floor follows it there. The
        // length is the site's: a floor on it replaced a site's `min-w-*` and ran a
        // Filters body wider than the phone.
        expect(live).toMatch(
            /\.glass-slider\[data-orientation="vertical"\]\s*\{[^}]*width:\s*var\(--slider-track-height/,
        );
        const media = live.match(/@media \(pointer: coarse\)\s*\{([\s\S]*?\n\})\s*\n/)![1];
        expect(media).toMatch(
            /\.glass-slider:not\(\[data-orientation="vertical"\]\)\s*\{\s*min-block-size:\s*var\(--slider-target-floor\);\s*\}/,
        );
        expect(media).toMatch(
            /\.glass-slider\[data-orientation="vertical"\]\s*\{\s*min-inline-size:\s*var\(--slider-target-floor\);\s*\}/,
        );
        expect(media.match(/min-(block|inline)-size/g)).toHaveLength(2);
    });

    it("the floor token defaults to the 44px target", () => {
        const fallback = live.match(/var\(--slider-touch-target,\s*([\d.]+)rem\)/);
        expect(fallback).not.toBeNull();
        expect(Number(fallback![1]) * 16).toBe(TARGET_FLOOR_PX);
    });

    it("the floor token is DECLARED, and the fallback literal says the same thing", () => {
        // A `var(--x, 1.5rem)` whose `--x` is declared nowhere is a literal wearing a
        // token's name: nothing can retune it and the fallback IS the value. The
        // declaration lives with the other target floors (`--touch-target`,
        // `--dock-touch-target`) rather than on `.glass-slider`, so a consumer can
        // still override it from any ancestor scope. The fallback stays only as long
        // as it agrees with the declaration — a divergent pair is the masking class.
        const declared = readFileSync(SIZING, "utf8").match(
            /--slider-touch-target:\s*max\(([\d.]+)rem, 44px\)/,
        );
        expect(declared, `${SIZING} declares --slider-touch-target`).not.toBeNull();
        expect(Number(declared![1]) * 16).toBe(TARGET_FLOOR_PX);
        const fallback = live.match(/var\(--slider-touch-target,\s*([\d.]+)rem\)/)!;
        expect(Number(fallback[1])).toBe(Number(declared![1]));
    });

    it("every rung clears the floor once the coarse rule applies", () => {
        const fallback = Number(
            live.match(/var\(--slider-touch-target,\s*([\d.]+)rem\)/)![1],
        ) * 16;
        for (const [size, height] of Object.entries(rungHeights())) {
            expect(
                Math.max(height, fallback),
                `${size} rung resolves to ${Math.max(height, fallback)}px`,
            ).toBeGreaterThanOrEqual(TARGET_FLOOR_PX);
        }
    });

    it("every thumb is its own target, and it paints nothing", () => {
        // A pseudo on the ROOT would sit over the thumb reka captures on; the thumb's own
        // `::after` is the thumb, so a press on it grabs that thumb. It rides inside the
        // box, reaching p·(floor − H) back and (1 − p)·(floor − H) on, so no slider runs
        // wider than its page; the value moves it by `translate`, never by an inset.
        const media = live.match(
            /@media \(pointer: coarse\)\s*\{([\s\S]*?\n\})\s*\n/,
        )![1];
        const pseudos = [...media.matchAll(/([^{}]*::after)\s*\{([^}]*)\}/g)];
        expect(pseudos.length).toBeGreaterThan(0);
        for (const [, selector, body] of pseudos) {
            for (const part of selector.split(",")) {
                expect(part.trim()).toMatch(/^\.glass-slider[^\s]*\s+\.slider-thumb::after$/);
            }
            expect(body).not.toMatch(/background|box-shadow|border|outline/);
        }
    });

    it("each target is the floor wide and centred on its thumb, inside the box, moved by translate", () => {
        // One side at the thumb's edge and the other slop past it, so every target is
        // H + slop = the floor wide; it moves back by p·slop, so at p = 0 it starts at the
        // box's start and at p = 1 it ends at the box's end. The value reaches `translate`
        // alone, so a playing slider lays out no target on a touch screen.
        const media = live.match(
            /@media \(pointer: coarse\)\s*\{([\s\S]*?\n\})\s*\n/,
        )![1];
        const rule = media.match(/\.glass-slider \.slider-thumb::after\s*\{([^}]*)\}/);
        expect(rule![1]).toMatch(/--slider-end-shift:\s*calc\(var\(--slider-p, 0\) \* var\(--slider-end-slop\)\)/);
        const placed = [...media.matchAll(/::after\s*\{([^}]*)\}/g)].map(([, body]) => body);
        for (const body of placed) {
            // No inset reads the value.
            expect(body).not.toMatch(/(?:^|;|\s)(?:left|right|top|bottom|inset[\w-]*):[^;]*--slider-p/);
        }
        const moved = placed.filter((body) => /translate:/.test(body));
        expect(moved).toHaveLength(4);
        for (const body of moved) {
            expect(body).toMatch(/:\s*calc\(-1 \* var\(--slider-thumb-edge, 0px\)\);/);
            expect(body).toMatch(/:\s*calc\(-1 \* var\(--slider-end-slop\) - var\(--slider-thumb-edge, 0px\)\);/);
            expect(body).toMatch(/translate:[^;]*var\(--slider-end-shift\)/);
        }
        expect(media).not.toMatch(/(?<![-\w])(inline|block)-size:\s*var\(--slider-target-floor\)/);
    });

    it("under a mouse the floor is 24 px, taken by the targets and never by the box", () => {
        const mouse = live.slice(0, live.indexOf("@media (pointer: coarse)"));
        expect(mouse).toMatch(/--slider-target-floor:\s*max\(var\(--slider-track-height, 0\.375rem\), 24px\)/);
        expect(mouse).toMatch(/\.glass-slider::before\s*\{[^}]*inset-block:\s*calc\(-0\.5 \* var\(--slider-end-slop\)\)/);
        expect(mouse).not.toMatch(/min-(?:block|inline)-size:\s*var\(--slider-target-floor\)/);
        // Insets alone, so a site that sets `inset` on this pseudo has all of its place.
        expect(mouse).not.toMatch(/\.slider-thumb::after\s*\{[^}]*translate:/);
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
