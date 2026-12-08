/** The per-sample result — the luminance, the one signal the cascade reads. */
export interface SampleResult {
    /** WCAG relative luminance of the sampled backdrop (0..1). */
    luma: number;
}
/**
 * The KNOWN background-layer source for the ANIMATED case — an HTMLCanvasElement, a
 * getter, a CSS selector resolved against the document, or null. The observer's
 * `backgroundCanvas` option is this type.
 */
export type BackgroundCanvasSource = HTMLCanvasElement | (() => HTMLCanvasElement | null) | string | null;
/** The downsample resolution for the animated-field read (a 32×32 mean). */
export declare const SAMPLE_DOWNSAMPLE = 32;
export declare const FIELD_ALPHA_FLOOR = 0.02;
/**
 * Resolve the animated-case source canvas from the observer's `backgroundCanvas`
 * option (an element, a getter, a selector, or nullish). A nullish source
 * auto-discovers the shell field canvas — the rewire to the live shell field
 * (backward-safe: no field canvas → null → the static elementsFromPoint path).
 */
export declare function resolveSourceCanvas(src: BackgroundCanvasSource | undefined): HTMLCanvasElement | null;
/**
 * Sample the ANIMATED backdrop: downsample the resolved source canvas under the
 * surface's bounding box → mean relative luminance. Returns null if no source, an all-transparent
 * (unrendered) field, or a tainted canvas — the live caller writes `unavailable` on a
 * null; it NEVER falls to the static stack-walk (that coalescing is forbidden).
 *
 * The field canvas is TRANSLUCENT, so each downsampled pixel is composited over the
 * REAL opaque page `underlay` (resolved by `resolveUnderlayRgb` from the same stack the
 * static sampler reads) — the same translucent field over a dark page vs a light page
 * yields DISTINCT luma. Passing a fixed white underlay collapses that distinction and
 * is the born-RED this repairs. The underlay feeds the EXISTING luma→tint axis; it is
 * NOT a second opacity/attenuation axis.
 */
export declare function sampleAnimated(el: HTMLElement, source: HTMLCanvasElement | null, ctx: CanvasRenderingContext2D | null, underlay: readonly [number, number, number]): SampleResult | null;
/**
 * The REAL opaque page underlay beneath the surface — the color the TRANSLUCENT
 * animated field composites OVER. Reuses `resolveBackdropRgba` (the same stack the
 * static sampler reads), dropping alpha to an opaque triple; falls back to the
 * CSS-initial white viewport when nothing opaque paints under the surface. This is the
 * luma→tint axis input for `sampleAnimated`, NOT a second opacity/attenuation axis.
 */
export declare function resolveUnderlayRgb(el: HTMLElement, ctx: CanvasRenderingContext2D | null): [number, number, number];
/**
 * Sample the STATIC backdrop: reduce the resolved backdrop (`resolveBackdropRgba`) to
 * relative luminance. The reusable 2D context is passed in.
 */
export declare function sampleStatic(el: HTMLElement, ctx: CanvasRenderingContext2D | null): SampleResult | null;
