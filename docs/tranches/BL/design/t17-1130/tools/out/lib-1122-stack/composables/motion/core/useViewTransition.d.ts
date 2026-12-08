/** Options for `startViewTransition`. `types` (Chrome 140+, absent on Firefox
 *  144) tag the active transition so `:active-view-transition-type(<t>)` CSS can
 *  author DIRECTION-specific curves. Feature-detected — when the engine lacks the
 *  object-with-`types` overload the call degrades to the plain-callback form
 * one symmetric curve, which is functionally identical because the swap still runs. */
export interface ViewTransitionOptions {
    types?: string[];
}
export interface ViewTransitionResult {
    /**
     * Resolves when the transition's `finished` promise settles (or
     * immediately in the fallback path). Use to route focus per the a11y
     * MANDATORY: `await startViewTransition(mutate).finished; el.focus()`.
     * Never rejects — a skipped/aborted transition settles cleanly.
     */
    finished: Promise<void>;
    /** True when the native API ran; false when the instant fallback ran. */
    transitioned: boolean;
}
/**
 * True when `document.startViewTransition` is available — the feature-detected
 * predicate consumers gate optional VT-only styling on.
 */
export declare function supportsViewTransitions(): boolean;
/**
 * Wrap a DOM mutation in `document.startViewTransition` with an instant
 * fallback. The mutation may be synchronous or asynchronous.
 *
 * @param mutate the DOM/state change to animate between.
 * @param options optional `{ types }` — directional transition types tagged on
 *   the active transition for `:active-view-transition-type(<t>)` CSS curves
 *   (Chrome 140+; feature-detected, degrades to one symmetric curve elsewhere).
 * @returns `{ finished, transitioned }` — await `finished` to route focus.
 *
 * @example
 *   const { finished } = startViewTransition(() => { rows.value = reranked });
 *   await finished;            // animation done
 *   firstRow.value?.focus();   // consumer routes focus (the a11y MANDATORY)
 *
 * @example
 *   // directional intent — snappier exit on collapse, softer entry on expand
 *   startViewTransition(() => mutate(), { types: ["dock-expand"] });
 */
export declare function startViewTransition(mutate: () => void | Promise<void>, options?: ViewTransitionOptions): ViewTransitionResult;
