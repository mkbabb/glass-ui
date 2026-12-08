/**
 * The freshly-measured backing geometry the leaf hands the consumer's `resize`. The
 * consumer no longer MEASURES (the leaf owns the gBCR + the bounded ancestor walk +
 * the DPR clamp + the NEVER-300×150 floor, ONE implementation); it only UPLOADS these
 * dims to its viewport/uniforms. `changed` is `false` when the buffer already matched
 * (an idempotent same-box tick — the consumer can skip a redundant uniform upload).
 */
export interface BackingSize {
    w: number;
    h: number;
    dpr: number;
    changed: boolean;
}
/**
 * The consumer's DPR policy — either a flat multiplier or a box-aware resolver (e.g.
 * aurora's 1.5× wash ceiling vs goo-blob's 2× focal `resolveBudgetDpr`). The leaf owns
 * the MEASUREMENT + the floor; the consumer owns ONLY the DPR number.
 */
export type DprPolicy = number | ((box: {
    w: number;
    h: number;
}) => number);
/**
 * The canonical backing-store sizer.
 *
 * The shared ancestor-aware sizer replaces per-consumer `resize()` conventions.
 *
 * Measures the LAID-OUT border-box via `getBoundingClientRect` — NOT `clientWidth`,
 * which reads 0 under a `content-visibility:auto` skip (the born-skipped trap). Walks
 * ancestors ONLY when our own rect is still zero (truly un-laid-out), and the walk is
 * Bounded: cap depth at 3 and stop at the first sized, contained, container-positioned
 * ancestor — never an unbounded gBCR walk to `<body>` (O(depth) reflow per
 * tick), never an over-recovered wide flex/grid grandparent that sizes the backing to
 * the viewport. Idempotent: the realloc (which CLEARS the drawing buffer) is skipped
 * when the buffer already matches the box.
 *
 * Pure CSS-geometry — ZERO dependency on which GPU API is live, so it runs SYNCHRONOUSLY
 * at mount before the async WebGPU device resolves. Engine-identical in Chromium and
 * WebKit (gBCR reflects the real box across a CV skip in both).
 */
export declare function sizeBacking(canvas: HTMLCanvasElement, dprPolicy: DprPolicy, observed?: {
    w: number;
    h: number;
}): BackingSize;
