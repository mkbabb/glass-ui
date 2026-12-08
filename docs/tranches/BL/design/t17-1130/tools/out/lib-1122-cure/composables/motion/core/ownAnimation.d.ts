/** Mark an animation as glass's own, and return it. */
export declare function ownAnimation<T extends Animation | null>(animation: T): T;
/** Whether glass made the animation. */
export declare function isOwnAnimation(animation: Animation): boolean;
