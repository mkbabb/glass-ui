// How a released body lands: at its rest, never past it.

/** A released spring's damping: critical, so it has no rebound of its own. */
export const LANDING_DAMPING = 1;

/**
 * The hand's velocity a landing may carry, in the travel's own units per second. A
 * critically damped spring passes its rest only where it is seeded faster than
 * `ω · distance` toward it, so a harder throw is held to that. A body let go on its rest,
 * or past it and still going, carries none: it turns back from where the hand left it.
 */
export function landingVelocity(velocity: number, distance: number, response: number): number {
    if (velocity * distance <= 0) return 0;
    const most = ((2 * Math.PI) / response) * Math.abs(distance);
    return Math.sign(velocity) * Math.min(Math.abs(velocity), most);
}
