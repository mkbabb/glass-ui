import { type Ref } from "vue";
export interface RAFLoopTiming {
    /** Current frame timestamp from requestAnimationFrame. */
    now: number;
    /** Milliseconds since the previous delivered frame. First frame is 0. */
    delta: number;
    /** Accumulated running time, excluding paused time. */
    elapsed: number;
    /** Delivered frame count since the last start(), zero-based. */
    frame: number;
}
export type RAFLoopCallback = (timing: RAFLoopTiming) => void;
export interface UseRAFLoopOptions {
    /** Start the loop immediately. Default true. */
    immediate?: boolean;
    /** Stop scheduling frames while document.hidden is true. Default true. */
    pauseWhenHidden?: boolean;
    /** Honor prefers-reduced-motion by pausing the loop. Default true. */
    respectReducedMotion?: boolean;
}
export interface RAFLoopControls {
    /** True while a frame is scheduled or being delivered. */
    readonly isActive: Readonly<Ref<boolean>>;
    /** True when the loop was requested but is paused by controls or environment. */
    readonly isPaused: Readonly<Ref<boolean>>;
    /** Current prefers-reduced-motion state when monitored. */
    readonly isReducedMotion: Readonly<Ref<boolean>>;
    /** Request frame delivery, resetting elapsed/frame counters. */
    start: () => void;
    /** Stop frame delivery and clear elapsed/frame counters. */
    stop: () => void;
    /** Temporarily pause frame delivery without clearing counters. */
    pause: () => void;
    /** Resume a paused loop if start() has been requested. */
    resume: () => void;
    /** Stop the loop and detach document/media listeners. */
    dispose: () => void;
    /**
     * Yield to the main thread between chunks of heavy per-frame work (the INP
     * lever). Native `scheduler.yield()` when available, else a MessageChannel/
     * setTimeout fallback. `await` it inside the frame callback when a single
     * frame's work would otherwise block input/paint. See {@link yieldToMain}.
     */
    yieldToMain: () => Promise<void>;
}
/**
 * Scope-aware requestAnimationFrame loop with manual controls plus document
 * visibility and reduced-motion gates.
 */
export declare function useRAFLoop(callback: RAFLoopCallback, options?: UseRAFLoopOptions): RAFLoopControls;
