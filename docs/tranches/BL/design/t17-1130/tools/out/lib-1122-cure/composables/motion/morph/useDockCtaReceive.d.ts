import { type ComponentPublicInstance, type Ref } from "vue";
import { type ElementMorphPreset } from "./useElementMorph.js";
/** The receive spring register — `dock` (coordinated travel, the crisp absorb default)
 *  or `panel` (the emphatic land-with-overshoot). A CTA flying into a dock control IS
 *  coordinated travel, so it rides the same row the members do. */
export type DockCtaReceivePreset = Extract<ElementMorphPreset, "dock" | "panel">;
export type DockCtaReceivePath = "fine" | "coarse" | "reduced-motion" | "no-target";
export type DockCtaReceivePhase = "idle" | "receiving" | "settled" | "handed-off" | "completed" | "reset";
export interface DockCtaReceiveBand {
    readonly latencyFactor: readonly [number, number];
    readonly travelPx: readonly [number, number];
    readonly scaleRatio: readonly [number, number];
}
/** Product bounds relative to the selected spring's measured analytic horizon. */
export declare const DOCK_CTA_RECEIVE_BANDS: {
    readonly fine: {
        readonly latencyFactor: readonly [0.9, 1.2];
        readonly travelPx: readonly [16, 520];
        readonly scaleRatio: readonly [0.2, 1.4];
    };
    readonly coarse: {
        readonly latencyFactor: readonly [0.9, 1.2];
        readonly travelPx: readonly [16, 360];
        readonly scaleRatio: readonly [0.2, 1.4];
    };
    readonly "reduced-motion": {
        readonly latencyFactor: readonly [0, 0.017];
        readonly travelPx: readonly [0, 0];
        readonly scaleRatio: readonly [1, 1];
    };
    readonly "no-target": {
        readonly latencyFactor: readonly [0, 0.017];
        readonly travelPx: readonly [0, 0];
        readonly scaleRatio: readonly [1, 1];
    };
};
export interface DockCtaReceiveObservables {
    readonly phase: DockCtaReceivePhase;
    readonly path: DockCtaReceivePath | null;
    readonly run: number;
    readonly interruptions: number;
    readonly resets: number;
    readonly startedAtMs: number | null;
    readonly settledAtMs: number | null;
    readonly handedOffAtMs: number | null;
    readonly completedAtMs: number | null;
    readonly latencyMs: number | null;
    readonly travelPx: number;
    readonly scaleRatio: number;
    readonly latencyBandMs: readonly [number, number] | null;
    readonly travelBandPx: readonly [number, number] | null;
    readonly scaleBand: readonly [number, number] | null;
    readonly withinBand: boolean | null;
    readonly supportsReverse: false;
}
export interface UseDockCtaReceiveOptions {
    /**
     * The dock control the CTA flies onto — a templateRef to the control ELEMENT or to a
     * component (e.g. `<DockControl>`), whose root element is resolved via `.$el`. When
     * null at receive time, the morph is a no-op snap (nowhere to fly) and `onReceived`
     * fires immediately.
     */
    dockControl: Ref<HTMLElement | ComponentPublicInstance | null>;
    /** The spring register (default `dock`). */
    preset?: DockCtaReceivePreset;
    /** The ending congest blur radius in px (the CTA dissolves into the glass). Default 4. */
    blur?: number;
    /** Honor `prefers-reduced-motion: reduce` (snap to gone, then hand off). Default true. */
    respectReducedMotion?: boolean;
    /**
     * Fired ONCE when the CTA has landed on the dock control (the hand-off seam) — the
     * consumer hides the CTA + activates the dock control here. Fires on the animation
     * settle AND on the PRM/no-target snap (the gesture always completes).
     */
    onReceived?: () => void;
}
export interface UseDockCtaReceiveReturn {
    /** Morph the CTA into the dock control (drives the FORWARD play). A no-op if the CTA
     *  element is not yet mounted (no `onReceived`). */
    receive: () => void;
    /** Clear the morph transform (restore the CTA to its own rect, opacity 1) — the
     *  abort/reset seam. Does NOT fire `onReceived`. */
    reset: () => void;
    /** ARM the landing seat — write `data-cta-pending` on the dock control (the seat
     *  reserves its resting footprint + shows a dim ghost). Idempotent. */
    setPending: () => void;
    /** CLEAR the seat — remove `data-cta-pending`, so the seat reveals its real content
     *  with the `transition: opacity` FLIP. Idempotent. */
    clearPending: () => void;
    /** The reactive seat state — the consumer binds `:class`/`v-if` off it. */
    pending: Readonly<Ref<boolean>>;
    /** Whether the shared morph owner is currently playing. */
    playing: Readonly<Ref<boolean>>;
    /** Live normalized arrival progress from the shared morph owner. */
    progress: Readonly<Ref<number>>;
    /** Start/settle/handoff/completion and policy-band readback for the current run. */
    observables: Readonly<Ref<DockCtaReceiveObservables>>;
}
/**
 * The external-CTA-into-dock-control morph. A small adapter over `useElementMorph`
 * declares the CTA→control endpoints and couples opacity + blur to its settle hand-off.
 * The seat writes (`setPending`/`clearPending`) stay wrapper-local (data-attr, not motion).
 *
 * @example
 * ```ts
 * const { receive, setPending, pending } = useDockCtaReceive(ctaRef, {
 *   dockControl: dockTargetRef, onReceived: () => (ctaConsumed.value = true),
 * })
 * setPending()          // arm the seat (dim ghost + footprint reserve)
 * function onCta() { receive() }  // morph the CTA in; the default hand-off clearPending()s
 * ```
 */
export declare function useDockCtaReceive(cta: Ref<HTMLElement | ComponentPublicInstance | null>, options: UseDockCtaReceiveOptions): UseDockCtaReceiveReturn;
