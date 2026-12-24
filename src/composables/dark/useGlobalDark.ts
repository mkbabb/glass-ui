// @mkbabb/glass-ui/composables/dark — vueuse-bearing dark-mode composable
//
// `useGlobalDark` wraps `createGlobalState` + `useDark` + `useToggle` from
// `@vueuse/core`. Pulled out as its own subpath so consumers that want to
// apply a vueuse manualChunk can do so without the root barrel forcing
// vueuse into the eager critical path.
//
// `initialValue` and `storageKey` seeds: `createGlobalState` memoizes the
// factory closure, so the SINGLE shared instance is built exactly once on first
// call. A per-call seed therefore CANNOT re-seed after construction: each seed is
// a ONE-SHOT honored only by the first `useGlobalDark()` invocation that passes
// it. We capture the first-call options in module-level slots the factory reads
// on construction, and THROW if a later call passes a CONFLICTING value (the
// misconfiguration is loud, not silently swallowed). This pairs with
// `darkModeSyncScript()` — the parse-time `<head>` script that sets the theme
// before first paint — so the seed, the key and the FOUC eliminator agree.
import { createGlobalState, useColorMode, useToggle } from "@vueuse/core";
import { computed, ref, watch, type Ref, type WritableComputedRef } from "vue";
import { useHydrating } from "../dom/useHydrating";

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

// The first-call seeds the memoized factory reads at construction time.
let seededInitialValue: GlobalColorSchema | undefined;
let seededStorageKey: string | undefined;

/** Single shared dark mode instance — avoids multiple useDark() watchers racing on classList. */
/* THE SCHEME FLIP IS MARKED for the frame it paints in: `data-glass-scheme-flip` on
   `<html>`, set with the class change and removed two frames later. One frame would not
   do: the class changes in Vue's post flush, and the next frame's animation callbacks
   run before that frame's style, so a single frame removed the mark before the flip was
   styled. The dock reads the mark so a seat's ink changes on the plate's clock
   (dock/styles/index.css). Every apply is marked, the system scheme following `auto`
   included. */
let schemeFlipFrame = 0;
function markSchemeFlip(): void {
    if (typeof document === "undefined" || typeof requestAnimationFrame !== "function") return;
    const root = document.documentElement;
    root.setAttribute("data-glass-scheme-flip", "");
    cancelAnimationFrame(schemeFlipFrame);
    schemeFlipFrame = requestAnimationFrame(() => {
        schemeFlipFrame = requestAnimationFrame(() => {
            root.removeAttribute("data-glass-scheme-flip");
        });
    });
}

const createGlobalDark = createGlobalState(() => {
    // The color mode `useDark` builds on, with `useDark`'s own modes: `.dark` on
    // `<html>` for dark, no class for light.
    const mode = useColorMode({
        initialValue: seededInitialValue,
        storageKey: seededStorageKey,
        disableTransition: false,
        modes: { dark: "dark", light: "" },
        onChanged: (next, apply) => {
            markSchemeFlip();
            apply(next);
        },
    });
    // Reads the resolved scheme (a stored `"auto"` follows the system). A write
    // stores the concrete mode when the consumer seeded an `initialValue`; without
    // one, a write that lands on the system scheme stores `"auto"`, as `useDark`
    // does.
    const concreteWrites = seededInitialValue !== undefined;
    const isDark = computed<boolean>({
        get: () => mode.state.value === "dark",
        set: (dark) => {
            const next = dark ? "dark" : "light";
            mode.value = !concreteWrites && mode.system.value === next ? "auto" : next;
        },
    });
    const _toggle = useToggle(isDark);
    const disableTransitions = ref(false);

    /**
     * Toggle dark mode. When `disableTransitions` is enabled (via
     * `setDisableTransitions`), CSS transitions are suppressed for the
     * duration of the toggle to avoid visual jank.
     */
    function toggleDark() {
        if (disableTransitions.value) {
            document.documentElement.classList.add("no-transition");
            //  B-2 — NO forced reflow.
            // The E9b.1 profile caught the removed `void offsetHeight` read at
            // ~40ms/flip on a dense page (a synchronous whole-document
            // style+layout flush). None is needed: the `.no-transition` class and
            // the scheme toggle land in the SAME style recalc, so the after-change
            // computed style already carries `transition: none` and no transition
            // can start (CSS Transitions §starting — transitions fire off the
            // after-change style's transition-property, not the before-change).
        }

        _toggle();

        if (disableTransitions.value) {
            requestAnimationFrame(() => {
                document.documentElement.classList.remove("no-transition");
            });
        }
    }

    /** Configure whether transitions are suppressed during dark mode toggle. */
    function setDisableTransitions(value: boolean) {
        disableTransitions.value = value;
    }

    // ──  A-1 — the post-flip settle batch ────────────────
    // One shared subscriber set, drained in ONE coalesced task per flip. The
    // class toggle is already synchronous (the chrome flips instantly); this
    // schedules the consumers' expensive re-theme work AFTER that paint, batched.
    const flipSettledCallbacks = new Set<DarkFlipSettledCallback>();
    let settleScheduled = false;
    let pendingSettleValue = false;

    /** Drain all settle subscribers ONCE, in a single post-flip task. */
    function scheduleFlipSettle(nextDark: boolean) {
        if (flipSettledCallbacks.size === 0) return;
        // Coalesce a burst of flips (e.g. double-toggle) into the LAST one's
        // single drain — the latest value is the one the charts must settle to.
        pendingSettleValue = nextDark;
        if (settleScheduled) return;
        settleScheduled = true;

        const drain = () => {
            settleScheduled = false;
            const value = pendingSettleValue;
            // Snapshot so a callback that (un)subscribes mid-drain can't mutate
            // the live iteration.
            for (const cb of [...flipSettledCallbacks]) {
                cb(value);
            }
        };

        // `requestAnimationFrame` runs AFTER the synchronous class flip's style
        // recalc/paint — the "instant chrome flip, then the batched re-theme"
        // ordering. No rAF (SSR, headless) → a macrotask. No View Transition.
        if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(drain);
        } else {
            setTimeout(drain, 0);
        }
    }

    /** Register a post-flip settle callback. Returns an unsubscribe fn. */
    function onFlipSettled(callback: DarkFlipSettledCallback): () => void {
        flipSettledCallbacks.add(callback);
        return () => {
            flipSettledCallbacks.delete(callback);
        };
    }

    // Safari: force style recalculation after.dark class toggle.
    // WebKit doesn't always invalidate CSS custom properties when an ancestor
    // class changes. Mirroring color-scheme as an inline style on <html> forces
    // a full cascade recalculation. A server has no page to write it on.
    watch(
        isDark,
        (dark) => {
            if (typeof document === "undefined") return;
            document.documentElement.style.colorScheme = dark ? "dark" : "light";
        },
        { immediate: true },
    );

    //  A-1 — the FLIP watch (non-immediate: the initial seed
    // is not a flip). On a genuine dark↔light change, schedule the ONE coalesced
    // post-flip settle task. Separate from the Safari color-scheme watch so the
    // settle fires ONLY on a real flip, never on construction.
    watch(isDark, (dark) => {
        scheduleFlipSettle(dark);
    });

    return {
        isDark,
        toggleDark,
        disableTransitions,
        setDisableTransitions,
        onFlipSettled,
    };
});

/**
 * The single shared dark-mode instance. The first call may pass an
 * `initialValue` seed and a `storageKey` (each one-shot — see
 * `UseGlobalDarkOptions`); subsequent calls receive the already-constructed
 * singleton, and a conflicting seed throws.
 */
export function useGlobalDark(options?: UseGlobalDarkOptions): UseGlobalDarkReturn {
    if (options?.storageKey !== undefined) {
        if (seededStorageKey === undefined) {
            seededStorageKey = options.storageKey;
        } else if (seededStorageKey !== options.storageKey) {
            throw new Error(
                `[glass-ui] useGlobalDark({ storageKey: "${options.storageKey}" }) conflicts: ` +
                    `the singleton was already constructed with storageKey "${seededStorageKey}". ` +
                    `The key is ONE-SHOT — set it on the FIRST useGlobalDark() call only.`,
            );
        }
    }
    if (options?.initialValue !== undefined) {
        if (seededInitialValue === undefined) {
            seededInitialValue = options.initialValue;
        } else if (seededInitialValue !== options.initialValue) {
            // fail-explicit: a CONFLICTING second seed is a misconfiguration —
            // the createGlobalState singleton already locked the first one and
            // can never re-seed. Silently ignoring it would hide the mistake; a
            // MATCHING re-seed is a harmless no-op and falls through.
            throw new Error(
                `[glass-ui] useGlobalDark({ initialValue: "${options.initialValue}" }) conflicts: ` +
                    `the singleton was already constructed with initialValue "${seededInitialValue}". ` +
                    `The seed is ONE-SHOT — set it on the FIRST useGlobalDark() call only.`,
            );
        }
    }
    const shared = createGlobalDark();
    const hydrating = useHydrating();
    if (!hydrating.value) return shared;
    // What the server drew: the seed, or light where the system decides.
    const served = seededInitialValue === "dark";
    const isDark = computed<boolean>({
        get: () => (hydrating.value ? served : shared.isDark.value),
        set: (dark) => (shared.isDark.value = dark),
    });
    return { ...shared, isDark };
}
