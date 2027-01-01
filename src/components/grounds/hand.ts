// THE HAND: how a ground gives to a pointer or a finger. One field moves nodes and lines, so
// a constellation and a sheet of grid paper on one page move as one.
import { onScopeDispose, watch, type Ref } from "vue";
import { useRoutePointer } from "../../composables/motion/pointer/useRoutePointer";
import { usePointerVelocityField } from "../../composables/motion/pointer/usePointerVelocityField";

/** The hand's reach over the paper, and the least over a field, CSS px. */
export const HAND_REACH = 120;

/**
 * The share of a lean at `d` px from the hand, for a reach of `r`: none at the hand, so nothing
 * is pulled on to it, whole at 0.45 of the reach, and none, with no slope, at the reach.
 */
export function leanAt(d: number, r = HAND_REACH): number {
    const x = d / r;
    return x >= 1 ? 0 : 3.494 * x * (1 - x * x) ** 2;
}

/** A hand over the field: its place, px, its strength, 0 to 1, and how far it reaches, px. */
export interface Hand {
    x: number;
    y: number;
    s: number;
    r: number;
}

const RISE_S = 0.08;
const FALL_S = 0.15;

/** Bring the hand's strength toward its target over `dt` seconds. */
export function easeHand(hand: Hand, on: boolean, dt: number): void {
    hand.s += ((on ? 1 : 0) - hand.s) * (1 - Math.exp(-dt / (on ? RISE_S : FALL_S)));
    if (!on && hand.s < 0.005) hand.s = 0;
}

/** How far a place `d` px from the hand is lit, 0 to 1. */
export function litAt(hand: Hand, x: number, y: number): number {
    if (hand.s === 0) return 0;
    const q = ((x - hand.x) ** 2 + (y - hand.y) ** 2) / hand.r ** 2;
    return q >= 1 ? 0 : hand.s * (1 - q) ** 2;
}

/** A mouse that has stopped is let go after this long, so no lean stands under what is read. */
const IDLE_MS = 600;
/** Once let go, a mouse has to travel this far to be answered again, px, or be pressed. */
const TRAVEL = 3;
/** A tap is held this long, so its answer finishes rising. */
const TAP_MS = 240;

/** The pointer in the ground's own px. */
interface Place {
    x: number;
    y: number;
}

/**
 * Whether a ground should lean to the pointer this frame. `place` is the pointer in the
 * ground's own px, null when it is not over the ground; `presses` counts the page's presses.
 */
export function createHandWatch(): (
    place: Place | null,
    now: number,
    presses?: number,
) => { on: boolean; arrived: boolean } {
    let last: Place | null = null;
    let movedAt = -Infinity;
    let since = -Infinity;
    let was = false;
    let pressed = 0;
    return (place, now, presses = 0) => {
        const travel = place && last ? Math.hypot(place.x - last.x, place.y - last.y) : Infinity;
        const moved = !!place && (presses !== pressed || (was ? travel > 0 : travel >= TRAVEL));
        if (moved) movedAt = now;
        pressed = presses;
        const over = !!place && now - movedAt < IDLE_MS;
        const arrived = over && !was && now - since >= TAP_MS;
        if (arrived) since = now;
        // At rest, travel is from where the pointer stopped.
        if (moved || !place) last = place && { ...place };
        was = over || now - since < TAP_MS;
        return { on: was, arrived };
    };
}

/** While no hand is on the ground, a moving pointer reads the ground's box this often at the most. */
const BOX_MS = 250;
/** Quiet this long after the page last scrolled. */
const SCROLL_MS = 120;

export interface GroundHand {
    readonly hand: Hand;
    /** Advance one frame. `still` drops the answer at once. */
    step(now: number, dtMs: number, still?: boolean): Hand;
    /** A hand is on the ground, or leaving it: the next frame differs from this one. */
    live(): boolean;
}

/**
 * The page's pointer over `host`, which may lie behind the page with no pointer events of its
 * own. `wake` is called when a hand moves. The box is read when one arrives, and again if the page
 * scrolls or the ground or the page's body changes size while it stays, and never in a frame.
 * `arrived` is called with each reading, to read the page's colours in the same breath.
 */
export function useGroundHand(
    host: Ref<HTMLElement | null>,
    reactive: () => boolean,
    wake: () => void,
    arrived: () => void,
): GroundHand {
    const route = useRoutePointer();
    const eased = usePointerVelocityField();
    const watchHand = createHandWatch();
    const hand: Hand = { x: 0, y: 0, s: 0, r: HAND_REACH };
    let presses = 0;
    let on = false;
    let box: DOMRect | null = null;
    let readAt = -Infinity;
    let moved = false;
    let scrolledAt = -Infinity;
    const place = (): Place | null => {
        if (!route.active.value || !reactive()) return ((box = null), null);
        // A page can move under a pointer with no scroll, so a hand that comes is met on a new reading.
        if (moved && !on && performance.now() - readAt > BOX_MS) box = null;
        moved = false;
        if (!box && (box = host.value?.getBoundingClientRect() ?? null)) {
            readAt = performance.now();
            arrived();
        }
        if (!box?.width || !box.height) return null;
        const x = route.pointer.value.x * window.innerWidth - box.left;
        const y = route.pointer.value.y * window.innerHeight - box.top;
        return x < 0 || y < 0 || x > box.width || y > box.height ? null : { x, y };
    };
    const live = (): boolean => on || hand.s > 0;
    watch(
        [route.pointer, route.active],
        () => {
            moved = true;
            if (route.active.value && reactive()) wake();
        },
        { flush: "sync" },
    );
    if (typeof window !== "undefined") {
        const scrolled = (): void => {
            scrolledAt = performance.now();
            box = null;
        };
        const pressed = (): void => void presses++;
        const passive = { capture: true, passive: true };
        window.addEventListener("pointerdown", pressed, passive);
        window.addEventListener("scroll", scrolled, passive);
        window.addEventListener("resize", scrolled, passive);
        // What is put in or opens above the ground changes the body's size, and no scroll is told.
        const sizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => (box = null));
        sizes?.observe(document.body);
        watch(host, (el, was) => {
            box = null;
            if (was) sizes?.unobserve(was);
            if (el) sizes?.observe(el);
        }, { flush: "sync", immediate: true });
        onScopeDispose(() => {
            sizes?.disconnect();
            window.removeEventListener("pointerdown", pressed, { capture: true });
            window.removeEventListener("scroll", scrolled, { capture: true });
            window.removeEventListener("resize", scrolled, { capture: true });
        });
    }
    return {
        hand,
        live,
        step(now, dtMs, still = false) {
            const at = still || performance.now() - scrolledAt < SCROLL_MS ? null : place();
            const seen = watchHand(at, now, presses);
            on = seen.on && !still && performance.now() - scrolledAt >= SCROLL_MS;
            const w = box?.width || 1;
            const h = box?.height || 1;
            if (at) eased.setPointer(at.x / w, at.y / h);
            // A hand that arrives is met where it is, not chased from where the last one left.
            if (seen.arrived) eased.reset();
            eased.tick(still ? 0 : dtMs);
            if (on && at) {
                hand.x = eased.smoothedPosition.value.x * w;
                hand.y = eased.smoothedPosition.value.y * h;
            }
            if (still) hand.s = 0;
            else easeHand(hand, on, dtMs / 1000);
            return hand;
        },
    };
}
