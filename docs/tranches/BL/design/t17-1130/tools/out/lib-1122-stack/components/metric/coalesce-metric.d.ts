import type { MetricPolarity, MetricValue } from "./types.js";
interface CoalescedMetric {
    display: string;
    empty: boolean;
    loading: boolean;
}
export interface CoalesceMetricOptions {
    placeholder?: string;
    loading?: boolean;
    /** `12400` → `12.4K`. `Intl.NumberFormat` compact notation, never a hand ladder. */
    compact?: boolean;
    locale?: string;
    /** A positive number takes a leading `+`—the delta, whose number and sign carry
        its polarity (O-32 §2.1). A negative already carries its sign; zero takes none. */
    signed?: boolean;
}
/**
 * The family's ONE data-shaping seam. Every readout in the family — the atom's
 * value, its unit-bearing reading, its delta — passes through this and nothing
 * else, which is why "what counts as empty" has exactly one answer. [2026-09-22 ·
 * O-32 §2.1: the delta's `+` is part of its reading, so `signed` is shaped here on
 * both the compact and the plain path—never a prefix at the call site.]
 *
 * Finite numbers (including `0` and `-0`) and nonblank strings are readings.
 * Blank strings, non-finite numbers, `null` and `undefined` take the placeholder.
 * `loading` outranks both and masks the value with a stable ellipsis.
 *
 * COMPACT FORMATTING LIVES HERE, not in a standalone atom (A-21). A dashboard
 * that renders 12400 as "12400" wastes the column it was given, and every consumer
 * that fixes that at the call site invents a different rounding. `Intl` already
 * knows every locale's compact form; this hands it the number and returns the
 * string. It applies to NUMBERS only — a string reading is already the author's
 * chosen shape and is passed through untouched.
 */
export declare function coalesceMetric(value: MetricValue, placeholderOrOptions?: string | CoalesceMetricOptions, loading?: boolean): CoalescedMetric;
/**
 * The polarity a numeric delta carries on its own. A string delta has none — the
 * author states it — and a zero delta is `flat`, not `up`.
 */
export declare function metricPolarity(delta: MetricValue): MetricPolarity | undefined;
export {};
