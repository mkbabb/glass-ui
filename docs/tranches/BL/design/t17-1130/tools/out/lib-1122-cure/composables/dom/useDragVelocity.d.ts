import { type Ref } from "vue";
export interface UseDragVelocityParams {
    /**
     * The host element resolver — a getter (NOT a ref Slider populates in a sibling
     * `onMounted`) so it sidesteps the onMounted-ordering trap the slider's
     * `useDockHold` already documents. The `--atom-drag-v` var is written on THIS
     * element; descendants inherit it (the fill + the cast read it).
     */
    host: () => HTMLElement | null;
    /**
     * A SECOND element that receives the same two writes. A teleported organ (the
     * slider's loupe) is out of the host's inheritance chain, so it cannot read the
     * vars off an ancestor — and minting a second velocity pole for it would break the
     * one-owner law. One writer, two hosts.
     */
    mirror?: () => HTMLElement | null;
    /**
     * The pointer axis the velocity is measured on. Default `"x"` (the horizontal
     * slider). A getter re-reads on an orientation flip.
     */
    axis?: "x" | "y" | (() => "x" | "y");
    /**
     * The saturating-smear gain (the `tanh` steepness over px/frame). Higher = the
     * smear reaches its ceiling at a slower drag. Default `0.06`.
     */
    gain?: number;
    /**
     * The smear CEILING (the clamp the saturated value floors under). Default `0.7`
     * (challenge #3 R3 — mass wins, the pull never rubber-bands past this).
     */
    clamp?: number;
    /** Honor `prefers-reduced-motion: reduce` (no rAF, value pinned 0). Default true. */
    respectReducedMotion?: boolean;
}
export interface UseDragVelocityReturn {
    /** True while a drag gesture is live (between `pointerdown` and `pointerup`). */
    dragging: Readonly<Ref<boolean>>;
    /** Detach all listeners + tear down any live rAF. Idempotent. */
    detach: () => void;
}
/**
 * The drag-window-gated velocity bridge — writes `--atom-drag-v` (0..1, bounded by a
 * saturating `tanh`) on the host while a pointer drag is live, and tears the rAF DOWN
 * on release (the no-idle-cost contract). The slider's loupe reads `--flex-vel`; any
 * pull-to-smear atom reads `--atom-drag-v`.
 *
 * @example
 * ```ts
 * const { dragging, detach } = useDragVelocity({ host: getRootEl })
 * // CSS: .my-handle { scale: calc(1 + 0.08 * var(--atom-drag-v)) 1 }
 * ```
 */
export declare function useDragVelocity(params: UseDragVelocityParams): UseDragVelocityReturn;
