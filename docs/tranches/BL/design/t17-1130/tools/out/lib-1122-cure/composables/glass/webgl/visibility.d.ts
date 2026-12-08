import type { CanvasSuspendReason } from "./createCanvasLifecycle.js";
/**
 * The scheduler seam the observers drive. Each observer writes a DISTINCT suspend
 * reason (`tab-hidden`, `off-screen`, `off-screen-io`) — the one-writer-per-reason
 * invariant — and reads the scheduler's live `armed`/`hooks`/`disposed`/`reducedMotion`
 * state through the getters (never a shared closure var, so the two files stay decoupled).
 */
export interface CanvasVisibilityDeps {
    canvas: HTMLCanvasElement;
    suspend: (reason: CanvasSuspendReason) => void;
    resume: (reason: CanvasSuspendReason) => void;
    /** Size the backing; `observed` is a ResizeObserver's layout box, read with no layout. */
    resize: (observed?: {
        w: number;
        h: number;
    }) => void;
    wake: () => void;
    isArmed: () => boolean;
    hasHooks: () => boolean;
    isDisposed: () => boolean;
    isReducedMotion: () => boolean;
    composeIntersectionPark: boolean;
    intersectionRootMargin?: string;
    revealBloom: boolean;
}
export interface CanvasVisibility {
    /**
     * Size the backing store and start the leaf RO
     * SYNCHRONOUSLY, decoupled from the (async) context acquire. Idempotent: a no-op
     * once it has run. The WebGPU backend calls this BEFORE its async device request so
     * the canvas is sharp from frame 0 while the device resolves.
     */
    presize(): void;
    /** Bind the content-visibility + intersection park observers (called at arm). */
    bindPark(): void;
    /** Arm the one-shot first-visible entrance bloom (called at arm, after armed=true). */
    armRevealBloom(): void;
    /** Detach every observer/listener owned here. */
    dispose(): void;
}
/**
 * The canvas visibility observers. Constructing this binds the tab-visibility owner +
 * seeds the initial `document.hidden` suspend (the pre-arm seed).
 */
export declare function createCanvasVisibility(deps: CanvasVisibilityDeps): CanvasVisibility;
