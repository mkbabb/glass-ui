/*
 * The animations glass makes itself, marked where it makes them. Code that takes up an
 * animation it did not start in the same place (the dock's reduced-motion fade, on a change
 * back) takes up only these. A page's own animations keep the page's clock: glass never
 * pauses, plays, finishes or seeks one.
 */
const own = new WeakSet<Animation>();

/** Mark an animation as glass's own, and return it. */
export function ownAnimation<T extends Animation | null>(animation: T): T {
    if (animation) own.add(animation);
    return animation;
}

/** Whether glass made the animation. */
export function isOwnAnimation(animation: Animation): boolean {
    return own.has(animation);
}
