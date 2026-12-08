/** An OKLCh color stop. `L` 0..1, `C` 0..~0.4, `h` 0..360. */
export interface OklchStop {
    L: number;
    C: number;
    h: number;
}
/**
 * OKLCh stop → LINEAR-sRGB in [0,1] — aurora's bundle-canonical bake target (the
 * shader ACES-tonemaps in linear, so the LUT stays linear).
 *
 * value.js's canonical `oklch → convertColor(…, "srgb-linear")` path. The
 * `Math.max(0,·)` wrap is the ACES-in-linear contract — value.js
 * does not clamp negative linear (an out-of-gamut stop yields negatives; the wrap
 * keeps them off the GPU). The equivalence canary asserts the COMPOSED path.
 */
export declare function oklchToLinear(stop: OklchStop): [number, number, number];
/**
 * Warm-white catch-light to linear-sRGB triple. The OKLCh-principled light
 * tint the painterly relight (aurora's impasto sheen, the blob's `warmCream`) adds
 * in LINEAR light — one shared OKLCh derivation both surfaces' light models route
 * through instead of an eyeballed sRGB-ish literal. Just `oklchToLinear({L,C,h})`
 * with a self-documenting name (the warm-light/cool-shadow temperature-coupling rule
 * the literature prescribes is "the catch-light is a warm, near-white OKLCh anchor").
 *
 * Aurora's default anchor is `(0.985, 0.0125, 77.5°)` — the OKLCh anchor that
 * approximates `[1.0, 0.95, 0.88]` warm white to <1e-3 linear. The
 * blob's `warmCream` anchor is `(0.97, 0.03, 85°)` — a deeper, more-saturated cream;
 * Blob uses this helper at that anchor: one OKLCh derivation with a principled
 * anchor per surface.
 *
 * An invalid (non-finite) anchor THROWS — a library-internal contract violation, not
 * a silent grey return (the fail-explicit precept; a stale anchor must surface loud).
 */
export declare function warmCatchLight(L: number, C: number, hDeg: number): [number, number, number];
/**
 * OKLCh stop → gamma-encoded sRGB in [0,1]. value.js's `toRgba8` returns clipped
 * gamma-encoded 0..255; divide
 * to [0,1]. The blob's default resolver returns THIS space
 * so Blob paints in the intended output space. Channels are clamped to [0,1]
 * (an out-of-gamut stop is
 * already gamut-mapped upstream; this is the float-edge guard).
 */
export declare function oklchToGammaRgb(stop: OklchStop): [number, number, number];
/**
 * Resolve any CSS color string to an OKLCh stop via value.js's parser — the single
 * canonical core. DOM-free and safe for SSR and happy-dom.
 *
 * Invalid, contextual, and non-opaque inputs throw one `GlassColorError` carrying
 * the parser diagnostics or the named local alpha failure. No catch-to-default
 * recovery occurs at this boundary.
 */
export declare function cssToOklch(css: string): OklchStop;
/** OKLCh stop → `#rrggbb` gamma hex through value.js `toRgba8`. */
export declare function oklchStopToHex(s: OklchStop): string;
/**
 * Harmony schemes for the OKLCh palette derivers. Each maps the seed hue onto the
 * derived stops differently:
 * - `analogous` — neighbouring hues (seed ± a small spread).
 * - `complementary` — seed → +180° along the LONG arc (stays saturated; the short
 *   arc cuts through grey on a warm→cool pair).
 * - `split-complementary` — the two hues flanking the complement (±150/210).
 * - `triad` — seed + its two 120° partners.
 * - `tetradic` — seed + the three 90° partners.
 * - `monochrome` — every stop holds the seed hue; only L and C travel.
 */
export type ColorHarmony = "analogous" | "complementary" | "split-complementary" | "triad" | "tetradic" | "monochrome";
/**
 * Hue per harmony, walked across the ramp parameter `t` (0..1) THROUGH value.js's
 * degree-domain `interpolateHue`. The single canonical hue-walk both backdrops
 * consume.
 */
export declare function deriveHue(anchorHue: number, harmony: ColorHarmony, hueSpread: number, t: number): number;
/**
 * Gamut-map one OklchStop through value.js's final-object `mapColorToGamut`.
 * The single gamut-mapper both backdrops use.
 */
export declare function gamutMapStop(stop: OklchStop): OklchStop;
/** Tuning for {@link deriveBlobPalette}. */
export interface DeriveBlobPaletteOptions {
    /** Number of stops to produce. Default 3; clamped to [2, 4]. */
    stopCount?: number;
    /** Hue scheme across the stops. Default `analogous`. */
    harmony?: ColorHarmony;
    /** Total L travel across the stops, in OKLCh L units. Default ~0.18. */
    lightnessSpread?: number;
    /** Hue walk in degrees for analogous; ignored by monochrome. Default ~24. */
    hueSpread?: number;
    /** Midpoint chroma-bump (keeps a vivid pair off the grey midpoint). Default ~0.03. */
    chromaBump?: number;
    /**
     * The OKLCh-chroma CEILING on every derived stop (OKLCh C
     * units). When set, each stop's chroma is clamped to AT MOST this value AFTER
     * the midpoint bump and BEFORE the gamut-map — so the seed→palette derivation
     * can never amplify a vivid seed into the neon register the shader's
     * SSS/iridescence then over-drives. This is a CHROMA CAP, not a hue re-map: a
     * blue seed stays blue, just bounded to the non-neon chroma. `undefined` (the
     * default) leaves the derivation unchanged. The blob substrate
     * caps the MOOD/seed path into the warm-register band the FourierField comet +
     * the constellation focal share (the set-cohesion accent identity).
     */
    chromaCeiling?: number;
    /**
     * Pin the body
     * stop's OKLCh lightness. The default ramp centres L on the seed
     * (`anchor.L - lightnessSpread/2` at the body, climbing `lightnessSpread` to the
     * lightest satellite). When set, the body stop (t=0) anchors at exactly this L and
     * the satellites still climb `lightnessSpread` from it — so a consumer picks the
     * body luminance directly (the deep-body read) without moving the seed hue/chroma.
     * `undefined` (the default) leaves the derivation unchanged.
     */
    bodyLightness?: number;
    /**
     * the OKLCh-lightness FLOOR on every derived
     * stop. Replaces the hardcoded `0.05` low clamp, so a consumer guarantees no stop
     * reads darker than this (a body/satellite that never collapses toward black). The
     * `0.98` high clamp is untouched. `undefined` → the byte-identical `0.05` floor.
     */
    lightnessFloor?: number;
}
/**
 * Seed ONE color into a harmonious, gamut-safe 2-4-stop OKLCh palette for the blob
 * the blob-side twin of `deriveAurora`, consuming the SHARED `ColorHarmony`
 * vocabulary (no forked `deriveHue`). The body takes the deepest/most-saturated
 * stop; satellites take the lighter in-family stops. Every stop is gamut-mapped.
 * Deterministic + DOM-free (SSR-safe; `cssToOklch` parses via value.js).
 *
 * @param seed any CSS color string OR an `OklchStop` anchor.
 * @param options stop count, harmony, spreads.
 */
export declare function deriveBlobPalette(seed: string | OklchStop, options?: DeriveBlobPaletteOptions): OklchStop[];
export { useAccentTone } from "./useAccentTone.js";
export type { UseAccentToneOptions, UseAccentToneReturn } from "./useAccentTone.js";
