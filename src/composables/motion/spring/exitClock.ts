// The clock a mounted surface leaves on, read from the stylesheet at the close: its row's
// exit duration (`--spring-<row>-exit-duration`, 0.6 × its entrance) on `--exit-curve`.
// Under reduced motion it is held to at most 150 ms, and it carries the entrance's fade as
// well as the exit. The spring mount kernel and the sheet's detent
// engine both run on it.

import type { SpringPresetName } from "./springPresets";

/** The most one frame advances a clock glass ticks itself: one 30 Hz frame, in ms. */
const FRAME_CAP_MS = 1000 / 30;

/** The longest a fade runs under reduced motion, in ms: the bound the reduced-motion layer
 *  holds a site's `animate-in` fades to (`utilities/a11y-overrides.css`). */
const REDUCED_FADE_MS = 150;

/** How far the frame at `now` advances a clock whose last time is `last`: the time between
 *  them, held to one 30 Hz frame. It keeps nothing from frame to frame. A page painting at
 *  30 Hz or faster runs a motion on the wall clock, a lone long frame covers at most 33 ms
 *  of it and delays the rest by what it overran, and a page painting slower stretches the
 *  motion by its frame over 33 ms. The dock's springs and the exit clock step by it. */
export function frameStep(now: number, last: number): number {
    return Math.min(Math.max(0, now - last), FRAME_CAP_MS);
}

export interface ExitClock {
    /** The run's length in ms. */
    ms: number;
    /** The exit curve as a function of progress. */
    ease: (k: number) => number;
}

/** A CSS `cubic-bezier()` as a function of progress, or linear for `linear`. */
function bezierOf(timing: string): ((k: number) => number) | null {
    if (timing.trim() === "linear") return (k) => k;
    const m = /cubic-bezier\(([^)]+)\)/.exec(timing);
    if (!m) return null;
    const [x1, y1, x2, y2] = m[1].split(",").map(Number);
    const at = (a: number, b: number, t: number) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
    return (k) => {
        let lo = 0;
        let hi = 1;
        for (let i = 0; i < 30; i++) {
            const mid = (lo + hi) / 2;
            if (at(x1, x2, mid) < k) lo = mid;
            else hi = mid;
        }
        return at(y1, y2, (lo + hi) / 2);
    };
}

const msOf = (duration: string): number =>
    duration.endsWith("ms") ? parseFloat(duration) : parseFloat(duration) * 1000;

/** The clock a change of size rides under reduced motion: `--duration-control` on
 *  `--ease-standard`, as `host` resolves them. A box that grows or shrinks then eases there
 *  instead of cutting, while its fade keeps a short clock. The probe is read inside `host`,
 *  so only `host`'s own subtree takes its style; a probe in the page's body can restyle the
 *  whole page. Null where no stylesheet resolves them. */
export function readReducedClock(host?: Element | null): ExitClock | null {
    if (typeof document === "undefined") return null;
    const parent = host ?? document.body;
    if (!parent) return null;
    const probe = document.createElement("div");
    probe.style.cssText =
        "position:absolute;visibility:hidden;transition-duration:var(--duration-control);transition-timing-function:var(--ease-standard)";
    parent.appendChild(probe);
    const cs = getComputedStyle(probe);
    const ms = msOf(cs.transitionDuration.trim());
    const ease = bezierOf(cs.transitionTimingFunction);
    probe.remove();
    return ms > 0 && ease ? { ms, ease } : null;
}

/** The row's exit clock, `stretch` times its duration, and the exit curve, read from the
 *  stylesheet. Under reduced motion the clock is held to at most 150 ms. Null
 *  where no stylesheet resolves them. With `within`, the probe is read inside that element,
 *  so only its own subtree takes the probe's style: WebKit restyles everything beside a node
 *  put in a shadow root or a body, one long frame at each close on a page of thousands of
 *  elements. Where nothing is read there (an element that shows no children of its own, or
 *  none at all), it is read in the shadow root that holds `within`, where a host that adopts
 *  glass's sheet in its shadow roots (its `:root` rules also naming `:host`) resolves the
 *  tokens and its document does not; otherwise in the document's body. */
export function readExitClock(
    row: SpringPresetName,
    reduced: boolean,
    stretch = 1,
    within?: Node | null,
): ExitClock | null {
    if (typeof document === "undefined") return null;
    const root = within?.getRootNode();
    const tree = typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot ? root : document.body;
    const probe = document.createElement("div");
    probe.style.cssText = `position:absolute;visibility:hidden;transition-duration:var(--spring-${row}-exit-duration);transition-timing-function:var(--exit-curve)`;
    for (const parent of [within instanceof Element ? within : null, tree]) {
        if (!parent) continue;
        parent.appendChild(probe);
        const cs = getComputedStyle(probe);
        const exitMs = msOf(cs.transitionDuration.trim()) * stretch;
        const ms = reduced ? Math.min(exitMs, REDUCED_FADE_MS) : exitMs;
        const ease = bezierOf(cs.transitionTimingFunction);
        probe.remove();
        if (ms > 0 && ease) return { ms, ease };
    }
    return null;
}

/** Runs the clock, calling `frame` with its eased progress on every animation frame and
 *  `done` after the last. It advances by at most one 60 Hz frame per frame, so a long
 *  frame (a pick that navigates, a list that re-renders) slows the run rather than
 *  skipping a stretch of it; on steady frames it keeps the clock. `done` runs on the
 *  frame after the last, once the last is painted: a surface that leaves shows its end,
 *  wholly off the screen or wholly faded, before it is removed. Returns its stop. */
export function runExitClock(
    clock: ExitClock,
    frame: (eased: number) => void,
    done: () => void,
): () => void {
    let id = 0;
    // Each frame advances the run by its interval and the first by the time since the call,
    // each held to one 30 Hz frame (`frameStep`), so at 30 Hz or faster a run ends within
    // its length and one frame of the call.
    // [2026-11-28 · 11.1.2] ~~`Math.min(now - last, 1000 / 60)`, from a first frame of 0~~:
    // on a page painting every 80 ms a Dialog's 0.18 s exit left the page about 870 ms
    // after its close.
    let last = performance.now();
    let elapsed = 0;
    const step = (now: number) => {
        elapsed += frameStep(now, last);
        last = Math.max(now, last);
        const k = Math.min(1, elapsed / clock.ms);
        frame(clock.ease(k));
        if (k < 1) {
            id = requestAnimationFrame(step);
            return;
        }
        id = requestAnimationFrame(() => {
            id = 0;
            done();
        });
    };
    id = requestAnimationFrame(step);
    return () => {
        if (id) cancelAnimationFrame(id);
        id = 0;
    };
}
