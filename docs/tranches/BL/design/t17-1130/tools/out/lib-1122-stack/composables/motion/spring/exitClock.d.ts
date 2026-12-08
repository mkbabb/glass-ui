import type { SpringPresetName } from "./springPresets.js";
/** How far the frame at `now` advances a clock whose last time is `last`: the time between
 *  them, held to one 30 Hz frame. It keeps nothing from frame to frame. A page painting at
 *  30 Hz or faster runs a motion on the wall clock, a lone long frame covers at most 33 ms
 *  of it and delays the rest by what it overran, and a page painting slower stretches the
 *  motion by its frame over 33 ms. The dock's springs and the exit clock step by it. */
export declare function frameStep(now: number, last: number): number;
export interface ExitClock {
    /** The run's length in ms. */
    ms: number;
    /** The exit curve as a function of progress. */
    ease: (k: number) => number;
}
/** The clock a change of size rides under reduced motion: `--duration-control` on
 *  `--ease-standard`, as `host` resolves them. A box that grows or shrinks then eases there
 *  instead of cutting, while its fade keeps a short clock. The probe is read inside `host`,
 *  so only `host`'s own subtree takes its style; a probe in the page's body can restyle the
 *  whole page. Null where no stylesheet resolves them. */
export declare function readReducedClock(host?: Element | null): ExitClock | null;
/** The row's exit clock, `stretch` times its duration, and the exit curve, read from the
 *  stylesheet. Under reduced motion the clock is held to at most 150 ms. Null
 *  where no stylesheet resolves them. With `within`, the probe is read in that node's
 *  tree: in the shadow root that holds it, where a host that adopts glass's sheet in its
 *  shadow roots (its `:root` rules also naming `:host`) resolves the tokens and its
 *  document does not; otherwise in the document's body. */
export declare function readExitClock(row: SpringPresetName, reduced: boolean, stretch?: number, within?: Node | null): ExitClock | null;
/** Runs the clock, calling `frame` with its eased progress on every animation frame and
 *  `done` after the last. It advances by at most one 60 Hz frame per frame, so a long
 *  frame (a pick that navigates, a list that re-renders) slows the run rather than
 *  skipping a stretch of it; on steady frames it keeps the clock. `done` runs on the
 *  frame after the last, once the last is painted: a surface that leaves shows its end,
 *  wholly off the screen or wholly faded, before it is removed. Returns its stop. */
export declare function runExitClock(clock: ExitClock, frame: (eased: number) => void, done: () => void): () => void;
