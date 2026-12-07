import { getCurrentScope, onScopeDispose, watch } from "vue";

/* THE ONE SCROLL LOCK RIDES THE ROOT, NOT `body` (U/B7 D-2, U/B7c C3-1).
 *
 * `overflow: hidden` on `body`, under a root whose own overflow is not `visible` (a
 * consumer's `overflow-x: clip`), makes `body` a scroll container, so every sticky
 * element on the page drops to its in-flow position while the lock holds, and the page
 * jumps when it lets go. On the root element the value propagates to the viewport, which
 * stays the page's one scroller with its scroll position kept, and the root's
 * `scrollbar-gutter: stable` keeps the layout from shifting when the bar hides.
 *
 * The gutter does not always hold. Where the system draws overlay bars and the page
 * styles its root's bar with `::-webkit-scrollbar`, the bar takes room, but Chromium and
 * WebKit keep only the system bar's width (none) as the gutter once the root is hidden:
 * the root widens by the bar and centred content moves by half of it. So the lock measures
 * the root's box as it takes hold and pads the side whose edge moved by as much as it
 * moved, and nothing in the page's flow moves (a fixed box set against that side still
 * moves by the bar). The side is read, not derived from the writing direction: Chromium
 * and WebKit keep the root's bar on the right in a right-to-left page too, where the
 * inline end is the left. Where the gutter holds no edge moves and nothing is padded.
 *
 * Every glass surface that holds the page still (a modal scrim, ExpandableContainer)
 * takes this one counted lock, so surfaces that close out of order can never restore
 * each other's stale value: the first acquire saves the root's inline value and the
 * last release puts it back. A non-modal overlay open on touch takes it too, through
 * `useOverlayOutside`, and a site holds the page through it as well (`useRootScrollLock`
 * on the `/dom` subpath), so a site's hold and glass's own are counts of one lock.
 *
 * THE LAST RELEASE WAITS FOR THE FINGER. A surface that closes on a press (a site's
 * dismissal on a press beside it) closes while the finger that pressed is still down,
 * and a root let go under that finger scrolled with the swipe the press began. So when
 * the count reaches zero with a finger on the screen, the root lets go as the last
 * finger lifts, and a hold taken before then keeps the root as it stands. The lift is
 * read from touch events, which run to the lift after the browser takes the gesture for
 * a pan, where a pointer stream ends early in `pointercancel`. The press is read from
 * `pointerdown` as well, which comes before its `touchstart`, so a hold let go on the
 * press itself still waits.
 *
 * A touch's events go to the element it pressed, and once that element has left the page
 * they no longer reach `window`. A view that closes on the press can take the pressed
 * element with it (its own backdrop) before the touch's start, so from the press on the
 * lock also listens on the pressed element itself. The listeners on `window` stand only
 * while the root is held, and one left on an element does nothing once the root is let go.
 *
 * THE LOCK COUNTS ONLY A FINGER IT CAN HEAR TO ITS END. A closed shadow root hides its
 * elements from the lock, which can follow only its host, and an element that leaves the
 * page from inside one takes its touch's events with it. Two reads cover that:
 * - a touch's start comes in its press's own task, after the press's microtasks, so a
 *   press whose start the lock has not heard by the next task counts no finger, and the
 *   root lets go as it did before the wait;
 * - a touch that begins while the root waits at zero, when every finger on the screen is
 *   that touch's own, shows that the finger the root waited for has lifted unheard (its
 *   element left a closed root after its start), so the root lets go before the new
 *   touch can pan. */
let depth = 0;
let held = false;
let fingerDown = false;
// The last press's touch has begun: its `touchstart` reached the lock.
let started = false;
// The root waited at zero when the last press came, for a finger from before it.
let waitedBefore = false;
let rootOverflowBefore = "";
let rootPaddingBefore = { left: "", right: "" };

const TOUCH = ["touchstart", "touchend", "touchcancel"] as const;
const ENDS = ["touchend", "touchcancel"] as const;
const LISTEN = { capture: true, passive: true } as const;

// The pressed element is the path's first, so one inside an open shadow root is itself,
// not its host.
function follow(event: Event, types: readonly string[]): void {
    const pressed = event.composedPath()[0] ?? event.target;
    for (const type of types)
        pressed?.addEventListener(type, onTouch as EventListener, { passive: true, once: true });
}

function onTouch(event: TouchEvent): void {
    if (!held) return;
    if (event.type === "touchstart") {
        started = true;
        follow(event, ENDS);
        const lost =
            waitedBefore && depth === 0 && event.touches.length === event.changedTouches.length;
        waitedBefore = false;
        if (lost) return letGo();
    }
    fingerDown = event.touches.length > 0;
    if (!fingerDown && depth === 0) letGo();
}

// Only where the page has touch events, whose end clears it again.
function onPress(event: PointerEvent): void {
    if (event.pointerType !== "touch" || !("ontouchstart" in window)) return;
    waitedBefore = depth === 0;
    fingerDown = true;
    started = false;
    follow(event, TOUCH);
    // The press's next task. A posted message runs as the press's task ends, where a timer
    // can wait for the gesture to begin: Chromium holds timers back under a new touch.
    const next = new MessageChannel();
    next.port1.onmessage = () => {
        next.port1.close();
        unheard();
    };
    next.port2.postMessage(null);
}

function unheard(): void {
    if (started || !held) return;
    fingerDown = false;
    if (depth === 0) letGo();
}

function listen(on: boolean): void {
    if (typeof window === "undefined") return;
    for (const type of TOUCH)
        if (on) window.addEventListener(type, onTouch, LISTEN);
        else window.removeEventListener(type, onTouch, LISTEN);
    if (on) window.addEventListener("pointerdown", onPress, LISTEN);
    else window.removeEventListener("pointerdown", onPress, LISTEN);
}

function letGo(): void {
    if (!held) return;
    held = false;
    fingerDown = false;
    waitedBefore = false;
    listen(false);
    const root = document.documentElement;
    root.style.overflow = rootOverflowBefore;
    root.style.paddingLeft = rootPaddingBefore.left;
    root.style.paddingRight = rootPaddingBefore.right;
}

/**
 * Take one count of the page's hold: the root keeps its scroll position and takes no
 * scroll from the reader, while script can still move it. Returns false where there is
 * no document. Pair each call with one `releaseRootScrollLock()`.
 */
export function acquireRootScrollLock(): boolean {
    if (typeof document === "undefined") return false;
    if (!held) {
        const root = document.documentElement;
        rootOverflowBefore = root.style.overflow;
        rootPaddingBefore = { left: root.style.paddingLeft, right: root.style.paddingRight };
        const before = root.getBoundingClientRect();
        root.style.overflow = "hidden";
        const after = root.getBoundingClientRect();
        const padded = getComputedStyle(root);
        const gainedRight = after.right - before.right;
        const gainedLeft = before.left - after.left;
        if (gainedRight > 0.5) root.style.paddingRight = `calc(${padded.paddingRight} + ${gainedRight}px)`;
        if (gainedLeft > 0.5) root.style.paddingLeft = `calc(${padded.paddingLeft} + ${gainedLeft}px)`;
        held = true;
        listen(true);
    }
    depth += 1;
    return true;
}

/**
 * Give back one count. The page moves again once every count is given back, and, if a
 * finger is on the screen then, once the last finger lifts.
 */
export function releaseRootScrollLock(): void {
    if (typeof document === "undefined" || depth === 0) return;
    depth -= 1;
    if (depth === 0 && !fingerDown) letGo();
}

/**
 * Hold the page still while `active()` is true. Every hold, a site's and glass's own (a
 * modal scrim, `ExpandableContainer`, a surface open on touch), is one count of one lock
 * on the root, so the page moves again only once the last of them lets go, and, if a
 * finger is down then, once that finger lifts.
 *
 * Inside a component or an effect scope the hold also ends with the scope; called
 * outside one, it follows `active()` alone.
 */
export function useRootScrollLock(active: () => boolean): void {
    let holding = false;
    const set = (next: boolean): void => {
        if (next === holding) return;
        holding = next;
        if (next) acquireRootScrollLock();
        else releaseRootScrollLock();
    };
    watch(active, set, { immediate: true, flush: "sync" });
    if (getCurrentScope()) onScopeDispose(() => set(false));
}
