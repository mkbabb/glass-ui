import type { SidePlacement } from "../motion.js";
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
    now(): {
        q: number;
        velocity: number;
        ms: number;
    };
    /** Holds the slide where it stands now, until it is stopped; false where it cannot. */
    hold(): boolean;
    /** Stops the slide where it stands and lifts its animations off the parts. */
    stop(): void;
}
/** A value read by the ms since a leg started, and its rate per second. */
export type Track = (ms: number) => {
    value: number;
    velocity: number;
};
/**
 * A value that rides a leg beside the slide (the scrim's floor): the spring's path from
 * `from`, moving at `velocity` (per second), to `to`, sampled as a leg is and never past
 * `to`. Past the path's end it stands at `to`.
 */
export declare function trackOf(from: number, velocity: number, to: number, response: number, dampingFraction: number): Track;
/**
 * The highest a close's path rises, as a fraction of the viewport, from `from` moving at
 * `velocity` (per second) on the spring that runs it: `from` itself unless the box is still
 * growing. Sampled as `samplePath` samples, so a close seated at this size reaches 1 on a
 * sample of its own path and is never held there.
 */
export declare function peakOf(from: number, velocity: number, response: number, dampingFraction: number): number;
/** Whether this document can hand a slide to the compositor. */
export declare function canTravel(parts: TravelParts | null): parts is TravelParts;
/**
 * Plays one leg on the page's frames where there is no box to hand the compositor (the
 * engine on its own): the same path, handed to `frame` as a progress on each frame, the
 * first frame's as `playTravel`'s. Each later frame covers its interval held to one 30 Hz
 * frame (`frameStep`), as the engine's spring does. Calls `done` on the frame that reaches
 * the end.
 */
export declare function playPath(leg: TravelLeg, frame: (q: number) => void, done: () => void): Travel;
/**
 * Plays one leg on `parts` and calls `done` once it has landed: an open on the frame it
 * reaches rest, with its animations lifted (the box's own style is the rest); a close
 * on the frame after the one that shows it wholly past the edge, which it keeps showing
 * until the box goes.
 */
export declare function playTravel(parts: TravelParts, leg: TravelLeg, done: () => void): Travel;
