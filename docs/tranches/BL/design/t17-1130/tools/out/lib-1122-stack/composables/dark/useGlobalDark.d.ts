import { type Ref, type WritableComputedRef } from "vue";
/** Stable color-scheme seed accepted by the shared dark-mode controller. */
export type GlobalColorSchema = "auto" | "light" | "dark";
/**
 * A post-flip settle callback. Receives the dark-mode flag's NEW value. Runs in
 * the single coalesced post-flip task (see `onFlipSettled`).
 */
export type DarkFlipSettledCallback = (isDark: boolean) => void;
/**
 * The `useGlobalDark` return shape. The
 * single shared dark-mode instance: the reactive `isDark` flag, a `toggleDark`
 * that optionally suppresses transitions, the transition-suppression switch, and
 * the post-flip settle hook.
 */
export interface UseGlobalDarkReturn {
    /** Reactive dark-mode flag (writable; reads the resolved scheme). */
    isDark: WritableComputedRef<boolean>;
    /** Toggle dark mode (suppresses transitions when configured). */
    toggleDark: () => void;
    /** Whether transitions are suppressed during a toggle. */
    disableTransitions: Ref<boolean>;
    /** Configure transition suppression during the dark-mode toggle. */
    setDisableTransitions: (value: boolean) => void;
    /**
     *  A-1 — the post-flip SETTLE hook. Register a callback
     * that runs in ONE coalesced task AFTER each dark↔light flip's instant chrome
     * paint, so consumers BATCH N expensive re-theme operations (e.g. a consumer's
     * palette memo + N-chart `merge-setOption` palette tween + aurora
     * re-derivation) into a single beat instead of N watchers firing in N
     * sequential storms on the critical frame. The class toggle is synchronous
     * (chrome flips instantly); the batch drains one frame later via a single
     * `requestAnimationFrame` (an SSR/no-rAF env falls back to a macrotask).
     * EVERY registered callback shares that ONE task — no per-subscriber
     * scheduling. No View Transition is involved anywhere in this path (PRM-safe
     * by construction — a flip is a CSS-class swap, not a DOM mutation to
     * snapshot). Returns an unsubscribe function. Idempotent re-registration of
     * the same callback is a no-op.
     */
    onFlipSettled: (callback: DarkFlipSettledCallback) => () => void;
}
export interface UseGlobalDarkOptions {
    /**
     * The first-paint color scheme seed, threaded to `useDark({ initialValue })`.
     * ONE-SHOT: only the FIRST `useGlobalDark()` call constructs the singleton, so
     * only its `initialValue` is honored. A later call passing a CONFLICTING value
     * THROWS (the misconfiguration is loud, not silently ignored); a matching
     * re-seed is a no-op. Defaults to vueuse's `"auto"` (prefers-color-scheme).
     * Pair with `darkModeSyncScript()` so the parse-time `<head>` script and this
     * runtime seed agree.
     *
     * With an `initialValue` set, a toggle stores the concrete mode it lands on
     * (`"dark"` or `"light"`), never `"auto"`, so a choice made on one system
     * scheme still holds after the system scheme changes. A stored `"auto"` (the
     * reader's own choice, or a store written by another page) still resolves to
     * the system scheme.
     */
    initialValue?: GlobalColorSchema;
    /**
     * The localStorage key the mode is read from and written to, threaded to
     * `useColorMode({ storageKey })`. Defaults to `vueuse-color-scheme`
     * (`DARK_MODE_STORAGE_KEY`). ONE-SHOT like `initialValue`: a later call
     * passing a CONFLICTING key THROWS. Pass the same key to
     * `darkModeSyncScript({ storageKey })` so the `<head>` script reads what this
     * composable writes.
     */
    storageKey?: string;
}
/**
 * The single shared dark-mode instance. The first call may pass an
 * `initialValue` seed and a `storageKey` (each one-shot — see
 * `UseGlobalDarkOptions`); subsequent calls receive the already-constructed
 * singleton, and a conflicting seed throws.
 */
export declare function useGlobalDark(options?: UseGlobalDarkOptions): UseGlobalDarkReturn;
