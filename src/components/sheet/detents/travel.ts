// The detented sheet's open and close, played by the compositor.
//
// The whole box slides past its edge and back at the size it holds, by a transform run
// with `Element.animate`, and the scrim fades on the same clock. The spring's path is
// sampled once, as the leg starts, into keyframes, so a long frame on the page's thread
// neither stops the slide nor lands it as one jump. Script drives the box only while a
// finger holds it, and on a rung change, where the box takes a new size (`use.ts`).
//
// The travel is the distance from the box's inner edge to the viewport edge it leaves
// by, read as the leg starts: the box's own size and any gap a site sets between the box
// and that edge, so a sheet set in from its edge leaves wholly and no site names a
// length of its own.
//
// The frost sampler beside the plate (`glass-graded-halo`) takes the plate's box by
// anchor positioning, which follows the plate's transform only where the page's thread
// lays the page out. For the leg it is pinned to the box it rests in and given the same
// keyframes, so the two move as one; it is anchored again when the leg lands.
//
// A press on the sheet that is not its drag holds the slide where it stands until the
// press ends (`hold`). The compositor moves the box between the page's frames, and WebKit
// finds the target of the click that follows a press where the box stands when the click
// comes, so a control the slide carried on had moved out from under it.

import { SpringProgress } from "@mkbabb/keyframes.js";
import { frameStep } from "../../../composables/motion/spring/exitClock";
import type { SidePlacement } from "../motion";

/** The elements a leg moves: the plate, and its frost sampler and scrim where it has them. */
export interface TravelParts {
    plate: HTMLElement;
    halo: HTMLElement | null;
    scrim: HTMLElement | null;
}

export interface TravelLeg {
    side: SidePlacement;
    /** Progress where the leg starts: 0 wholly past the edge, 1 at rest. */
    from: number;
    to: 0 | 1;
    /** Progress per second where the leg starts. */
    velocity: number;
    response: number;
    dampingFraction: number;
    /** The scrim's opacity at a progress, `ms` into the leg. */
    scrim: (q: number, ms: number) => number;
}

export interface Travel {
    readonly to: 0 | 1;
    /** Where the slide stands now, its progress per second (0 while held), and the ms
     *  since it started. */
    now(): { q: number; velocity: number; ms: number };
    /** Holds the slide where it stands now, until it is stopped; false where it cannot. */
    hold(): boolean;
    /** Stops the slide where it stands and lifts its animations off the parts. */
    stop(): void;
}

/** A value read by the ms since a leg started, and its rate per second. */
export type Track = (ms: number) => { value: number; velocity: number };

/** One sample of the path every 120th of a second, up to three seconds. */
const STEP_MS = 1000 / 120;
const MAX_STEPS = 360;
/** How far into its path an open from past the edge shows on the frame that first paints
 *  the box: one frame at 60 Hz. */
const FIRST_FRAME_MS = 1000 / 60;

/** The spring's path from `from` to `to`, held inside [0, 1]: the box never rises past
 *  its rest or sinks past the edge. The path ends where the spring first reaches its end,
 *  and its last sample is the end exactly: past that the held path would stand still
 *  while the spring rings round the end (with the `bloom` row, 417 ms in and 358 ms more
 *  to settle), the box still mounted and wholly past the edge on a close. */
function samplePath(leg: TravelLeg): { q: number[]; v: number[] } {
    const spring = new SpringProgress({
        response: leg.response,
        dampingFraction: leg.dampingFraction,
        initial: leg.from,
        initialVelocity: leg.velocity,
        respectReducedMotion: false,
    });
    spring.target = leg.to;
    const clamp = (x: number) => Math.min(1, Math.max(0, x));
    const reached = (x: number) => (leg.to === 1 ? x >= 1 : x <= 0);
    const q = [clamp(leg.from)];
    const v = [leg.velocity];
    for (let i = 0; i < MAX_STEPS && !spring.settled; i += 1) {
        const x = spring.tickDt(STEP_MS);
        if (reached(x)) break;
        q.push(clamp(x));
        v.push(spring.velocity);
    }
    spring.dispose();
    q.push(leg.to);
    v.push(0);
    return { q, v };
}

/**
 * A value that rides a leg beside the slide (the scrim's floor): the spring's path from
 * `from`, moving at `velocity` (per second), to `to`, sampled as a leg is and never past
 * `to`. Past the path's end it stands at `to`.
 */
export function trackOf(
    from: number,
    velocity: number,
    to: number,
    response: number,
    dampingFraction: number,
): Track {
    if (Math.abs(from - to) < 1e-4) return () => ({ value: to, velocity: 0 });
    const spring = new SpringProgress({
        response,
        dampingFraction,
        initial: from,
        initialVelocity: velocity,
        respectReducedMotion: false,
    });
    spring.target = to;
    const side = Math.sign(from - to);
    const value = [from];
    const rate = [velocity];
    for (let i = 0; i < MAX_STEPS && !spring.settled; i += 1) {
        const x = spring.tickDt(STEP_MS);
        value.push(Math.sign(x - to) === side ? x : to);
        rate.push(spring.velocity);
    }
    spring.dispose();
    return (ms) => {
        const at = Math.max(0, ms / STEP_MS);
        const i = Math.floor(at);
        if (i >= value.length - 1) return { value: to, velocity: 0 };
        const k = at - i;
        return {
            value: value[i]! + (value[i + 1]! - value[i]!) * k,
            velocity: rate[i]! + (rate[i + 1]! - rate[i]!) * k,
        };
    };
}

/**
 * The highest a close's path rises, as a fraction of the viewport, from `from` moving at
 * `velocity` (per second) on the spring that runs it: `from` itself unless the box is still
 * growing. Sampled as `samplePath` samples, so a close seated at this size reaches 1 on a
 * sample of its own path and is never held there.
 */
export function peakOf(
    from: number,
    velocity: number,
    response: number,
    dampingFraction: number,
): number {
    if (!(velocity > 0)) return from;
    const spring = new SpringProgress({
        response,
        dampingFraction,
        initial: from,
        initialVelocity: velocity,
        respectReducedMotion: false,
    });
    spring.target = 0;
    let peak = from;
    for (let i = 0; i < MAX_STEPS && !spring.settled; i += 1) {
        peak = Math.max(peak, spring.tickDt(STEP_MS));
        if (spring.velocity <= 0) break;
    }
    spring.dispose();
    return peak;
}

/** The distance from the box's inner edge to the viewport edge it leaves by. */
function travelOf(plate: HTMLElement, side: SidePlacement): number {
    const r = plate.getBoundingClientRect();
    const px =
        side === "bottom"
            ? window.innerHeight - r.top
            : side === "top"
              ? r.bottom
              : side === "right"
                ? window.innerWidth - r.left
                : r.right;
    return Math.max(0, px);
}

function offsetAt(side: SidePlacement, length: number): string {
    // A thousandth of a pixel: a sample at rest reads 0, never a float's remainder.
    const px = Math.round(length * 1000) / 1000 || 0;
    switch (side) {
        case "bottom":
            return `translateY(${px}px)`;
        case "top":
            return `translateY(${-px}px)`;
        case "right":
            return `translateX(${px}px)`;
        case "left":
            return `translateX(${-px}px)`;
    }
}

const PINNED = ["top", "left", "width", "height", "right", "bottom"] as const;

/** Pins the frost sampler to the box it stands in now; returns its release. */
function pin(halo: HTMLElement): () => void {
    const r = halo.getBoundingClientRect();
    const at: Record<(typeof PINNED)[number], string> = {
        top: `${r.top}px`,
        left: `${r.left}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        right: "auto",
        bottom: "auto",
    };
    for (const name of PINNED) halo.style.setProperty(name, at[name]);
    return () => {
        for (const name of PINNED) halo.style.removeProperty(name);
    };
}

/** Whether this document can hand a slide to the compositor. */
export function canTravel(parts: TravelParts | null): parts is TravelParts {
    return !!parts && typeof parts.plate.animate === "function";
}

/** The path's progress and rate `ms` into it. */
function pathAt(path: { q: number[]; v: number[] }, ms: number, held: boolean) {
    const last = path.q.length - 1;
    const at = Math.min(last, Math.max(0, ms / STEP_MS));
    const i = Math.min(last - 1, Math.floor(at));
    const k = at - i;
    return {
        q: path.q[i]! + (path.q[i + 1]! - path.q[i]!) * k,
        velocity: held ? 0 : path.v[i]! + (path.v[i + 1]! - path.v[i]!) * k,
        ms: at * STEP_MS,
    };
}

/**
 * Plays one leg on the page's frames where there is no box to hand the compositor (the
 * engine on its own): the same path, handed to `frame` as a progress on each frame, the
 * first frame's as `playTravel`'s. Each later frame covers its interval held to one 30 Hz
 * frame (`frameStep`), as the engine's spring does. Calls `done` on the frame that reaches
 * the end.
 */
export function playPath(leg: TravelLeg, frame: (q: number) => void, done: () => void): Travel {
    const path = samplePath(leg);
    const end = (path.q.length - 1) * STEP_MS;
    // The last frame's time, or null before a leg from past the edge has painted its first.
    let last = leg.from > 0 ? performance.now() : null;
    let ms = 0;
    let raf = 0;
    let stopped = false;
    let held = false;
    const tick = (time: number) => {
        raf = 0;
        if (stopped || held) return;
        ms = Math.min(end, last === null ? FIRST_FRAME_MS : ms + frameStep(time, last));
        last = Math.max(time, last ?? time);
        frame(pathAt(path, ms, false).q);
        if (ms >= end) {
            stopped = true;
            done();
            return;
        }
        raf = requestAnimationFrame(tick);
    };
    frame(path.q[0]!);
    raf = requestAnimationFrame(tick);
    const halt = () => {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
    };
    return {
        to: leg.to,
        now: () => pathAt(path, ms, held),
        hold() {
            // Not before its first frame, as `playTravel`'s.
            if (stopped || held || last === null) return false;
            held = true;
            halt();
            return true;
        },
        stop() {
            stopped = true;
            halt();
        },
    };
}

/**
 * Plays one leg on `parts` and calls `done` once it has landed: an open on the frame it
 * reaches rest, with its animations lifted (the box's own style is the rest); a close
 * on the frame after the one that shows it wholly past the edge, which it keeps showing
 * until the box goes.
 */
export function playTravel(parts: TravelParts, leg: TravelLeg, done: () => void): Travel {
    const path = samplePath(leg);
    const last = path.q.length - 1;
    const length = travelOf(parts.plate, leg.side);
    const offset = (q: number) => offsetAt(leg.side, (1 - q) * length);
    const slide = path.q.map((q, i) => ({ offset: i / last, transform: offset(q) }));
    const dim = path.q.map((q, i) => ({
        offset: i / last,
        opacity: String(leg.scrim(q, i * STEP_MS)),
    }));
    const timing: KeyframeAnimationOptions = {
        duration: last * STEP_MS,
        easing: "linear",
        fill: leg.to === 0 ? "both" : "backwards",
    };
    const unpin = parts.halo ? pin(parts.halo) : () => {};
    const plate = parts.plate.animate(slide, timing);
    const others = [
        parts.halo?.animate(slide, timing),
        parts.scrim?.animate(dim, timing),
    ].filter((a): a is Animation => !!a);
    let stopped = false;
    let held = false;
    let landed = false;
    let frame = 0;
    // A leg that starts wholly past its edge waits for the next frame, the one that first
    // paints the box, and that frame shows the path a sixtieth of a second in, as the
    // scalar's spring did (its first tick is a 60 Hz frame): the clock is set to start that
    // long before it. Played at once, in WebKit the clock could start a frame or more
    // before the box was first painted, and the slide opened with part of its path gone;
    // played in that frame, Chromium started the clock a frame later still. Either way the
    // rise ran one or two frames behind the scalar's, and a tap aimed where a frame drew
    // the close met a box further on than the scalar's would have been. A leg that starts
    // from a box on screen (a close, a turn, a re-aim) has been painted, so its clock starts
    // now and the next frame shows it on its way.
    const startAt = (lead: number) => {
        const now = document.timeline?.currentTime;
        for (const a of [plate, ...others]) {
            if (typeof now === "number") a.startTime = now - lead;
            else a.play();
        }
    };
    let kick = 0;
    if (leg.from > 0) startAt(0);
    else if (typeof requestAnimationFrame === "function") {
        plate.pause();
        for (const a of others) a.pause();
        kick = requestAnimationFrame(() => {
            kick = 0;
            if (!stopped) startAt(FIRST_FRAME_MS);
        });
    }

    const lift = () => {
        if (kick) cancelAnimationFrame(kick);
        kick = 0;
        plate.cancel();
        for (const a of others) a.cancel();
        unpin();
    };
    const now = () =>
        pathAt(path, landed ? last * STEP_MS : Number(plate.currentTime ?? 0), held);

    plate.finished.then(
        () => {
            if (stopped) return;
            if (leg.to === 1) {
                stopped = true;
                landed = true;
                lift();
                done();
                return;
            }
            frame = requestAnimationFrame(() => {
                frame = 0;
                if (stopped) return;
                stopped = true;
                done();
            });
        },
        () => {},
    );

    return {
        to: leg.to,
        now,
        hold() {
            // Not before its first frame, when the box is still wholly past its edge.
            if (stopped || held || kick) return false;
            held = true;
            // Where the page's thread has the box now, which is where the press
            // found it: setting the time completes the pause at once, so the click
            // that follows finds the box there too.
            const ms = Number(plate.currentTime ?? 0);
            const at = Math.min(last * STEP_MS, Math.max(0, ms));
            for (const a of [plate, ...others]) {
                a.pause();
                a.currentTime = at;
            }
            return true;
        },
        stop() {
            if (stopped) {
                if (leg.to === 0) lift();
                return;
            }
            stopped = true;
            if (frame) cancelAnimationFrame(frame);
            lift();
        },
    };
}
