import { type Ref } from "vue";
/** A single trail sample — a decaying-radius metaball source the shader smin-merges. */
export interface TrailSample {
    x: number;
    y: number;
    radius: number;
}
/**
 * The blob pointer/interaction machine tracks the pointer over a host
 * element (normalised to [-1, 1] about the element centre) and resolves it with a
 * FRAME-RATE-INDEPENDENT critically-damped spring fed the renderer's per-frame
 * `dtMs`, rather than a frame-rate-dependent fixed-α lerp. The spring is
 * `@mkbabb/keyframes.js` `SpringProgress` driven through
 * its `tickDt(dtMs)` seam by the SUBSTRATE's single rAF — it does NOT call
 * `SpringProgress.play()` (that would start a parallel rAF, the
 * single-substrate-loop contract forbids).
 *
 * Exposes the smoothed `pointer` position AND its `velocity` (the spring's own
 * per-frame velocity, units/s in normalized space), plus a decaying-radius `trail`
 * buffer (the elastic pseudopod reaching toward the cursor and snapping back).
 *
 * Under `prefers-reduced-motion` the substrate freezes the rAF, so `tick` is not
 * called and every axis holds its rest value — there is NO parallel matchMedia
 * here (the substrate owns PRM). The deterministic rest pose: the spring at the
 * pointer target (or centre when inactive), zero velocity, the trail collapsed
 * onto the body.
 *
 * The SDF-shaped hit test. The
 * listener box is a SQUARE, but the blob silhouette is the body DISC (the satellites
 * orbit OUTSIDE the box). `options.hitRadius()` returns the silhouette radius in the
 * normalized [-1, 1] space; `hitTest(clientX, clientY)` is the authoritative predicate
 * the engage + click gates read, and `onPointerMove` engages the attract ONLY inside
 * it — so hovering the empty box margin never lunges the blob, and the caller lets a
 * corner click FALL THROUGH to a sibling card (the `.goo-blob-hit` clip-path is the
 * compositor-level twin). With `hitRadius` unset, the whole box engages; a shaped
 * consumer passes a tighter silhouette radius.
 */
export declare function useBlobPointer(el: Ref<HTMLElement | null>, options?: {
    hitRadius?: () => number;
}): {
    pointer: Readonly<Ref<{
        readonly x: number;
        readonly y: number;
    }, {
        readonly x: number;
        readonly y: number;
    }>>;
    velocity: Readonly<Ref<{
        readonly x: number;
        readonly y: number;
    }, {
        readonly x: number;
        readonly y: number;
    }>>;
    active: Readonly<Ref<boolean, boolean>>;
    /**
     * the RAW pointer target (pre-spring, [-1,1] body space). The
     * shared `usePointerVelocityField` reads THIS (not the smoothed `pointer`) so the
     * field is the ONE smoothing stage — the double-smooth (feeding the spring output
     * into the field, which smooths it AGAIN) is dead. The blob's own body spring reads
     * `rawX`/`rawY` too (parallel, not serial), so no lag compounds.
     */
    rawPointer: () => {
        x: number;
        y: number;
    };
    /** The live click-impulse pulse value (folds into uPulseAmp). */
    pulse: Readonly<Ref<number, number>>;
    /** Milliseconds since the last pointer activity, used by mood idle drift. */
    idleMs: () => number;
    tick: (dtMs?: number) => void;
    trailSources: (baseRadius: number) => {
        sources: TrailSample[];
        count: number;
    };
    click: (amp: number) => void;
    consumeClick: () => boolean;
    rest: () => void;
    /** Quiescence predicate read by the renderer's demand gate. */
    isAtRest: () => boolean;
    /** the SDF-shaped hit-test (is a client point inside the blob silhouette?). */
    hitTest: (clientX: number, clientY: number) => boolean;
};
export type BlobPointer = ReturnType<typeof useBlobPointer>;
