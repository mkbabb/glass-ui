// The registry's suspensions, apart from the registry: every overlay raises one and few pages
// register a shortcut, so an overlay loads this file and not the dispatcher.

/** One suspension. Identity is the resume token, so releases are order-free. */
export interface Barrier {
    seq: number;
}

export const barriers: Barrier[] = [];

// Monotonic and never reset: a barrier only has to out-rank the registrations that existed
// when it was raised.
export const counter = { seq: 0 };

/**
 * Quiet every shortcut registered SO FAR for non-Escape keys, and return the
 * release. A modal owns the keyboard while it is open: the nineteen app-level
 * accelerators behind it must not fire, and nothing but the modal's own bindings
 * should answer a keystroke aimed at it.
 *
 * ORDERING — call this BEFORE the modal registers its own bindings. The barrier is
 * `seq > topBarrier`, so anything registered after the call is still live and
 * anything registered before is not; suspending afterwards would silence the modal
 * along with the app. The in-house overlays wire it in that order.
 *
 * Content that stays mounted across a close (`force-mount`, `unmount-on-hide="false"`,
 * a reopen inside the exit spring) keeps the registration seq it took at mount and
 * so falls BELOW the next barrier. Register on open and release on close, as the
 * in-house overlays do — ExpandableContainer registers its Escape inside its open
 * watch, not at mount.
 *
 * Escape is exempt by design and keeps its reversed LIFO walk, so the top-most
 * overlay is always dismissable. Within a layer the forward first-registered-wins
 * order is untouched, so a late registrant cannot shadow a destructive binding.
 *
 * `useRegisteredShortcuts()` is NOT barrier-filtered, deliberately: it is the
 * reference list of what the app answers to, not a live capability probe. A help
 * overlay is itself a modal, and filtering would hand it an empty list.
 *
 * The returned release is idempotent and order-free — it splices out its own
 * barrier by identity, so nested suspensions can resume in any order.
 */
export function suspendShortcuts(): () => void {
    const barrier: Barrier = { seq: counter.seq };
    barriers.push(barrier);

    return () => {
        const index = barriers.indexOf(barrier);
        if (index !== -1) barriers.splice(index, 1);
    };
}
