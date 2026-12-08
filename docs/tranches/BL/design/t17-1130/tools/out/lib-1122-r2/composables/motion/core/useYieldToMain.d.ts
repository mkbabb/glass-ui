/**
 * Yield control to the main thread, returning a promise that resolves after the
 * browser has had a chance to run pending input/render work. Native
 * `scheduler.yield()` when available; otherwise a `MessageChannel` macrotask
 * (with a `setTimeout(0)` floor). Await it between chunks of a long task to keep
 * input responsive (the INP lever).
 *
 * @example
 *   for (const chunk of chunks) {
 *     processChunk(chunk);
 *     await yieldToMain();   // let the browser breathe between chunks
 *   }
 */
export declare function yieldToMain(): Promise<void>;
export interface UseYieldToMainReturn {
    /** True when the native `scheduler.yield()` is available (vs the fallback). */
    readonly hasNativeYield: boolean;
    /** Yield to the main thread. Native `scheduler.yield()` or the fallback. */
    yield: () => Promise<void>;
}
/**
 * Composable wrapper over {@link yieldToMain} that exposes the native-yield
 * feature flag alongside the bound `yield` function. Consumers loop their work
 * units and `await ctx.yield()` between chunks to keep input responsive.
 *
 * Pure-native (no `vue` import) — call it from setup or anywhere; it owns no
 * reactive state and no lifecycle, so it has no cleanup obligation.
 */
export declare function useYieldToMain(): UseYieldToMainReturn;
