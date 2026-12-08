import { type Ref } from "vue";
export interface UseStaggerOptions {
    /** Count of staggered slots. Each slot maps to one boolean in `revealed`. */
    items: number;
    /**
     * Delay between consecutive reveals.
     *
     * Default: `cascadeStaggerMs(items)`, the 80ms `--motion-stagger-default`
     * tightened so the whole cascade starts inside one `panel` duration (a long
     * series spaces closer; three items keep 80ms). The CSS twin is the
     * `.viz-*` entrance register's `--viz-stagger`, so a JS-driven cascade and a
     * CSS-driven one on the same surface stay in lockstep.
     *
     * The two adjacent canon tiers are:
     *   - `--motion-stagger-tight: 40ms` — dense row cascades
     *   - `--motion-stagger-relaxed: 120ms` — wide series cascades
     */
    delayMs?: number;
    /** Delay before the first reveal fires. Default 0. */
    initialDelayMs?: number;
    /** Auto-start on creation. Default true. */
    immediate?: boolean;
    /**
     * When true, honour `prefers-reduced-motion: reduce` by flipping every
     * slot true synchronously instead of cascading the timeline. Mirrors
     * the canonical opt-in on `useAnimatedNumber` and the global
     * `transitions.css` / `utilities.css` reduced-motion brackets. SSR treats the
     * option as a no-op.
     * Default true.
     */
    respectReducedMotion?: boolean;
}
export interface UseStaggerControls {
    /** Per-slot reveal state. `revealed.value[i]` flips true at `initialDelayMs + i * delayMs`. */
    revealed: Ref<boolean[]>;
    /** Re-arm the cascade. Resets `revealed` to all-false then fires the timeline. */
    start: () => void;
    /** Reset to all-false. Cancels any pending reveals. */
    reset: () => void;
    /** True once every slot has flipped. */
    isComplete: Ref<boolean>;
}
/**
 * Drive a fixed-count staggered reveal off a single timer cascade.
 *
 * @example
 * const { revealed, start } = useStagger({ items: visible.value.length, delayMs: 80, initialDelayMs: 80, immediate: false });
 * watch(allComplete, (done, prev) => { if (done && !prev) start(); });
 */
export declare function useStagger(options: UseStaggerOptions): UseStaggerControls;
