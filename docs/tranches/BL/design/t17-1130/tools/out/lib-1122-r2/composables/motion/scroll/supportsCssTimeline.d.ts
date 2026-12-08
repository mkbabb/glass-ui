/** Genuine support for a `scroll()` timeline (the `.scroll-progress` recipe). */
export declare function supportsScrollTimeline(): boolean;
/**
 * Genuine support for a `view()` timeline + `animation-range` (the
 * `[data-scroll-reveal]` recipe). The `view()` value carries the range probe
 * implicitly — an engine new enough for `view()` carries `animation-range`.
 */
export declare function supportsViewTimeline(): boolean;
