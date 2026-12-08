import type { ComputedRef, Ref } from "vue";
/** Fallback pip diameter (px) when the rail has not laid out yet. */
export declare const DEFAULT_DOT_PX = 12;
/** Fallback cell pitch (px) — the 24 px hit cell plus the 4 px rail gap. */
export declare const DEFAULT_PITCH_PX = 28;
/** Fallback squish cap when `--pager-worm-max-stretch` cannot be read. */
export declare const DEFAULT_MAX_STRETCH = 1.2;
/**
 * The elongation ceiling for a hop of `span` px over a rail of `pitch` px:
 * `clamp(pitch, |span|·0.55, 3·pitch)`.
 *
 * A neighbour hop bridges exactly one pitch; an eleven-cell hop stretches to three
 * and READS as eleven. The predecessor's fixed 36 px clamp saturated on every hop
 * of three or more, so a three-cell hop and an eleven-cell hop painted the same
 * rigid lozenge — the elongation stopped carrying information at the exact point
 * it started mattering.
 */
export declare function elongationCeil(span: number, pitch: number): number;
export interface UsePagerWormRefs {
    /** The rail root — the token reads + the resize re-seat anchor to this box. */
    rootEl: Ref<HTMLElement | null>;
    /** The worm layer — the masses' positioning context (the coordinate origin). */
    wormLayerEl: Ref<HTMLElement | null>;
    /** The two round pip-bodies + the bridging neck (the three worm masses). */
    bodyAEl: Ref<HTMLElement | null>;
    bodyBEl: Ref<HTMLElement | null>;
    neckEl: Ref<HTMLElement | null>;
    /** The bed pip map (keyed by member index) — the grid the memo measures. */
    bedDotEls: Map<number, HTMLElement>;
    /** The currently-shown (windowed) member indices. */
    shown: ComputedRef<number[]>;
    /** Whether the rail axis is vertical. */
    vertical: ComputedRef<boolean>;
    /** The active 0-based index. */
    active: Ref<number>;
}
/**
 * Wire the pager's two-edge worm: the rail geometry memo, the elongation band, the
 * barbell projection and the driver's watchers. All motion is compositor-only, and
 * the per-frame path reads no style.
 */
export declare function usePagerWorm(refs: UsePagerWormRefs): void;
