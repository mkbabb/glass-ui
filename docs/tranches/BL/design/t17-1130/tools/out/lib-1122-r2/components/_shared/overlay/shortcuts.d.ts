/**
 * Hold a shortcut barrier for as long as `active` reads true.
 *
 * ORDERING is the whole contract and it is why this runs `immediate` in SETUP:
 * the barrier admits registrations made AFTER it, so it has to be raised before
 * the overlay's own content mounts and registers anything. A `pre`-flush watch
 * fires ahead of the render that mounts that content, and the immediate arm covers
 * an overlay that is open on its first frame.
 *
 * The release is idempotent, so the scope-dispose arm is safe beside a close.
 */
export declare function useModalShortcutBarrier(active: () => boolean): void;
