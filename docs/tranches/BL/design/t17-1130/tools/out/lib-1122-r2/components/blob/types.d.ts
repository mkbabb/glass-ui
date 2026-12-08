import type { InjectionKey } from "vue";
export type BlobMood = "idle" | "happy" | "curious" | "sleepy" | "excited";
/** Smin merge variant — `quadratic` (cheap, creased) | `circular` (rounder menisci). */
export type BlobMerge = "quadratic" | "circular";
/**
 * Render-quality axis: `full` (default) renders the metaball pass at the
 * clamped DPR; `half` renders the backing store at HALF resolution and lets the
 * browser bilinear-upsample on composite (~4× fragment savings for weak GPUs — the
 * blob is the ideal candidate: the soft FBM/AA edge hides the interpolation).
 */
export type BlobQuality = "full" | "half";
export interface MoodParams {
    orbitSpeedScale: number;
    wobbleScale: number;
    pulseFreq: number;
    pulseAmp: number;
    noiseAmp: number;
    hueRange: number;
    satShift: number;
    brightnessShift: number;
    smoothK: number;
    pointerAttraction: number;
    mergeRate: number;
    /** Mood-driven iridescence/SSS intensity multiplier (excited > 1, sleepy < 1). */
    iridScale: number;
}
export interface MetaballSource {
    x: number;
    y: number;
    radius: number;
    opacity: number;
    /**
     * the per-source SPLIT token (default `false`). When a
     * satellite is mid-`fissioning`, this is `true` and the uniform packers DROP the
     * `orbitWiden` bridge to nominal for it ALONE, so its neck thins past the smin reach
     * and SNAPS into a free bead. Every non-fissioning source keeps the full bridge (the
     *  "instant fully-detached disc" cure). Trail sources never fission (`false`).
     */
    fissioning?: boolean;
}
export type SatellitePhase = "orbiting" | "merging" | "absorbed" | "emerging" | "fissioning";
export interface SatelliteInternal {
    phase: SatellitePhase;
    phaseStart: number;
    phaseDuration: number;
    timeOrigin: number;
    angularSpeed: number;
    phaseOffset: number;
    baseRadiusX: number;
    baseRadiusY: number;
    wobbleAmp1: number;
    wobbleFreq1: number;
    wobbleAmp2: number;
    wobbleFreq2: number;
    pertXAmp: number;
    pertXFreq: number;
    pertXPhase: number;
    pertYAmp: number;
    pertYFreq: number;
    pertYPhase: number;
    startX: number;
    startY: number;
    endX: number;
    endY: number;
    /**
     * The live phase token the uniform packers READ to phase-scope `orbitWiden`. Mirrors
     * `phase`, but exposed on the published `MetaballSource` (below) so the GL leaves can
     * gate the bridge widen per-satellite WITHOUT importing the satellite internals. A
     * fissioning satellite drops to nominal bridge (its neck snaps); every other
     * satellite keeps the full+capped widen ( cured).
     */
    fissioning: boolean;
    /**
     * the phase-local SNAP latch: false at the fission
     * beat start, set true once the neck crosses the snap band (so the body-pulse recoil
     * kick fires EXACTLY ONCE per pinch, not every frame across the snap window).
     */
    snapFired: boolean;
}
/** Body, orbit, and satellite geometry. */
export interface BlobGeometry {
    canvasSize: number;
    bodyRadius: number;
    satelliteCount: number;
    satelliteRadius: number;
    orbitRadius: number;
    eccentricity: number;
}
/** Satellite merge/absorb/emerge/orbit lifecycle DURATIONS (ms). */
export interface BlobSatelliteTiming {
    mergeDuration: number;
    absorbedDuration: [number, number];
    emergeDuration: number;
    orbitDuration: [number, number];
}
/** The living membrane — smin merge + surface noise/warp + pulsation. */
export interface BlobMembrane {
    smoothK: number;
    /** Smin merge variant — `quadratic` (default) | `circular` (rounder menisci). */
    merge: BlobMerge;
    noiseAmp: number;
    noiseFreq: number;
    noiseSpeed: number;
    /**
     * Domain-warp strength on the FBM edge displacement (0 = plain fbm, the
     * pre-warp look; ~0.6 = a marbled organic membrane). Taste-first low default.
     */
    warpAmp: number;
    pulseFreq: number;
    pulseAmp: number;
}
/** Palette + OKLCh color-perturbation atom. */
export interface BlobColor {
    paletteStops: string[];
    satelliteColors?: string[];
    hueRange: number;
    satShift: number;
    brightnessShift: number;
    colorNoiseFreq: number;
    colorNoiseSpeed: number;
    /**
     * The OKLab-L floor for the deepest derived palette stop, preventing a
     * seed-derived hero body from collapsing toward an illegible near-black.
     * Palette derivation reads it through `deriveBlobPalette.lightnessFloor`.
     * Bounded to `[0.12, 0.20]` OKLab L by `LIGHTNESS_FLOOR_BRACKET` and
     * `clampLightnessFloor`; default 0.15. This does not affect the pre-baked
     * default `paletteStops`.
     */
    lightnessFloor?: number;
}
/** The lit-glass surface — Blinn-Phong glint + Fresnel rim + iridescence/SSS/core-glow. */
export interface BlobSurface {
    lit: boolean;
    /**
     * Procedural 2D SDF soft-shadow march. The contact shadow follows the irregular
     * silhouette rather than a disc or box, gated by `uShadow`. Default on; the
     * flat `blob` stage is shadowless through `uStage`.
     */
    shadow: boolean;
    /**
     * Soft-shadow penumbra hardness: the inverse light-source
     * size fed to the IQ rmshadows march `w` term (a higher value = a harder penumbra).
     * Range 4–48, default 16.
     */
    shadowSoftness: number;
    /** CSS color for the Fresnel rim tint (resolved through the `/color` leaf). */
    rimColor: string;
    /** Light direction [x, y, z] (normalized in-shader). */
    lightDir: [number, number, number];
    specStrength: number;
    /** Specular exponent (16-64 — a tight glint). */
    specShininess: number;
    /** Fresnel/Schlick exponent (~2-3). */
    rimPower: number;
    rimStrength: number;
    /** Warm-pearl rim sheen weight (0 = off). */
    iridescence: number;
    /** Base hue (degrees) the warm-biased cosine palette centres on. */
    iridHue: number;
    /** Animated-thickness scroll speed for the iridescent shimmer. */
    iridSpeed: number;
    /** Fast-SSS back-light weight. */
    sssScale: number;
    /** Fast-SSS exponent. */
    sssPower: number;
    /** Thickness-driven inner-luminosity (core glow) lift. */
    coreGlow: number;
    /**
     * the MERCURY-COLONY split register (the OPT-IN scalar,
     * 0..1, default the calm floor `0`). At `0` a flat-surface configuration stays
     * calm: a permanently bonded merge/unmerge breath with no pinch, so the existing
     * studio and page presets remain unchanged and `orbitRadius 0.17` is not
     * re-based). Lifting it toward `1` arms the `fissioning` beat: the colony breathes a
     * satellite OUT through a thinning neck whose gap exceeds the smin reach so it SNAPS
     * into a free orbiting bead (the mercury pinch), then re-merges next cycle. This is a
     * DERIVED bundling over the EXISTING `surface` atom — NOT
     * a 9th geometry atom; the split rides MOTION (the satellite moves) on the EXISTING
     * phase machine, NOT a global smin-band re-base (which would lean-regress per
     *  D2). Mood-coupled: `excited` splits more, `sleepy` barely. The
     * `colony`/`mercury` register a consumer/studio opts into.
     */
    fissionAmp: number;
}
/** Pointer interaction — lean, squash-stretch, click-impulse. */
export interface BlobInteraction {
    pointerAttraction: number;
    pointerStrength: number;
    /**
     * Velocity-driven volume-preserving squash-and-stretch magnitude (0 = off).
     *
     *  D3 — a SWAMPED fine-detail axis. The squash rides the smoothed
     * spring velocity (`useBlobPointer`'s critically-damped `response: 0.18` follow),
     * which is heavily damped and down-scaled into body space — so the tanh-saturated
     * elongation reads at the noise floor (a live readback measured 0% body-aspect change
     * between `stretch=0` and `stretch=1.5`). It is NOT a primary axis: it adds a subtle
     * elongation on a FAST flick over the much louder lean/follow/pseudopod channel that
     * dominates the deformation. Kept (the volume-preserving map is correct and lands a
     * whisper on the fastest flicks) but DEMOTED — the demo no longer surfaces it as a
     * top-level slider (the flick blurb is honest-down to match). A consumer that wants a
     * pronounced taffy-pull raises this AND uncouples the velocity from the spring smooth.
     */
    stretch: number;
    /** Click spring-impulse amplitude (a one-shot bouncy pulse on the body radius). */
    clickImpulse: number;
}
/** Externally tunable blob configuration — EIGHT cohesive atoms, defaults via `BLOB_CONFIG_DEFAULTS`. */
export interface BlobConfig {
    geometry: BlobGeometry;
    satellites: BlobSatelliteTiming;
    membrane: BlobMembrane;
    color: BlobColor;
    surface: BlobSurface;
    interaction: BlobInteraction;
    /**
     * The sole flat↔dressed surface axis. Values are clamped to `[0, 1]`: `0` is the
     * flat warm-cream blob, `1` is the fully dressed lit meatball, and intermediate
     * values smoothly interpolate the surface over the shared smin geometry.
     */
    morphT: number;
    quality: BlobQuality;
    tempo: number;
}
export declare const BLOB_CONFIG_DEFAULTS: BlobConfig;
export declare const BLOB_CONFIG_KEY: InjectionKey<BlobConfig>;
