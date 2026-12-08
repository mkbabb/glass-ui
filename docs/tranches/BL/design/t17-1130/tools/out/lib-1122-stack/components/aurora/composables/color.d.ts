import { type ColorHarmony, type OklchStop } from "../../../composables/color/index.js";
export type { OklchStop } from "../../../composables/color/index.js";
export type { ColorHarmony } from "../../../composables/color/index.js";
/**
 * Pack up to `maxStops` OklchStops into linear-sRGB triples. When `out` is
 * provided the buffer is filled in place (no allocation) — the runtime owns a
 * single buffer reused on every config update so a slider drag does not churn
 * the GC. Unused slots are zero-filled; the shader clamps via `uStopCount`.
 */
export declare function flattenPalette(stops: OklchStop[], maxStops?: number, out?: Float32Array): Float32Array;
/**
 * Derive a cheap CSS `linear-gradient` from an Aurora palette — the static
 * first-frame placeholder painted under the WebGL canvas while the runtime
 * arms (see `useAurora`'s deferred init, Aurora.vue's placeholder element).
 *
 * The shader interpolates the same OKLCh stops in linear sRGB; here we render
 * each stop as a gamma-sRGB hex so the browser's gradient compositor produces
 * a visually-adjacent approximation with zero JS and zero GPU on first paint.
 * A diagonal axis (135deg) reads as atmospheric depth rather than a flat band.
 *
 * Single-stop palettes degrade to a flat fill; an empty palette yields
 * `transparent` so the placeholder is simply invisible (the canvas still
 * fades in over it once armed).
 */
export declare function paletteToCssGradient(stops: OklchStop[]): string;
export declare function hexToOklchStop(hex: string): OklchStop;
/**
 * Harmony schemes for {@link deriveAurora} — the PUBLIC alias of the shared
 * `ColorHarmony` vocabulary hoisted to the `/color` leaf (.b). The blob and
 * aurora derive from this ONE union; aurora keeps the `AuroraHarmony` name for
 * surface preservation. See `ColorHarmony` for the per-scheme semantics.
 */
export type AuroraHarmony = ColorHarmony;
/**
 * Eased L/C journey shapes for the derived ramp. `bell` peaks chroma in the
 * middle and calms both extremes; `linear` provides a monotone falloff.
 */
export type DeriveEasing = "linear" | "sine" | "bell";
export interface DeriveAuroraOptions {
    /** Number of stops to produce. Default 4; clamped to [2, MAX_STOPS]. */
    stopCount?: number;
    /** Hue scheme across the ramp. Default "analogous". */
    harmony?: AuroraHarmony;
    /** Total L travel across the ramp, in OKLCh L units. Default ~0.32. */
    lightnessSpread?: number;
    /** C multiplier at the pale apex (toward 1 = no falloff). Default ~0.85. */
    chromaFalloff?: number;
    /** Hue walk in degrees for analogous; ignored by monochrome. Default ~28. */
    hueSpread?: number;
    /** L-ramp easing across the band. Default `linear` (monotone ascent). */
    lightnessEasing?: DeriveEasing;
    /** C-ramp easing. `bell` peaks in the middle. Default `bell`. */
    chromaEasing?: DeriveEasing;
    /**
     * Warm-light, cool-shadow temperature coupling (0..1). A hue delta that warms
     * the lights and cools the shadows — the single most-cited painting rule, the
     * fold that makes the oil/oil-pastel mediums read as mixed paint. Default 0.
     */
    temperatureShift?: number;
    /**
     * Additive derive-path hue exclusions. Named OKLCh hue bands (each `[startDeg, endDeg]`,
     * wrap-around supported via `start > end`) that EVERY derived stop's hue must fall
     * OUTSIDE. The mechanism that makes "teal-on-navy is GONE" enforceable in the DERIVE
     * path, not just the static default — a consumer deriving a palette FROM any seed
     * can never re-introduce a purged band (e.g. `avoidHues: [[170, 200]]` excludes the
     * teal arc by construction). The exclusion RE-ROUTES the walked hue to the nearest
     * band EDGE (preserving L/C — no chroma flatten); it is NOT a post-hoc desaturate.
     * Leaving it unset preserves the ordinary derivation.
     */
    avoidHues?: readonly (readonly [number, number])[];
    /**
     * The luminance scheme preset. A
     * derived palette's L band anchors the whole ramp's luminosity; the default
     * `"light"` band ([0.35, 0.95]) reads as a light-pastel field, which composites to a
     * flat gray behind glass in a dark app shell. `"dark"` shifts the band toward the luminous-dark identity
     * (`DERIVE_L_BAND_DARK`, a deeper base + a lower apex) so a derived-from-seed field
     * reads as a rich luminous-dark wash, not a washed-pale composite. Additive +
     * default-unset → byte-identical derive (the `WarpMode`-additive-widen precedent).
     * A raw `lBand` override wins over `scheme` (the escape hatch).
     */
    scheme?: "light" | "dark";
    /**
     * an explicit L band `[min, max]` (OKLCh L units) that OVERRIDES
     * both the default band AND `scheme`. The single retune knob for a consumer whose
     * derived field needs a bespoke luminosity window. Clamped into [0, 1] defensively.
     */
    lBand?: readonly [number, number];
}
/**
 * Seed ONE color into a harmonious, gamut-safe N-stop aurora palette.
 *
 * A thin COMPOSING producer over the shipped value.js Ottosson core
 * (no color math is re-implemented here). The seed's `{L,C,h}` is the anchor; the
 * ramp spreads L across a painterly band, falls C off toward the pale apex, and
 * walks the hue per `harmony`. EVERY derived stop is gamut-mapped through
 * value.js's `mapColorToGamut` so none falls outside sRGB.
 *
 * Deterministic and DOM-free (SSR, happy-dom safe — `cssToOklch` is the only
 * string path and it parses via value.js, not a canvas). The returned length is
 * clamped to `[2, MAX_STOPS]`; L is monotonic ascending across the ramp.
 *
 * @param seed any CSS color string OR an `OklchStop` anchor.
 * @param options ramp shape — stop count, harmony, L/C/h spreads.
 */
export declare function deriveAurora(seed: string | OklchStop, options?: DeriveAuroraOptions): OklchStop[];
