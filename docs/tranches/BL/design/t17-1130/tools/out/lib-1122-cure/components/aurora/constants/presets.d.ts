/**
 * Aurora library configuration.
 *
 * Authored presets (Sky, Dawn, Meadow, Deliberative, Day9, Oil Impasto,
 * Oil Gestural, Oil Van Gogh, Crayon Sunset, Crayon Rainbow, Crayon Ocean)
 * live in the consumer — see demo/stories/substrates/aurora/presets.ts.
 *
 * Named themed presets belong in each consumer project. The library exports only
 * the shape and a minimum-viable DEFAULT_AURORA_CONFIG for the component's own
 * type-check ergonomics.
 */
import type { OklchStop } from "../../../composables/color/index.js";
export type { OklchStop };
import type { HueInterpolationMethod } from "@mkbabb/value.js/color";
export type AuroraHuePath = HueInterpolationMethod;
export type AuroraSource = "palette" | "image";
import type { ImageInputSource } from "../composables/textureUpload.js";
export type AuroraImageSource = ImageInputSource;
export type { ImageInputSource };
/** The per-fragment blur-radius band (uv units) the drifting zone lerps between. */
export interface AuroraImageBlur {
    /** Blur radius (uv) at zone 0 — the near-sharp zones. */
    min: number;
    /** Blur radius (uv) at zone 1 — the dramatically-dissolved zones. */
    max: number;
}
export interface AuroraNucleus {
    /** 0..1 in CSS-top-origin space (0 = top, 1 = bottom). Runtime flips Y. */
    x: number;
    y: number;
    /** Radius of Gaussian falloff, in normalized canvas units. 0.15..0.8. */
    radius: number;
    /** 0..1 — which palette stop this nucleus pulls toward. */
    paletteBias: number;
    /** -0.3..0.3 — lightness pull within the nucleus's zone of influence. */
    valueBias: number;
    /** 0..0.08 — orbit amplitude for slow drift (the visible-travel gate). */
    driftRadius: number;
    /** 0..2π — phase seed. */
    driftPhase: number;
    /**
     * Major:minor axis ratio. 1.0 = isotropic (default). Range [1, 3]. The
     * nucleus's Gaussian becomes an ellipse stretched along `angle`.
     */
    elongation?: number;
    /**
     * Major-axis orientation in degrees, CSS-top-origin (matches y-flip).
     * Default 0 (horizontal). Range [-180, 180]. Runtime converts to radians.
     */
    angle?: number;
}
export type AuroraMedium = "smooth" | "pastel" | "watercolor" | "oil" | "crayon" | "vangogh" | "oil-pastel" | "kuwahara" | "metal" | "metal-gradient";
/** Oil-stroke sub-mode. Applied only when `medium === "oil"`. Routes inside the shader. */
export type StrokeMode = "oil" | "knife" | "chunky";
export type FlowPattern = "none" | "radial" | "swirl" | "diagonal" | "multi" | "tensor";
/**
 * How a stroke's orientation is sourced. `flow` keeps the hand-authored
 * `flowField` pattern + per-cell jitter (the named legacy choice); `tensor`
 * substitutes the structure-tensor minor-eigenvector (the color field's own
 * edge-tangent flow). No default that hides one as a duplicate of the other.
 */
export type StrokeOrient = "flow" | "tensor";
export type WarpMode = "fbm" | "cellular" | "hybrid" | "curl";
/**
 * Interactivity shape. Each axis opts Aurora into a pointer/scroll response:
 * - `light`  — the cursor drives the impasto `uLightDir` (cursor-as-light + idle orbit).
 * - `scroll` — palette/breath progress couples to scroll (via `useScrollProgress`).
 * - `swirl`  — cursor-local warp and luminance lean on both engines.
 * - `amplitude` — sizes the transient burst folded into cursor strength on the CPU.
 * Every axis is suppressed under `prefers-reduced-motion` + the DockBackgroundToggle
 * pause (the master tempo scalar is the single suppression seam).
 *
 * `swirl` is ON by default — a config opts OUT with `swirl: false`. Every aurora is
 * pointer-shapeable, and a capability parked behind an opt-in flag is a capability the
 * surface does not have. `light` and `scroll` remain explicit opt-ins: `light` is only
 * meaningful where the config carries impasto to relight (see its own note), and `scroll`
 * re-times the shader clock against page position, which no surface should inherit.
 */
export interface AuroraInteractivity {
    /**
     * Cursor-driven impasto relight. Steers `uLightDir`, which only `relightImpasto`
     * consumes, and every term of that is multiplied by `uImpasto` — so `light` steers
     * relighting ONLY where `impasto > 0`. The medium name is not the key: `impasto`
     * defaults to 0 (`DEFAULT_AURORA_CONFIG`) and the atoms door raises it for `oil` and
     * `vangogh` alone, so `light` over crayon, pastel, watercolor, oil-pastel, kuwahara
     * or either metal shapes nothing unless the config sets `impasto` itself.
     */
    light?: boolean;
    scroll?: boolean;
    /**
     * Cursor-local field warp and luminance lean. The atoms
     * door defaults it ON when interactive, including on the smooth medium.
     */
    swirl?: boolean;
    /**
     * Sized burst amplitude (0..1). The CPU projection folds
     * the pointer-field burst into the shared cursor strength before either engine sees it.
     */
    amplitude?: number;
}
export interface AuroraFlow {
    pattern: FlowPattern;
    /** 0..1 CSS-top-origin. Runtime flips Y. */
    focalX: number;
    focalY: number;
    /** Degrees. Only used for "diagonal". */
    angle: number;
    /** 0..1 curl intensity (attenuated per-pattern inside the shader). */
    curl: number;
}
export interface AuroraConfig {
    palette: OklchStop[];
    nuclei: AuroraNucleus[];
    softmaxBeta: number;
    valueVariance: number;
    warpAmount: number;
    warpScale: number;
    warpDrift: number;
    warpMode: WarpMode;
    noiseOctaves: 3 | 4 | 5;
    source?: AuroraSource;
    /**
     * the photo the `source:"image"` program dissolves. A URL
     * string, `Blob` (decoded through the shared normalisation) OR an already-uploadable
     * source (`ImageBitmap`/`HTMLImageElement`/…). Ignored when `source !== "image"`.
     */
    src?: AuroraImageSource;
    /**
     * the per-fragment blur-radius band (uv units) the drifting
     * zone lerps between (`radius = mix(min, max, zone)`). Optional; omitted = the
     * `IMAGE_BLUR_MIN_DEFAULT`/`IMAGE_BLUR_MAX_DEFAULT` band (near-sharp → heavy-bokeh
     * dissolve). Only read on the `source:"image"` program.
     */
    imageBlur?: AuroraImageBlur;
    medium: AuroraMedium;
    /**
     * Hue-arc method for OKLCh palette interpolation. Optional;
     * omitted = `"shorter"` (the OKLab-rectangular ramp — the muddy-midtone-free
     * default). `"increasing"`/`"decreasing"` request the OKLCh hue-arc for a
     * deliberate rainbow sweep across the stops.
     */
    huePath?: AuroraHuePath;
    flow: AuroraFlow;
    /**
     * How the painterly stroke direction is sourced. Optional; omitted =
     * `"flow"`, the hand-authored `flowField` pattern. `"tensor"` substitutes the
     * structure-tensor minor eigenvector, the color field's edge-tangent flow;
     * the `vangogh` and `oil-pastel` mediums force it.
     */
    strokeOrient?: StrokeOrient;
    strokeAmount: number;
    strokeScale: number;
    strokeAnisotropy: number;
    strokeLayers: 1 | 2;
    strokeMode: StrokeMode;
    wetEdge: number;
    granulation: number;
    impasto: number;
    brokenColor: number;
    canvasGrain: number;
    /**
     * Anisotropic-Kuwahara painterly-finish knobs (the
     * `medium:"kuwahara"` register; the WGSL primary's keystone). Optional; omitted =
     * the recipe defaults (radius 0.010 procedural-patch units, q 4.0 the SOFT
     * variance-weight exponent). Sectors are fixed at 8 (the soft-blend overlap floor —
     * not an authoring axis). These ride the appended WGSL `kuwahara`/`scalars5` struct
     * lanes; a smooth/non-kuwahara config leaves them at the default (a no-op).
     */
    kuwaharaRadius?: number;
    kuwaharaQ?: number;
    /**
     * Metal-medium knobs for `medium:"metal"` and `"metal-gradient"` (uMedium==8/9).
     * Optional; omitted = the recipe
     * defaults (`METAL_POLISH_DEFAULT` catch intensity, `METAL_HEIGHT_SCALE_DEFAULT`
     * relief tilt). `metalPolish` scales the specular catch; `metalHeightScale` scales
     * the luma-relief → normal tilt (a higher value reads as sharper folds). On the WGSL
     * primary these ride the free cursor.z/.w pad lanes; the.frag carries them as its
     * own uniforms. A non-metal config never reads them (no-op).
     */
    metalPolish?: number;
    metalHeightScale?: number;
    /**
     * Impasto relight direction (the movable directional source the
     * accumulated paint-height field catches). Optional; omitted = upper-left
     * Unit-ish [x, y, z] in screen space (z toward the viewer). The shader
     * re-normalizes it.
     */
    lightDir?: [number, number, number];
    /**
     * Relight tint for the impasto catch-light. Optional;
     * omitted = the canonical warm-white the shared `warmCatchLight` OKLCh helper
     * derives (the `(0.985, 0.0125, 77.5°)` anchor — perceptually a warm-white, on
     * the OKLCh core). Author it either as a raw LINEAR-light
     * `[r,g,b]` triple OR as an `{L,C,h}` OKLCh anchor (the bridge derives the linear
     * triple via `warmCatchLight`). The diffuse + Blinn-specular terms modulate by it.
     */
    lightColor?: [number, number, number] | OklchStop;
    nucleiDrift: number;
    paletteDrift: number;
    breathDepth: number;
    breathPeriod: number;
    saturation: number;
    paperGrain: number;
    /**
     * Pigment alpha of the PAINTED image, 0..1. Live presentation applies it once as the
     * canvas element's own opacity; capture keeps it in the transparent GPU buffer.
     *
     * It composites over the palette-derived GROUND placeholder, which is mounted
     * unconditionally at full opacity and is alpha-blind — a raster of the same field —
     * so `alpha` re-weights the ground→field dissolve, not the surface's delivered
     * presence. The presence envelope is the `opacityCeiling` prop, applied once around
     * placeholder + canvas together.
     */
    alpha: number;
    /**
     * the §3 chroma FLOOR (the warm-field vividness contract).
     * Optional; omitted = `DEFAULT_VIVIDNESS` (1 — high, the library's vivid identity).
     * A shader-resident OKLab chroma-floor lifts any pale zone toward `VIVID_TARGET`
     * (mode-scaled in the shader) so the field never resolves toward gray BEHIND glass
     * the literal fix for the "missing colorful field → gray glass" defect. The lift
     * is HUE-PRESERVING (scales chroma along the zone's existing OKLab direction); below
     * `VIVID_EPS` the hue is precision noise, so the floor synthesizes along the WARM
     * anchor (`VIVID_WARM_ANCHOR`) — NEVER teal/navy, the warm-floor guarantee. A
     * deliberately-pale hero surface opts OUT with `vividness: 0` (the new lanes write 0,
     * so a `vividness:0` config is byte-identical to the pre-floor render — the gated
     * identity move). Range 0..1.
     */
    vividness?: number;
    /**
     * Pointer/scroll interactivity. `swirl` is ON unless a config says
     * `swirl: false` — the pointer shapes every aurora by default, PRM-guarded by the
     * master tempo scalar. `light` and `scroll` stay explicit opt-ins.
     * Aliased on `/api` as part of the `AuroraConfig` surface.
     */
    interactivity?: AuroraInteractivity;
}
/**
 * The per-axis liveness floor of the drift demand gate.
 *
 * The four drift axes do NOT share a domain — nuclei 0..0.05, palette 0..0.04, breath
 * 0..0.15, warp 0..0.015 — so ONE flat epsilon over raw values would retire whole axes
 * (any epsilon that reaches `paletteDrift` is above `warpDrift`'s entire range). Each
 * axis therefore carries its own floor, seeded at 1% of that axis's authored domain.
 *
 * The floors are the SHAPE, not the cut. Cutting them where they would actually park a
 * loop is a PAINT decision and it is `W-AURORA-FIELD`'s (π-FIELD), because the shipped
 * configs do not separate in config space: the recessive shell field
 * (`aurora-hero.ts` `nucleiDrift`/`paletteDrift` 0.012) and the focal studio default
 * (0.015) sit 25% apart on both axes and are identical on the other two. What separates
 * them is not the drift amplitude but the composited range their palettes can express —
 * shell chroma ≤ 0.07 over an L span of 0.03 against the studio's C 0.16/0.13/0.095 —
 * and that term is the field re-founding's to derive, not this gate's to guess.
 */
export declare const AURORA_DRIFT_FLOOR: {
    readonly nucleiDrift: 0.0005;
    readonly paletteDrift: 0.0004;
    readonly breathDepth: 0.0015;
    readonly warpDrift: 0.00015;
};
/**
 * The demand gate over the four drift axes — the ONE predicate the WebGL2 frame loop
 * and BOTH WGSL loops consume.
 *
 * It was three copies of a `!== 0` ladder, and they had already diverged: the image
 * pipeline's copy omitted `breathDepth`, so an image-source aurora carrying breath and
 * no drift parked its loop and never rendered the breath. Liveness is an AMPLITUDE
 * question against each axis's own domain, never a literal comparison against zero.
 */
export declare function isAuroraDriftLive(config: AuroraConfig): boolean;
/**
 * Pointer-cursor API exposed by `createAurora`. Values in 0..1 (CSS-top-origin).
 * Runtime flips Y and eases internally.
 */
export interface AuroraCursorApi {
    setCursor(x: number, y: number, strength?: number): void;
    clearCursor(): void;
    setCursorRadius(r: number): void;
}
export interface AuroraInstance extends AuroraCursorApi {
    /**
     * Start GPU initialization. Idempotent. With the `"eager"` capture
     * `initStrategy`, `createAurora` calls this before
     * returning; on `"deferred"` the consumer (e.g. `useAurora`) invokes it
     * past first paint. A no-op once armed or once `dispose()` has run.
     */
    arm(): void;
    /**
     * Device-resolved arm promise. On the WebGPU
     * backend `renderAt`/`arm` are no-ops until this resolves the async
     * adapter→device→configure→setup prelude. A CAPTURE consumer (thumbnail bake)
     * MUST `await armAsync()` before the first `renderAt` or the frame is BLANK
     * (the dead-preview defect). The WebGL2 fallback resolves immediately.
     */
    armAsync(): Promise<void>;
    update(cfg: AuroraConfig): void;
    /** Whether the frames are still easing to the last config set (`update`). */
    readonly settling: boolean;
    /** Render a single deterministic frame at time `t` (seconds). Used for thumbnail bakes. */
    renderAt(timeSec: number): void;
    pause(): void;
    resume(): void;
    dispose(): void;
}
export declare const MAX_NUCLEI = 8;
export declare const MAX_STOPS = 8;
/**
 * The default `vividness` for a bare `<Aurora>` — HIGH (the library's vivid identity).
 * This INVERTS the pre-floor status quo: vivid is the default, pale is the explicit
 * `vividness: 0` opt-out. The literal §3 fix — a warm glass plate over the default field
 * now reads transmissive-not-gray because the field carries chroma.
 */
export declare const DEFAULT_VIVIDNESS = 1;
/**
 * The per-fragment OKLab chroma the floor lifts a pale zone TOWARD at `vividness:1`
 * (the shader scales this by a mode factor — a dim/dark field needs more chroma to read
 * vivid through glass). Tuned so the lifted DEFAULT field clears the §3 transmissive
 * floor (mean OKLab chroma ≥ 0.045) with headroom; a vivid zone above this is untouched.
 * Mirrored as `VIVID_TARGET` in the GLSL + WGSL twins.
 */
export declare const VIVID_TARGET = 0.115;
/**
 * The default `metalPolish` (specular catch intensity) for a `medium:"metal"` or
 * `"metal-gradient"` config when omitted. The metal light rakes at unit intensity.
 */
export declare const METAL_POLISH_DEFAULT = 1;
/**
 * The default `metalHeightScale` (luma-relief → normal tilt) when omitted. A higher
 * value reads as sharper metal folds; 1 is the calibrated warm-folded-metal default.
 */
export declare const METAL_HEIGHT_SCALE_DEFAULT = 1;
/**
 * The default near-sharp blur radius (uv units) at zone 0 for a `source:"image"` aurora
 * a whisper so the recognizable zones read crisp against the dissolved ones.
 */
export declare const IMAGE_BLUR_MIN_DEFAULT = 0.004;
/**
 * The default dissolved blur radius (uv units) at zone 1 — a heavy bokeh over the fixed
 * 24-tap kernel reads as a "dramatically dissolved" abstract wash at field scale (the
 * kuwahara-budget precedent: the RADIUS carries the dissolve, never the tap count).
 */
export declare const IMAGE_BLUR_MAX_DEFAULT = 0.06;
/**
 * A neutral starting point for consumers that build their own config from scratch.
 * Not a themed preset — the demo's 11 authored presets override every field.
 */
export declare const DEFAULT_AURORA_CONFIG: AuroraConfig;
/**
 * `PAPER_WASH_GROUND` — the library-canon recessive-ground crayon calibration.
 * A pure PRESET PARTIAL (no
 * palette/nuclei/motion) pinning the recessive crayon-ground deposition dials so a
 * data-ground aurora reads as paper-on-tooth without each consumer dial-tuning the
 * same recessive calibration by hand. It carries NO palette/nuclei — the consumer
 * spreads it over its own pole-derived pigment (page-glow IS data-glow):
 * `const cfg = {...consumerBase,...PAPER_WASH_GROUND }`.
 *
 * House-rule clean (presets-in-consumers): this is the LIBRARY's own recessive-ground
 * IDENTITY, not a consumer theme — admissible at the root. `satisfies
 * Partial<AuroraConfig>` holds (every key is a first-class `AuroraConfig` field;
 * the `crayon` medium is `uMedium==4`).
 */
export declare const PAPER_WASH_GROUND: {
    readonly medium: "crayon";
    readonly strokeOrient: "tensor";
    readonly granulation: 0.3;
    readonly canvasGrain: 0.5;
    readonly strokeAmount: 0.35;
    readonly strokeAnisotropy: 0.5;
    readonly strokeLayers: 1;
    readonly impasto: 0;
    readonly brokenColor: 0;
    readonly wetEdge: 0;
    readonly saturation: 0.92;
    readonly paperGrain: 0.008;
};
/**
 * `STILL_FIELD` — a field that draws once and asks for no further frame (A7, P-G2).
 * A PRESET PARTIAL over the consumer's own palette and nuclei, spread LAST:
 * `const cfg = { ...consumerBase, ...STILL_FIELD }`.
 *
 * Every drift axis is 0, so `isAuroraDriftLive` parks the loop after the first frame,
 * and the film grain (`paperGrain`) is 0, because the shader reseeds it from the clock on
 * every drawn frame, which reads as flicker over a full page whenever something else asks
 * for one. The canvas tooth (`canvasGrain`) is spatial, not clocked, so it stays: a still
 * field keeps its texture. A pointer
 * still wakes the loop only while it moves (the shared field's own rest gate), and the
 * field settles back to the same still frame. Use it behind data: the page's motion
 * budget belongs to the marks, not the ground.
 */
export declare const STILL_FIELD: {
    readonly nucleiDrift: 0;
    readonly paletteDrift: 0;
    readonly warpDrift: 0;
    readonly breathDepth: 0;
    readonly paperGrain: 0;
};
