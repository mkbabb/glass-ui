import { type Ref } from "vue";
import { type BackgroundCanvasSource } from "./backdropLuminanceSample.js";
/** The discrete backdrop bucket derived and written by the observer. */
export type GlassBackdropBucket = "light" | "dark";
export interface UseGlassBackdropLuminanceOptions {
    /**
     * The KNOWN background-layer source for the ANIMATED case — an HTMLCanvasElement
     * (or a getter, a CSS selector resolved against the document). When present, the
     * observer downsamples this canvas under the surface's bounding box each settle
     * instead of the static `elementsFromPoint` stack-walk. The aurora/blob `<canvas>`
     * the surface floats over.
     */
    backgroundCanvas?: BackgroundCanvasSource;
    /**
     * Force LIVE re-sampling on (mirrors the `data-glass-sample="live"` attribute on
     * the target). Default: read from the target's `data-glass-sample === "live"`
     * attribute. The static page case samples once on mount + resize-settle; the live
     * case also re-samples, throttled, when the field paints, the page scrolls, the
     * theme changes or a transition on the field ends.
     */
    live?: boolean;
    /**
     * The luminance threshold above which the backdrop is `light` (engages the darken).
     * Default 0.6 — a near-white page surface (luma ≈ 0.9) is light; a dark substrate
     * (luma ≈ 0.1) is dark; a mid aurora bleed crosses here.
     */
    lightThreshold?: number;
    /**
     * Minimum milliseconds between live samples (the ≤ 4 Hz throttle floor).
     * Default 250 (4 Hz) and bounded to at least 250ms.
     */
    minSampleIntervalMs?: number;
    /**
     * Write the discrete `--glass-backdrop` bucket too (re-engages the @container +
     * self-engage machinery). Default true. When false, only the numeric
     * `--glass-backdrop-luma` is written (a continuous-strength consumer).
     */
    writeBucket?: boolean;
    /**
     * mark this as the SHARED per-ROUTE observer. It stamps
     * `GLASS_BACKDROP_SHARED_ATTR` on its target (the route/stage scope) so descendant
     * glass surfaces (docks) DETECT the coverage and STAND DOWN — inheriting the route's
     * `--glass-backdrop-luma`, `--glass-backdrop` via the cascade
     * rather than each mounting its own readback loop (12 per-dock observers over ONE
     * aurora → ONE per-route readback). Default false: a per-SURFACE observer, which
     * stands down when a shared ancestor covers it and self-samples as the honest floor
     * when standalone. N docks over the SAME aurora read ONE per-route signal.
     */
    shared?: boolean;
}
export interface UseGlassBackdropLuminanceControls {
    /** The last sampled backdrop relative luminance (0..1), or null before the first sample. */
    readonly luma: Readonly<Ref<number | null>>;
    /** The last derived bucket, or null before the first sample. */
    readonly bucket: Readonly<Ref<GlassBackdropBucket | null>>;
    /**
     * The observer's explicit sample provenance. A live request is never represented
     * as a static sample: a missing or unreadable canvas reports `unavailable`.
     */
    readonly sample: Readonly<Ref<GlassBackdropSample>>;
    /** Force one sample now (bypasses the throttle — used on mount + resize-settle). */
    sampleNow: () => void;
    /** Cancel a pending sample + detach every observer/listener. */
    dispose: () => void;
}
export type GlassBackdropSample = {
    state: "pending";
    mode: "live" | "static";
    source: "canvas" | "elements";
} | {
    state: "sampled";
    mode: "live" | "static";
    source: "canvas" | "elements";
    luma: number;
    sampledAt: number;
    targetRect: GlassBackdropTargetRect;
} | {
    state: "unavailable";
    mode: "live" | "static";
    source: "canvas" | "elements";
    reason: "source-unavailable" | "sample-unavailable";
    sampledAt: number;
    targetRect: GlassBackdropTargetRect;
};
export interface GlassBackdropTargetRect {
    x: number;
    y: number;
    width: number;
    height: number;
}
/**
 * Shared-coverage marker. A route observer stamps this on its target; descendant
 * surface observers stand down and inherit its custom properties. A DOM marker is
 * required because provide/inject does not follow the rendered slot ancestry that
 * the custom properties use.
 */
export declare const GLASS_BACKDROP_SHARED_ATTR = "data-glass-backdrop-shared";
/**
 * The sampled-luminance observer. Wire it on a glass surface (the dock root, a
 * content-glass panel) to write a dynamic backdrop-luminance signal that refines the
 * declarative bucket. Default on for Dock; a dark-substrate consumer
 * opts out by setting `--glass-level: 0` on the surface (the declarative floor
 * stays the guarantee — the observer only refines).
 *
 * @param target the glass surface element ref to sample under + write the tokens on
 * @param options sampling source, throttle, threshold (see the interface)
 */
export declare function useGlassBackdropLuminance(target: Ref<HTMLElement | null>, options?: UseGlassBackdropLuminanceOptions): UseGlassBackdropLuminanceControls;
