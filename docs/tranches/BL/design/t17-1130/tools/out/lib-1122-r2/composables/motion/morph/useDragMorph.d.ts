import { type Ref } from "vue";
/** The morph axis — `"x"` tracks the inline (horizontal) travel, `"y"` the block. */
export type DragMorphAxis = "x" | "y";
/**
 * One snap target on the drag axis. `value` is the consumer's domain value (the
 * tab/layer id) committed via `onSnap`; `center` is the target's center coordinate
 * in the SAME px space the drag tracks (the element's offset-axis center).
 */
export interface DragMorphSnapTarget<V = string> {
    value: V;
    center: number;
}
export interface UseDragMorphParams<V = string> {
    /** The element that captures the pointer gesture. */
    handle: Ref<HTMLElement | null>;
    /** The surface that follows the gesture. Defaults to `handle`. */
    surface?: Ref<HTMLElement | null>;
    /** The morph axis (`"x"` horizontal · `"y"` vertical). May be a getter. */
    axis: DragMorphAxis | (() => DragMorphAxis);
    /**
     * The ordered snap targets, resolved off the consumer's geometry (the
     * center-anchored button/layer centers). May be a getter so a re-measure
     * (a resize, an option change) re-resolves them without reconstruction.
     */
    snapTargets: readonly DragMorphSnapTarget<V>[] | (() => readonly DragMorphSnapTarget<V>[]);
    /**
     * The live cap getter for the squish (≤1.08). Defaults to the shared 1.08
     * fence; a getter can re-read a cascade override.
     */
    maxStretch?: () => number;
    /**
     * Fired ONCE on settle at the nearest snap with the committed value. The
     * consumer writes its `v-model` here — the single source of truth.
     */
    onSnap: (value: V) => void;
    /** Honor `prefers-reduced-motion: reduce` (squish off, instant snap). Default true. */
    respectReducedMotion?: boolean;
}
export interface UseDragMorphReturn {
    /** True while a pointer gesture is in progress (down, not yet settled). */
    dragging: Readonly<Ref<boolean>>;
    /** The live drag position on the morph axis (px), for diagnostics/tests. */
    position: Readonly<Ref<number>>;
    /** The live squish scalar (≥1, capped at the live cap). 1 at rest / under PRM. */
    stretch: Readonly<Ref<number>>;
    /**
     * Re-resolve the snap centers + axis (kf reads `snap` at construction, so a
     * geometry change — a resize, an option change, an orientation flip — calls
     * this to rebuild the `Draggable` over the SAME reused spring). Idempotent;
     * a no-op while a gesture is in flight (the rebuild waits for settle).
     */
    refresh: () => void;
    /** Tear down — detach the `Draggable`, dispose the spring + watchers. */
    detach: () => void;
}
/**
 * The abstract pull/drag-to-morph-squish gesture. Composes kf `Draggable`
 * (pointer-capture follow + velocity + snap-aware fling) + `SpringProgress` (the
 * physics core) + `useLiquidFlex` (`"tanh"` velocity-squish) into ONE gesture with
 * a consumer-wired single-commit `onSnap`. See the module header for the REUSE +
 * compositor-only + PRM rationale.
 *
 * @example
 * ```ts
 * const { dragging, stretch, detach } = useDragMorph({
 *   handle: indicatorRef,
 *   axis: () => (isVertical.value ? "y" : "x"),
 *   snapTargets: () => buttonRefs.value.map((b, i) => ({
 *     value: options.value[i].value,
 *     center: b.offsetLeft + b.offsetWidth / 2,
 *   })),
 *   maxStretch: () => readCap(),
 *   onSnap: (v) => { model.value = v },
 * })
 * ```
 */
export declare function useDragMorph<V = string>(params: UseDragMorphParams<V>): UseDragMorphReturn;
