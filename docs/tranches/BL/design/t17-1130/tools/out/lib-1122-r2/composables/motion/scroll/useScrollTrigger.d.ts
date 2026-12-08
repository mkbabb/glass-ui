import { type MaybeRefOrGetter, type Ref } from "vue";
/**
 * A declared trigger-point on the scroll source: a pixel offset, a 0..1 progress
 * fraction (resolved against the source's scrollable extent), or a named element
 * whose top crosses the source.
 */
export interface TriggerPoint {
    /**
     * A pixel offset on the scroll source, OR a 0..1 progress fraction (resolved
     * against the source's scrollable extent), OR a named element whose top crosses
     * the source.
     */
    at: number | {
        fraction: number;
    } | {
        element: MaybeRefOrGetter<HTMLElement | null>;
    };
    /** Fire on which crossing direction. Default "both". */
    direction?: "down" | "up" | "both";
    /** Stable id for the event payload + de-dup. */
    id?: string;
}
export interface UseScrollTriggerOptions {
    triggers?: TriggerPoint[];
    /**
     * The flip-delta debounce (px) before a DIRECTION flip commits — the anti-thrash,
     * mirroring the dock's HOVER_INTENT_MS=60ms hysteresis. Default 8 (the RN
     * reference).
     */
    flipDeltaPx?: number;
    /** Resolve the continuous `progress` ref against the source (0..1). Default true. */
    trackProgress?: boolean;
    /** Honor `prefers-reduced-motion: reduce` (snap `progress` to discrete endpoints). Default true. */
    respectReducedMotion?: boolean;
    /** Crossed a trigger in the committed direction (fires ONCE per crossing). */
    onCross?: (id: string, dir: "down" | "up", scrollPos: number) => void;
    /** Crossed a trigger scrolling INTO its region (past it, in `down`). */
    onEnter?: (id: string) => void;
    /** Crossed OUT of a trigger's region (back before it, in `up`). */
    onLeave?: (id: string) => void;
}
export interface UseScrollTriggerReturn {
    /** Continuous 0..1 scroll progress off the SAME rAF read (native-timeline-gated). */
    progress: Ref<number>;
    /** Current scroll direction (committed past flipDeltaPx). */
    direction: Ref<"down" | "up" | null>;
    /** Current scroll velocity (px/s, framerate-independent — Δpos / Δt). */
    velocity: Ref<number>;
    /** Force a re-read + re-evaluate every trigger (post-resize/layout). */
    recalculate: () => void;
}
/**
 * The ONE scroll reader. Composes `createScrollReader` (the shared rAF-coalesced
 * core); resolves triggers to px; emits direction/velocity/crossing; native-timeline-
 * gated continuous ramp.
 *
 * @example
 * ```ts
 * const { progress, direction, velocity } = useScrollTrigger(() => window, {
 *   triggers: [{ at: 120, id: "shrink", direction: "down" }],
 *   onCross(id, dir, pos) {  // fires once when crossing 120px scrolling down
 *     if (id === "shrink" && dir === "down") collapseChrome()
 *   },
 * })
 * ```
 */
export declare function useScrollTrigger(scrollSource: MaybeRefOrGetter<HTMLElement | Window | null>, opts?: UseScrollTriggerOptions): UseScrollTriggerReturn;
