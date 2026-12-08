import { type MaybeRefOrGetter, type Ref } from "vue";
export interface PausableRuntime {
    pause: () => void;
    resume: () => void;
}
export interface UseIntersectionPauseOptions {
    /** IntersectionObserver root. Default null (viewport). */
    root?: Element | Document | null;
    /** IntersectionObserver rootMargin. Default 0px. */
    rootMargin?: string;
    /** IntersectionObserver threshold. Default 0. */
    threshold?: number | number[];
    /** Pause while document.hidden is true. Default true. */
    pauseWhenHidden?: boolean;
}
export interface IntersectionPauseControls {
    /** Latest IntersectionObserver visible state. Defaults true until observed. */
    readonly isIntersecting: Readonly<Ref<boolean>>;
    /** Current document visibility state, SSR-safe default true. */
    readonly isDocumentVisible: Readonly<Ref<boolean>>;
    /** True when the runtime should be paused. */
    readonly isPaused: Readonly<Ref<boolean>>;
    /** Re-apply current intersection and visibility state to the runtime. */
    refresh: () => void;
    /** Disconnect observers and document listeners. */
    dispose: () => void;
}
/**
 * Pause a runtime while its target is outside the viewport or the document is
 * hidden. Safe to call in SSR/tests; unavailable observers leave runtime state
 * controlled by document visibility only.
 */
export declare function useIntersectionPause(target: MaybeRefOrGetter<Element | null | undefined>, runtime: PausableRuntime, options?: UseIntersectionPauseOptions): IntersectionPauseControls;
