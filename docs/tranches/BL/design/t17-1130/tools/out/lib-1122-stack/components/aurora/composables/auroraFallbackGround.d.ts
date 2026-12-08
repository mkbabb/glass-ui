/**
 * Aurora luminance-faithful fallback ground.
 *
 * The headless, software-raster substrate cannot run the live WebGL field, but
 * a consumer's CI/witness harness must still certify text-on-aurora AA contrast
 * floors HEADLESS (no `--use-gl=angle`). The flat `paletteToCssGradient`
 * placeholder (`color.ts`) is a deliberate "visually-adjacent approximation" — a
 * gamma-sRGB-stop `linear-gradient(135deg, …)` band whose MEAN luminance and
 * SPATIAL distribution both diverge from the shader's nuclei-field composite, so a
 * contrast capture against it certifies the WRONG floor. This module REPLACES it,
 * in the software-raster, capture substrate, with a FIELD-SAMPLED ground derived
 * from the SAME inputs the shader uploads (the palette stops + the nuclei field),
 * matching the composite's mean + per-quadrant luminance within the certify band.
 *
 * THE FIELD MATH IS MIRRORED CPU-SIDE, NOT RE-INVENTED. `sampleAuroraField`
 * reproduces the shader's STATIC (t=0) composite — `composition.glsl.ts`'s
 * `nucleiField` (the softmax-Gaussian over the nuclei → paletteId + valueMod) +
 * `samplePalette` (the linear-sRGB LUT lerp of the CPU-baked endpoints) + the
 * `valueVariance` modulation + the Khronos PBR-Neutral tonemap (`tonemap.glsl.ts`'s
 * `aces()`) + the mandatory `linearToSrgb` OETF. The
 * palette LUT is `oklchToLinear` (the SAME value.js Ottosson bake `flattenPalette`
 * feeds the GPU) — ONE color source, no re-implemented OKLCh math. The
 * between-endpoint interpolation runs in LINEAR (the linear-baked endpoints the
 * shader's LUT also reads); the shader's OKLCh between-stop refinement is a
 * sub-perceptual luminance delta on adjacent stops, well inside the certify band.
 *
 * THE GROUND IS A ONE-SHOT 2D-CANVAS RASTER (the "CSS/2D fallback" the brief names
 * verbatim — option b, the higher-faithfulness path). A low-res `<canvas>` 2D
 * context paints the downsampled nuclei-field raster (each texel its `sampleAuroraField`
 * color), exported ONCE as a `data:` URI and CSS-upscaled (`image-rendering` smooth →
 * bilinear, which preserves the per-quadrant MEAN luminance) — so the painted ground
 * reproduces the composite's SPATIAL luminance, not a partial-alpha approximation. It
 * paints once at mount and parks (no rAF, zero ongoing GPU). When no `document` is
 * available (SSR, happy-dom) it degrades to a deterministic pure-CSS layered
 * `radial-gradient` stack (zero canvas) — the same field samples, the SSR-safe form.
 * The luminance metrics (mean + the 4-quadrant relative luminance) are returned
 * alongside so the gate, π can MEASURE the faithfulness claim rather than assert it.
 */
import type { AuroraConfig, AuroraNucleus } from "../constants/presets.js";
/** A linear-sRGB triple in [0,1]. */
type Lin = [number, number, number];
/** Linear-sRGB relative luminance (Rec.709, WCAG), the contrast-floor metric. */
export declare function relativeLuminance([r, g, b]: Lin): number;
/**
 * The static (t=0) nuclei field at normalized `(x, y)` — mirrors
 * `composition.glsl.ts`'s `nucleiField`. At t=0 the drift orbit term vanishes
 * (cos 0, sin 0 → the nucleus sits at its authored position), so the field is a
 * pure softmax-Gaussian over the static nuclei: `w_i = exp(-β·d2_i/r_i²)`,
 * `paletteId = Σ(w_i·bias_i)/Σw_i`, `valueMod = Σ(w_i·vbias_i)/Σw_i`. The
 * anisotropic-ellipse local-frame rotation (elongation + angle) is reproduced.
 *
 * NOTE the Y convention: the shader flips Y at the uniform boundary
 * (`uniformBridge.flipY`) so a CSS-top-origin `nucleus.y` becomes a shader
 * bottom-origin position, AND the fragment samples `vUv` (bottom-origin). Sampling
 * here in CSS-top-origin against the AUTHORED (un-flipped) positions reproduces the
 * same field in the SAME visual frame — the two Y flips cancel, so the emitted CSS
 * ground (top-origin) matches the rendered surface visually.
 */
export declare function nucleiFieldStatic(nuclei: readonly AuroraNucleus[], softmaxBeta: number, x: number, y: number): {
    paletteId: number;
    valueMod: number;
};
/**
 * Sample the aurora's STATIC composite at normalized `(x, y)` → a gamma-sRGB
 * `[r,g,b]` in [0,1]. The full CPU mirror of the shader main() output transfer:
 * field → linear palette LUT → valueVariance modulation → PBR-Neutral tonemap →
 * the `clamp(col*0.985 + 0.008)` toe → the `linearToSrgb` OETF. The drift, breath
 *, cursor, medium-texture terms are STATIC (t=0, no cursor, the atmospheric
 * smooth pole) — the luminance ground the certify reads, not the live animation.
 */
export declare function sampleAuroraField(config: AuroraConfig, x: number, y: number): Lin;
/** The luminance metrics the gate, π MEASURES the faithfulness against. */
export interface AuroraGroundMetrics {
    /** Mean relative luminance over the sample grid (gamma → relative-luminance). */
    mean: number;
    /** The 4-quadrant mean relative luminance, [topLeft, topRight, bottomLeft, bottomRight]. */
    quadrants: [number, number, number, number];
}
export interface AuroraFallbackGroundOptions {
    /** Field-sample grid resolution per axis (default 8 → an 8×8 = 64-sample ground). */
    grid?: number;
}
export interface AuroraFallbackGround {
    /** The CSS `background-image` value — a layered radial-gradient nuclei-glow field. */
    backgroundImage: string;
    /** The CSS `background-color` base fill (the field-mean color — the luminance anchor). */
    backgroundColor: string;
    /** The measured luminance metrics (mean + per-quadrant) for the certify band. */
    metrics: AuroraGroundMetrics;
}
/**
 * Build the luminance-faithful CSS fallback ground for an aurora config.
 *
 * Samples the static field at a `grid × grid` lattice (the SAME `sampleAuroraField`
 * the gate, π measures), emits a stack of soft `radial-gradient` layers — one per
 * sample cell, centred on the cell, fading to transparent at ~the cell radius — over
 * a base fill at the FIELD-MEAN color. The base fill anchors the global luminance;
 * the radial layers paint the spatial nuclei-glow distribution, so the ground reads
 * as the same atmosphere the composite paints, not a flat diagonal band. Pure CSS,
 * zero canvas, deterministic from the config (palette + nuclei) — a re-run with the
 * same config reproduces it byte-for-byte.
 *
 * The returned `metrics` are computed over the SAME sample lattice the layers paint,
 * so the gate's certify-band assertion measures the ground the consumer actually
 * sees (not a separate idealization).
 */
export declare function auroraFallbackGround(config: AuroraConfig, options?: AuroraFallbackGroundOptions): AuroraFallbackGround;
/**
 * The identity of a config's fallback ground: the palette and the preset's field
 * shape (softmax sharpness, value variance, and each nucleus's radius, ellipse and
 * biases), without the nuclei positions.
 *
 * `Aurora.vue` encodes the ground once per key (atlas U/B7 F6, O-16). Nuclei that
 * move (a scroll lean, a drift a consumer drives) move only on the GPU path; the
 * ground stays the field the preset was mounted with. Two configs with the same key
 * paint the same ground, so a config change that keeps the key costs no encode and
 * no `background-image` write.
 */
export declare function auroraGroundKey(config: AuroraConfig): string;
export {};
