import { type ComputedRef, type MaybeRefOrGetter } from "vue";
export interface UseAccentToneOptions {
    /** Active band strength (0..1). Default 0.18 (the CSS `--accent-band-strength`). */
    bandStrength?: number;
    /** Target ink-over-band contrast. Default 4.5 (AA). */
    inkContrast?: number;
    /** The surface the accent paints ON (a CSS `<color>`). Default the warm-cream
     *  `--card`. A consumer on a dark/other plate passes its concrete surface so
     *  the ink solves against the right band lightness. */
    surface?: string;
}
export interface UseAccentToneReturn {
    /** The element-level custom-property style object — bind via `:style`. Carries
     *  `--tone` (so the CSS channels resolve) + `--accent-ink-resolved` (the
     *  contrast-safe label colour over the active band). */
    toneStyle: ComputedRef<Record<string, string>>;
    /** The resolved contrast-safe ink as a CSS `oklch(...)` string (for a non-CSS
     *  reader — a canvas label, a test). `""` on the `var()` / unset fast path or
     *  before the concrete-tone solve lands. */
    ink: ComputedRef<string>;
}
/**
 * `useAccentTone(tone, opts)` — resolve the contrast-safe label ink for the tonal
 * register. A `var(--…)` / unset tone is value.js-free (`""` ink, the CSS fallback);
 * a concrete tone loads the value.js `./accent-tone-solve` leaf behind a dynamic
 * import and upgrades the ink the next tick. PRM-irrelevant (a colour, not an
 * animation). DOM-free + deterministic.
 */
export declare function useAccentTone(tone: MaybeRefOrGetter<string>, opts?: UseAccentToneOptions): UseAccentToneReturn;
