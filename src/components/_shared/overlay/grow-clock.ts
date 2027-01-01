/**
 * THE CLOCK OF A GROWTH: a bigger move takes longer. Every part that grows from what was pressed
 * (`grow.ts`, `grow-away.ts`) plays the `dock` spring, which lands in 267 ms, at this pace, out
 * and back: 227 ms up to 395 px, 267 at 756, 334 from 1846 px on. The spring's shape is the same
 * at every pace, and what fades on the way fades on the same clock.
 */
const TRAVEL = 756;

/** The share of the spring's own time a trip takes, from how far each edge that is seen travels, px. */
export const paceOf = (...travels: readonly number[]): number =>
    Math.min(1.25, Math.max(0.85, (Math.max(...travels.map(Math.abs)) / TRAVEL) ** 0.25));

/** How far a fade's drawn line may stray from the spring, px of the trip: drawn coarser, the words of a
 *  plate turned in flight jump to where the spring has them. */
export const FADE_STEP = 0.1;
