import { type ComputedRef } from "vue";
import { type UseAnimatedNumberOptions } from "./useAnimatedNumber.js";
export interface UseAnimatedNumberMapOptions extends UseAnimatedNumberOptions {
}
/**
 * Fan out N independent `useAnimatedNumber` instances into a `Record<K, ...>`.
 *
 * Each key gets one rAF-smoothed `ComputedRef<number | null>`. The smoothing
 * options apply identically across the set; consumers that need per-key
 * options should call `useAnimatedNumber` per key directly.
 *
 * The `null` propagation is preserved: when `source(key)` resolves to `null`,
 * the corresponding ref returns `null` rather than freezing on the last
 * smoothed sample. This matches the per-metric `raw → smoothed` contract.
 *
 * @example
 * const keys = ["ping", "jitter", "download", "upload"] as const;
 * const smoothed = useAnimatedNumberMap({
 *     keys,
 *     source: (k) => computed(() => store.resultFor(k).value ?? null),
 *     damping: DAMPING.domPill,
 *     snapThreshold: SNAP_THRESHOLD.dom,
 * });
 * // smoothed.ping.value, smoothed.jitter.value, ...
 */
export declare function useAnimatedNumberMap<K extends string>(options: {
    keys: readonly K[];
    source: (key: K) => ComputedRef<number | null>;
} & UseAnimatedNumberMapOptions): Record<K, ComputedRef<number | null>>;
