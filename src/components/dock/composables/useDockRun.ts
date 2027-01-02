// The dock RUN — reach, roving tabindex, and the live-region announcement.
//
// [2026-08-24 · BK #47 W3 LATTICE + W6 REACH/KEYBOARD] One composable owns the three
// behaviours that read the run's seats: where a seat rests, which seat holds the tab
// stop, and what the user is told when the dock moves under them.
//
// WHAT IS *NOT* HERE, and why that is the point. No flick projector, no detent table,
// no item census, no bias filter, no rubber band, no per-detent damping. The run is a
// native snap scroller (`scroll-snap-type: mandatory` + `scroll-snap-align: center`,
// run.css) so the platform owns momentum and rest, and a JS gesture owner cannot
// coexist with it — `touchmove` is non-cancelable once native scroll begins, so
// claiming the gesture means `touch-action: none`, which un-scrollers the run and
// takes reach and `overscroll-behavior` with it. What remains for JS is exactly the
// part the platform has no opinion about: WHICH seat to bring into view, and when.
//
// THE ANCHOR. A seat rests where the platform's own snap puts it: centred in the port
// (run.css, `scroll-snap-align: center`). The offset is the seat's centre less the port's,
// read from their boxes on the scroll axis and divided by whatever scales the run (a
// morph, a host's zoom), clamped to the run's range, which runs to −max right to left. The
// run takes no room at its ends, so a seat near an end whose centre the range cannot reach
// rests with the run flush at that end, its end seat whole.
//
// WHICH SEAT, AND WHEN. The seat with `aria-current` comes to the centre when the dock
// opens and whenever the attribute moves (a route change, the page's own carousel); a key
// move brings the seat it focuses; a press (once its button lifts) or a key's focus brings
// a seat only when the port cuts it. A run with no current seat opens at its start. A
// swipe and a wheel rest where the platform's snap puts them. A run the dock shows travels
// on the dock spring, and under reduced motion on the run's short reduced clock, as its
// exchange does; a run that was not painted (folded, then opened) takes its offset at once,
// before its first frame. A finger on the run owns it, and so does a mouse or pen button
// held down in it: no glide starts while one is down, one that lands stops a glide where it
// is, and what was asked meanwhile runs once it lifts. A wheel stops a glide too. A swipe or
// a wheel travels as it would, and once it is still the run settles on the seat nearest its
// centre.
//
// THE CURRENT SEAT HOLDS THE CENTRE while the run's geometry changes under it: a resize or
// a rotation, the run starting to scroll, seats added or taken away, a seat's length
// changing or easing. Each is read where the carrier writes the run's reading
// (useDockBody.ts) or where the run's or a seat's box changes, and the offset is written at
// once, before the frame paints: the seat stays where the eye is, and nothing travels. A run
// resting on another seat, or with no current seat, holds the seat it rests on the same way
// while the current one stays whole, and a run at its far end holds that end. An engine
// re-snaps a `mandatory` port after a layout change, and not every engine keeps the seat: one keeps the rest's place among the
// run's distinct snap positions, and the first seats, which cannot be centred, share one, so
// a seat near the start that changed length moved the whole run by a seat in one frame.
// Where that re-snap reaches the run before the hold, the hold answers it there.

import { onMounted, onUnmounted, ref, watch, type ComputedRef, type Ref } from "vue";

import { FOCUSABLE_SELECTOR, deepActive } from "../../_shared/focus";
import { DOCK_RUN_READING_ATTRS, DOCK_SEAT_ATTR, dockRunReadingOf } from "../constants";
import { isMarkRecord, isRunSeat } from "./useDockRunMark";

export interface UseDockRunOptions {
    /** The scroll port — `.dock-run`, the element the seats are children of. */
    runEl: Ref<HTMLElement | null>;
    /** The `role="status"` node reach announces through. */
    statusEl: Ref<HTMLElement | null>;
    /** Resolved layout axis; selects the scroll axis and the arrow-key pair. */
    orientation: ComputedRef<"horizontal" | "vertical">;
    /**
     * The dock's capsule region, when `#capsule` is authored. Its declared seats follow
     * the run's in one roving set, and the toolbar claim reads both containers.
     */
    capsuleEl?: Ref<HTMLElement | null>;
    /**
     * The run's offset has one writer, the dock's carrier, and the run
     * says only where it goes and when it holds. `over` has the glass carry the seats to the one
     * the run now goes to, and is true: the offset is written once, at its rest, and the seats'
     * own travel is the glide. `over(true)` does so where a seat's length has changed. Where it is
     * false (Reduce Motion, a page that plays no animation) `aim` takes the offset to `to` and
     * calls `land`, and `travels` says it is on its way. `halt` stops either where it paints, for a
     * `hand` even where the seats go different ways, and those go on at `resume`; `stand` has a
     * dock that still closes as it opens again stand under a press, until `resume`;
     * `seat` puts the offset at `to` with no travel. With no carrier (the composable alone), the
     * offset is written at its destination.
     */
    carry?: {
        aim: (to: number, land: () => void) => void;
        halt: (hand?: boolean) => void;
        stand: () => void;
        resume: () => void;
        seat: (to: number) => void;
        travels: () => boolean;
        over: (sized?: boolean) => boolean;
    };
}

/** The run's scroll offset as the glass reads it (useDockGlass.ts). */
export interface DockPort {
    /** The offset the reader last saw, which one the engine or the hold wrote since is not. */
    shown: () => number;
    /** Puts the offset where the run rests as it is now laid, before its seats are read. `sets`: the
     *  seats are to travel over it, and a glide under way ends here, at its seat's rest. */
    rest: (sets: boolean) => void;
    /** The seats are drawn where they were, over the offset as it is now. */
    taken: () => void;
    /** How much further the run goes past its rest on the current seat, its own length at most; less than 0 where it goes on only the other way. */
    further: () => number;
}

export interface UseDockRunReturn {
    /**
     * Bring `seat` to the centre of the port, on the DOCK spring, when the port cuts it.
     * Exposed so a consumer driving selection programmatically reaches the same anchor
     * the pointer and keyboard paths do — one reach, three callers.
     */
    reach: (seat: HTMLElement) => void;
    /** Re-derive the tab stop. Called on mount, on focus moves, and on content change. */
    syncRoving: () => void;
    /**
     * True while the run has a declared seat and every child is one, glass's
     * `<DockSeparator>` and reka's form `<select>` aside: the run's `role="toolbar"`.
     * With a capsule, the capsule's children must hold to the same rule, and the claim is
     * the dock root's.
     */
    toolbar: Readonly<Ref<boolean>>;
    /**
     * How many controls the run holds: its direct children, a declared seat or not (a
     * slider, a consumer's own element), `<DockSeparator>` and reka's form `<select>`
     * aside. A controls dock with one control never folds, and it reads the
     * count here, never off the DOM.
     */
    controls: Readonly<Ref<number>>;
    /** The run's offset, for the glass that carries the seats over a change of it. */
    port: DockPort;
}

/**
 * The run's SEATS — its direct element children, in document order, and those of a wrapper
 * that has no box (`display: contents`). No deeper: a seat is a lattice cell, and a focusable descendant *inside* one (a menu item
 * in an open popover, an input in the search slot) is not a second seat. Taking
 * `querySelectorAll` here would put the tab stop inside a seat that the snap never
 * aligns. The run's mark is its one child that is not a seat (`isRunSeat`).
 */
function seatsOf(run: HTMLElement): HTMLElement[] {
    // A control the host removed that the carrier holds while it fades is not
    // a seat: it is inert, out of flow and gone at the landing.
    return Array.from(run.children).flatMap((child) => {
        if (!(child instanceof HTMLElement) || child.hasAttribute("data-dock-leaving") || !isRunSeat(child)) return [];
        // Its display is asked only of a child that holds a seat and is none.
        const wraps = !isDeclaredSeat(child) && !!child.querySelector(`[${DOCK_SEAT_ATTR}]`) && getComputedStyle(child).display === "contents";
        return wraps ? seatsOf(child) : [child];
    });
}

/**
 * The OPEN seat's index, or −1. The open seat is the selected destination, and the one
 * thing every expression of "selected" in this tree agrees on is `aria-current` — which
 * `RouterLink` sets natively and which GF-DOCK ratifies over `role="tab"` for a dock
 * whose seats are routes. Read as a NEGATION of the false poles so any truthy token
 * (`"page"`, `"true"`, `"step"`) counts.
 */
function openIndexOf(seats: HTMLElement[]): number {
    // A current element inside an inactive face of the seat (a `DockLayer` it marks `inert`)
    // is not the seat's: the state the tree declares, with no box read.
    return seats.findIndex((seat) =>
        (seat.matches("[aria-current]") ? [seat] : [...seat.querySelectorAll("[aria-current]")]).some((el) => {
            const current = el.getAttribute("aria-current");
            return current != null && current !== "false" && !seat.contains(el.closest("[inert]"));
        }),
    );
}

const CURRENT = '[aria-current]:not([aria-current="false"])';

/**
 * THE SEAT RULE: a seat is DECLARED (atlas G-4, arm b-ii; INBOUND O-102d). The run roves
 * a direct child only when it carries `DOCK_SEAT_ATTR`, which glass's seat primitives
 * (`<DockControl>`, `<DockTrigger>`) set and a consumer's own seat sets by hand. Every
 * other child is not the run's: it writes no `tabIndex` into it and claims no key pressed
 * inside it, so a plain button, a trigger, a `[role=button][tabindex]` handle, an input
 * pair or a composite (RadioGroup, ToggleGroup, a container holding one) keeps its
 * natural tab stop and its own arrows.
 *
 * Nothing is inferred from focusability. Reading seats off the tabbable selector took
 * atlas's filter trigger, gear, provenance handle, year range and dark toggle out of the
 * Tab order (written to −1 as non-stop seats), and no predicate over focusability can
 * tell a seat from a control that merely sits in the run.
 */
function isDeclaredSeat(child: HTMLElement): boolean {
    return child.hasAttribute(DOCK_SEAT_ATTR);
}

/** The seats the run roves, in document order. A seat the host makes `inert` takes no focus,
 *  so it holds no stop and the arrows pass over it. */
function declaredSeatsOf(run: HTMLElement): HTMLElement[] {
    return seatsOf(run).filter((seat) => isDeclaredSeat(seat) && !seat.hasAttribute("inert"));
}

/**
 * Glass's own `<DockSeparator>`, by the class it renders: a decorative divider that is
 * never a stop. Not any `role="separator"`: a consumer's focusable splitter
 * (`[role=separator][tabindex][aria-valuenow]`) is an undeclared child like any other.
 */
const DOCK_SEPARATOR = ".dock-separator";

/**
 * reka's FORM `<select>`, by the exact shape it renders: reka's `<Select>` with a `name`
 * inside a `<form>` puts a native `<select aria-hidden="true" tabindex="-1">` beside its
 * trigger for form submission, so a `DockTrigger for="select"` seated in a form puts it in
 * the run. It is in neither the accessibility tree nor the Tab sequence and holds no
 * control, so it is no toolbar member. Only this shape: an `aria-hidden` wrapper or
 * control that still holds a Tab stop is undeclared, and focusability is not read.
 */
const FORM_SELECT = 'select[aria-hidden="true"][tabindex="-1"]';

/** What ends a mouse or pen press on the run: its lift, or the engine ending it with no lift
 *  (a cancel; a drag, which WebKit starts on a link with neither). */
const PRESS_ENDS = ["pointerup", "pointercancel", "dragstart"] as const;

/** The element's border box on one axis, in its own layout px, to the fraction. */
function laidLength(el: HTMLElement, vertical: boolean): number {
    const style = getComputedStyle(el);
    const px = (value: string) => Number.parseFloat(value) || 0;
    const size = px(vertical ? style.height : style.width);
    if (style.boxSizing === "border-box") return size;
    return vertical
        ? size + px(style.paddingTop) + px(style.paddingBottom) + px(style.borderTopWidth) + px(style.borderBottomWidth)
        : size + px(style.paddingLeft) + px(style.paddingRight) + px(style.borderLeftWidth) + px(style.borderRightWidth);
}

/**
 * THE TOOLBAR CLAIM. `role="toolbar"` promises one stop with arrows across the run, so
 * the run makes it only when it has a declared seat and every child is one, glass's
 * `<DockSeparator>` (a toolbar holds separators, APG) and reka's form `<select>`
 * (`FORM_SELECT`) aside. A run with any other undeclared child claims no role: its declared seats still
 * rove, and the rest keep their own stops.
 */
function controlsOf(run: HTMLElement): number {
    return seatsOf(run).filter(
        (child) => !child.matches(DOCK_SEPARATOR) && !child.matches(FORM_SELECT),
    ).length;
}

function isToolbar(run: HTMLElement): boolean {
    const children = seatsOf(run).filter(
        (child) => !child.matches(DOCK_SEPARATOR) && !child.matches(FORM_SELECT),
    );
    return children.length > 0 && children.every(isDeclaredSeat);
}

export function useDockRun(options: UseDockRunOptions): UseDockRunReturn {
    const { runEl, statusEl, orientation, capsuleEl, carry } = options;

    /*
     * THE CAPSULE'S SEATS JOIN THE RUN'S. With `#capsule` authored, the roving set is the
     * run's declared seats, then the capsule's, in document order: one Tab stop for the
     * pair, and the arrows cross the gap between them. A folded dock's run and capsule
     * are inert, so their seats leave the set. A capsule seat is in no scroll port, so
     * nothing reaches for it.
     */
    function capsule(): HTMLElement | null {
        return capsuleEl?.value ?? null;
    }

    function rovingSet(run: HTMLElement): HTMLElement[] {
        const region = capsule();
        if (!region) return declaredSeatsOf(run);
        return [run, region].flatMap((el) => (el.hasAttribute("inert") ? [] : declaredSeatsOf(el)));
    }

    const toolbar = ref(false);
    const controls = ref(0);

    function vertical(): boolean {
        return orientation.value === "vertical";
    }

    function scrollPos(run: HTMLElement): number {
        return vertical() ? run.scrollTop : run.scrollLeft;
    }

    function writeScroll(run: HTMLElement, value: number): void {
        if (vertical()) run.scrollTop = value;
        else run.scrollLeft = value;
    }

    /** How far the glass has `seat` off its place on the scroll axis. */
    function offOf(run: HTMLElement, seat: HTMLElement): number {
        const holder = seatHolding(run, seat);
        const held = holder ? getComputedStyle(holder).getPropertyValue("translate").split(" ") : [];
        return Number.parseFloat(held[vertical() ? 1 : 0] ?? "") || 0;
    }

    /**
     * Where `seat` is laid on the scroll axis, `[start, end]` from the port's start, to the
     * fraction: its box as it stands, so a seat whose width is still changing (the exchange) is
     * read where it is this frame, less the translate it travels by (useDockGlass), over the run's
     * own scale, the box's length over its laid length.
     */
    function standsAt(run: HTMLElement, seat: HTMLElement): [number, number] {
        const v = vertical();
        const [port, box] = [run.getBoundingClientRect(), seat.getBoundingClientRect()];
        const laid = laidLength(run, v);
        const k = (laid > 0 ? (v ? port.height : port.width) / laid : 1) || 1;
        const off = offOf(run, seat);
        const [from, to] = v ? [box.top - port.top, box.bottom - port.top] : [box.left - port.left, box.right - port.left];
        return [from / k - off, to / k - off];
    }

    /** How much of the run shows along the scroll axis. */
    const portOf = (run: HTMLElement): number => (vertical() ? run.clientHeight : run.clientWidth);

    const engineMax = (run: HTMLElement): number =>
        vertical() ? run.scrollHeight - run.clientHeight : run.scrollWidth - run.clientWidth;

    /**
     * The run's range, `[lo, hi]`: how far its seats, as they are laid, pass its port. Right to
     * left, a horizontal run scrolls from 0 toward −max. The engine's own scroll length counts a
     * seat where it is drawn, on its way past the run's end, and keeps that for a frame after the
     * travel; it is taken only where it agrees with the seats to the layout's rounding.
     */
    function rangeOf(run: HTMLElement): [number, number] {
        const v = vertical();
        const port = portOf(run);
        let max = engineMax(run);
        const seats = seatsOf(run).filter((seat) => seat.getClientRects().length > 0);
        if (seats.length > 0) {
            const ends = [seats[0]!, seats.at(-1)!].flatMap((seat) => standsAt(run, seat));
            const laid = Math.max(0, Math.round(Math.max(...ends) - Math.min(...ends) + 2 * reserveOf(run)) - port);
            if (Math.abs(laid - max) > 2) max = laid;
        }
        return !v && getComputedStyle(run).direction === "rtl" ? [-max, 0] : [0, max];
    }

    /** How long that range is. */
    const lengthOf = (run: HTMLElement): number => rangeOf(run)[1] - rangeOf(run)[0];

    /**
     * The seat's extent on the scroll axis, `[start, end]`, in the run's coordinates,
     * from its layout box: the hover `scale` and the morph's `scale` never reach
     * `offset*`, so an engaged seat measures where it rests. A seat inside a layer
     * group has the group or its face as its offset parent, so the offsets (and each
     * intermediate parent's border) are summed up the chain until the run.
     */
    function extentOf(run: HTMLElement, seat: HTMLElement): [number, number] {
        let start = 0;
        for (let el: HTMLElement | null = seat; el && el !== run; ) {
            start += vertical() ? el.offsetTop : el.offsetLeft;
            const parent = el.offsetParent as HTMLElement | null;
            if (parent && parent !== run) start += vertical() ? parent.clientTop : parent.clientLeft;
            el = parent;
        }
        return [start, start + (vertical() ? seat.offsetHeight : seat.offsetWidth)];
    }

    /** Whether the run scrolls on its scroll axis (run.css). A run that clips without
     *  scrolling (`run="plain"`, a folded run) is no port: no offset can be written into it. */
    function isPort(run: HTMLElement): boolean {
        const style = getComputedStyle(run);
        const overflow = vertical() ? style.overflowY : style.overflowX;
        return overflow !== "visible" && overflow !== "clip";
    }

    /** The run's reserve: its leading padding on the scroll axis (run.css `--dock-run-reserve-*`). */
    function reserveOf(run: HTMLElement): number {
        const style = getComputedStyle(run);
        return Number.parseFloat(vertical() ? style.paddingBlockStart : style.paddingInlineStart) || 0;
    }

    /**
     * THE RUN'S REST ON `seat`, the one place it is worked out: the offset that puts the seat's
     * centre on the port's, where both are laid, clamped to the run's range. See the header.
     */
    function centreFor(run: HTMLElement, seat: HTMLElement): number {
        const v = vertical();
        const [lo, hi] = rangeOf(run);
        const now = scrollPos(run);
        const [start, end] = standsAt(run, seat);
        let to = now + (start + end - laidLength(run, v)) / 2;
        // An even whole-seat window rests its seats at their starts (run.css), a
        // pitch apart from the run's start, so the current seat rests in the nearer middle slot.
        if (run.dataset.runWindow === "even" && (v || seat.parentElement === run)) {
            const pitch = pitchOf(run);
            if (pitch > 0) {
                // A seat on its way is read to a fraction of a pixel, so a centred one is a whole pitch.
                const a = Math.floor((to + 0.5) / pitch) * pitch;
                // A window of an odd number of seats has a middle one, and the seat rests in it.
                const b = to - a < 1 ? a : a + pitch;
                to = Math.abs(a - now) <= Math.abs(b - now) ? a : b;
            }
        }
        return Math.min(Math.max(to, lo), hi);
    }

    /** The run's pitch: the distance between its first two seats' starts. */
    function pitchOf(run: HTMLElement): number {
        const seats = seatsOf(run);
        if (seats.length < 2) return 0;
        return Math.abs(extentOf(run, seats[1]!)[0] - extentOf(run, seats[0]!)[0]);
    }

    /**
     * True when `seat` is not FULLY inside the port. Reach fires on partial visibility,
     * not on absence: a seat cut by the peek is exactly the case the lattice creates on
     * purpose at every interior rest, and it is exactly the case a user cannot click.
     *
     * FULLY INSIDE means the seat's layout box lies inside the port LESS THE RUN'S
     * RESERVE on the scroll axis: the reserve is room for a seat's ink (its ring), never
     * room for the seat. The layout box, never the transformed rect: a seat's own press
     * scale is not reach.
     *
     * THE RESERVE COUNTS ONLY WHERE A RING PAINTS (`ring`). A seat pressed by pointer or
     * touch draws no ring, so it is occluded only when its own box is cut. A press on
     * fourier's theme seat, whole in the port but with its ring's room cut by the run's
     * end, reached for the ring and moved every seat in the dock.
     *
     * `pos` is the scroll offset to read the seat against: now, or where a running
     * glide lands.
     */
    function occluded(run: HTMLElement, seat: HTMLElement, ring = true, pos = scrollPos(run)): boolean {
        // A run that is no scroll port cuts no seat: a horizontal run whose seats all
        // show (run.css, A RUN WHOSE SEATS ALL SHOW IS NOT A SCROLL PORT).
        if (!isPort(run)) return false;
        const port = portOf(run);
        const reserve = ring ? reserveOf(run) : 0;
        const [start, end] = extentOf(run, seat);
        // Sub-pixel tolerance: the scroll offset can be fractional while `offset*` rounds
        // to whole pixels, and reaching for a seat that is flush within that would glide
        // by ~0px on every focus — motion with no cause. Half a pixel, never a whole one:
        // the reserve is the ring's own reach, so a seat a whole pixel into it has its
        // ring cut by that pixel.
        const slack = 0.5;
        return start < pos + reserve - slack || end > pos + port - reserve + slack;
    }

    /** The seat to name once the event that reached for it is over, and its timer. */
    let named: HTMLElement | null = null;
    let nameTimer = 0;

    /**
     * ONE PRESS SPEAKS ONCE, WITH THE NAME THE SEAT ENDS WITH. The reach runs before the
     * page's own handler, which may rename the seat (Play becomes Pause), and a press can
     * reach twice, on its focus and on its click. So the name waits for the task after the
     * event, when the page has answered and patched, and the last seat asked for is the one
     * named. A seat the page took away meanwhile is not named, though it fades where it stood
     * (useDockGlass.ts, `data-dock-leaving`).
     */
    function announce(seat: HTMLElement): void {
        named = seat;
        window.clearTimeout(nameTimer);
        nameTimer = window.setTimeout(() => {
            if (named?.isConnected && !named.hasAttribute("data-dock-leaving")) speak(named);
            named = null;
        });
    }

    function speak(seat: HTMLElement): void {
        const status = statusEl.value;
        if (!status) return;
        // The NAME is read, never written: an undeclared seat is named by its first
        // control, because naming is not roving.
        const target = isDeclaredSeat(seat)
            ? seat
            : (seat.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ?? seat);
        const name =
            target.getAttribute("aria-label") ??
            target.getAttribute("title") ??
            target.textContent?.trim();
        // An empty announcement is worse than none: it re-fires the live region with no
        // content, which some ATs read as a blank interruption.
        if (name) status.textContent = name;
    }

    /**
     * The glide owns the scroll offset while it runs. The run is a `mandatory` snap
     * container, and the engine snaps every scroll offset written into one, so a glide
     * written frame by frame landed as one jump to the next snap position, the frame it
     * passed the midpoint (fourier's theme seat: 4 px at 1440, 12 to 14 px at 390, in one
     * frame, both engines). Snapping is lifted for the glide and handed back where
     * it ends, on the snap position `centreFor` read, so the hand-back moves nothing
     * (`handBack`). It is lifted while the glass carries the seats too.
     */
    function holdSnap(run: HTMLElement | null, on: boolean): void {
        if (!run) return;
        if (on) run.style.setProperty("scroll-snap-type", "none");
        else run.style.removeProperty("scroll-snap-type");
    }

    const snapHeld = (run: HTMLElement): boolean => run.style.getPropertyValue("scroll-snap-type") !== "";

    /** Where the running glide lands, or null when none runs. */
    let glideTo: number | null = null;
    /** The seat the running glide centres. */
    let glideSeat: HTMLElement | null = null;
    /** The offset the run last saw at rest or in its own travel (the engine's focus
     *  scroll), and how far it could scroll then. */
    let seenPos = 0;
    let seenMax = 0;

    /** The offset the seats travel over while the glass carries them: written as they set out, and
     *  kept until they land. Null where none is: no travel, or a hand has the run. */
    let stand: number | null = null;

    /** The run's offset now, with no travel (the carrier's, or the composable's alone). */
    function place(run: HTMLElement, to: number): void {
        if (stand !== null) stand = to;
        if (carry) carry.seat(to);
        else writeScroll(run, to);
    }

    /** The same, and the reader sees it there. */
    function seatAt(run: HTMLElement, to: number): void {
        place(run, to);
        seenPos = to;
    }

    /** Drop the run's glide without touching the offset. */
    function dropGlide(): void {
        glideTo = null;
        glideSeat = null;
    }

    /** End the glide where it is. `hand` gives the snap back; a finger or a wheel that
     *  stopped it keeps the snap held until the run settles (`settle`). */
    function stopGlide(hand = true): void {
        carry?.halt();
        dropGlide();
        stand = null;
        if (hand) holdSnap(runEl.value, false);
    }

    /**
     * Carry the run until `seat` is centred. The carrier writes the
     * offset on the dock spring from where it paints, a retarget keeping its velocity for
     * one whole leg, and under reduced motion on the dock's short reduced clock
     * read in the run's own tree. 11.2.2's own spring loop and clock are gone.
     */
    function glideTowards(run: HTMLElement, seat: HTMLElement): void {
        // A glide to a seat other than the current one (a key's, a press's, the settle's)
        // leaves the run away from its current seat.
        strayed = seat !== currentSeatOf(run);
        settling = false;
        window.clearTimeout(settleTimer);
        glideSeat = seat;
        glideTo = centreFor(run, seat);
        holdSnap(run, true);
        const to = glideTo;
        const land = () => {
            if (glideSeat !== seat) return;
            dropGlide();
            seenPos = to;
            handBack(run);
        };
        if (carry?.over()) return;
        stand = null;
        if (carry) carry.aim(to, land);
        else {
            writeScroll(run, to);
            land();
        }
    }

    /** A glide under way goes on to where its seat now rests. */
    function aimAnew(run: HTMLElement): void {
        if (glideSeat && Math.abs(centreFor(run, glideSeat) - glideTo!) >= 0.5) glideTowards(run, glideSeat);
    }

    /** A reach asked while a finger or a button held the run, with its own terms: it runs
     *  when the hand lifts. */
    let deferred: { seat: HTMLElement; ring: boolean; always: boolean } | null = null;
    /** A finger on the run, and a mouse or pen button held down in it. */
    let touching = false;
    let pressing = false;
    const holding = (): boolean => touching || pressing;
    let touchFrom = 0;
    /** The reader moved the run away from its current seat (a swipe, a wheel, a key). */
    let strayed = false;

    /**
     * A wheel or a finger that stopped a glide leaves the run between rests with the snap
     * held, and the engine hands a held snap back off a rest by jumping to one. So once the
     * gesture's own travel is still for a beat, the run glides to the seat nearest its
     * centre and hands the snap back there.
     */
    let settling = false;
    let settleTimer = 0;
    /** The hand lifted without moving the run: it goes back to its current seat, once the click has had its turn. */
    let homing = false;
    /** A hand, a settle, a glide or the carrier owns the run's travel: it is not at rest. */
    const owned = (): boolean => holding() || settling || glideSeat !== null || !!carry?.travels();
    /** The glass carries the seats (useDockGlass.ts). It rested the run before they set out (`setOut`),
     *  and no other rest is read till they land. */
    const carried = (): boolean => !!runEl.value?.closest("[data-carried]");

    const SNAP_TARGETS =
        ":scope > *, :scope > .dock-layer-group .dock-face.is-active > .dock-face-content > *";

    /** A seat the run can rest on: laid out, with a snap position. */
    function restsOn(el: HTMLElement): boolean {
        return el.getClientRects().length > 0 && getComputedStyle(el).scrollSnapAlign !== "none";
    }

    /** Every seat the run can rest on, in document order. */
    const restsIn = (run: HTMLElement): HTMLElement[] => [...run.querySelectorAll<HTMLElement>(SNAP_TARGETS)].filter(restsOn);

    function nearestSeat(run: HTMLElement): HTMLElement | null {
        const pos = scrollPos(run);
        let best: HTMLElement | null = null;
        let gap = Infinity;
        for (const el of restsIn(run)) {
            const d = Math.abs(centreFor(run, el) - pos);
            if (d < gap) {
                gap = d;
                best = el;
            }
        }
        return best;
    }

    function settle(): void {
        const run = runEl.value;
        if (!run || !settling || holding() || !open) return;
        settling = false;
        const seat = nearestSeat(run);
        if (homing) centreCurrent(true);
        else if (seat && Math.abs(centreFor(run, seat) - scrollPos(run)) >= 0.5) glideTowards(run, seat);
        carry?.resume();
        handBack(run);
    }

    let handing = false;
    /**
     * The snap goes back to the engine once nothing holds it: not while the glass carries the seats,
     * since a seat's snap position is where it is drawn. The engine snaps in its own scroll length,
     * which it keeps from the seats' travel for a frame or more: given back then, the snap took the
     * run off its end. So it goes back in the first frame in which the engine reads the seats' own length.
     */
    function handBack(run: HTMLElement): void {
        if (handing || !snapHeld(run)) return;
        handing = true;
        const next = (frames: number): void =>
            void requestAnimationFrame(() =>
                window.setTimeout(() => {
                    const free = !carried() && !settling && !holding() && glideSeat === null;
                    const long = Math.abs(engineMax(run) - lengthOf(run)) > 2;
                    if (free && long && frames > 0 && run.isConnected) return next(frames - 1);
                    handing = false;
                    if (free) holdSnap(run, false);
                }),
            );
        next(120);
    }

    function settleSoon(): void {
        settling = true;
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(settle, 120);
    }

    /**
     * THE SEAT THE RUN RESTS ON, read for the hold once its travel has been still for a
     * beat, with its snap position. Several seats share the position at each end of the
     * run, and a narrower port can centre one that a wider port could not. So of the seats
     * that share it, the run rests on the current seat, unless the reader moved the run
     * away; or else on the seat that holds focus, which keeps its ring in view; or else on
     * the first of them at the run's start and the last at its far end, the seat that end
     * keeps whole. An engine can keep the offset in whole pixels, so the run rests on a
     * seat whose snap position lies within a pixel of it. A scroll that leaves the run
     * there (the hold's own write, an engine that kept the seat) changes nothing. One that
     * moves the run while the seat stays is travel, and the seat is read again once the run
     * is still; the carrier's own travel to the seat's new rest is not. One that moves the
     * run because the seat moved under it is the engine's re-snap after a layout change,
     * which can reach the run before the hold does.
     *
     * A focus can move between seats that share a position, and nothing travels: the seat
     * is read again after each focus and each press in the run too.
     *
     * The read waits while the run is owned, so it comes within a beat of a glide landing,
     * a press lifting or a settle ending. Each can end with no scroll: a press held through
     * the beat, a settle that finds the run on a seat, or a glide whose last frames an
     * engine that keeps the offset in whole pixels does not scroll for.
     */
    let resting: HTMLElement | null = null;
    let restAt = 0;
    let restTimer = 0;

    function readRest(): void {
        const run = runEl.value;
        if (!run || !open || !isPort(run)) return;
        if (owned() || carried()) {
            readRestSoon();
            return;
        }
        const pos = scrollPos(run);
        [seenPos, seenMax] = [pos, engineMax(run)];
        const max = lengthOf(run);
        const rests = (seat: HTMLElement | null): seat is HTMLElement =>
            seat !== null && Math.abs(centreFor(run, seat) - pos) < 1;
        let seat = homeSeatOf(run);
        if (!rests(seat)) seat = focusedSeatOf(run);
        if (!rests(seat)) seat = max >= 1 && Math.abs(pos) > max - 1 ? lastSeatOf(run) : nearestSeat(run);
        if (!rests(seat)) return;
        resting = seat;
        restAt = centreFor(run, seat);
    }

    function readRestSoon(): void {
        window.clearTimeout(restTimer);
        restTimer = window.setTimeout(readRest, 120);
    }

    /** The run travelled: its rest is read again once it is still. */
    function restSoon(): void {
        resting = null;
        readRestSoon();
    }

    /** The seat the run rests on, while the run can still rest on it. */
    const restingSeat = (): HTMLElement | null => (resting && restsOn(resting) ? resting : null);

    function onScroll(): void {
        const run = runEl.value;
        if (run && focusSeat && performance.now() - focusAt < 100 && engineScroll(run)) {
            const seat = focusSeat;
            focusSeat = null;
            // The focus named the seat; its scroll does not name it again.
            reach(seat, focusRing, false, true);
            return;
        }
        // Carried, the run stands where the glass rested it unless the reader has moved it since. An
        // engine's own scroll still under way (a wheel's in Chromium, its snap) goes on over a write, and
        // is read here before the frame paints.
        if (carried() && !owned()) {
            if (run && stand !== null && Math.abs(scrollPos(run) - stand) >= 1) place(run, stand);
            return;
        }
        // Every other scroll (the carrier's travel, a hand's, a wheel's) is where the run stands.
        const shown = seenPos;
        if (run && engineMax(run) === seenMax) seenPos = scrollPos(run);
        else if (run) {
            // The run's length changed, and the engine moved the offset by it (its snap; right to left,
            // its own glide): no reader has seen it there, and the glass is yet to carry the seats.
            seenMax = engineMax(run);
            readRestSoon();
        }
        const seat = restingSeat();
        const at = run && seat ? centreFor(run, seat) : NaN;
        if (run && Math.abs(at - scrollPos(run)) < 1) restAt = at;
        else if (glideSeat || !carry?.travels()) {
            if (Math.abs(at - restAt) >= 0.5 && hold()) seenPos = shown;
            else restSoon();
        }
        if (settling && !holding()) settleSoon();
    }

    /**
     * `ring`: a keyboard focus, whose ring needs the reserve in view. `always`: centre
     * the seat even when the port shows it whole (a key move, the current seat). `quiet`:
     * no announcement, for a move the user did not make in the dock.
     */
    function reach(seat: HTMLElement, ring = true, always = false, quiet = false): void {
        const run = runEl.value;
        if (!run) return;
        if (!quiet) announce(seat);
        // A run whose seats all show is not a scroll port (run.css), so it has
        // nothing to reach. Only the announcement above is reach's on a fitting run.
        if (run.closest(".glass-dock")?.hasAttribute("data-run-fits")) {
            stopGlide();
            return;
        }
        if (holding()) {
            // A press or a focus under the hand does not displace the seat the run is to go to.
            if (always || !deferred?.always) deferred = { seat, ring, always };
            return;
        }
        if (glideSeat === seat) return;
        // A press or a focus reaches only for a seat the port cuts. A glide still running
        // keeps its course when it lands with this seat in view, so it ends on the snap
        // position it set out for and hands the snap back there; with no glide, a seat in
        // view needs no travel.
        // [2026-11-23 · 11.1.2] ~~A seat in view stops a running glide~~: with the
        // snap held for the glide, a glide stopped mid-way handed the snap back off a snap
        // position, and the engine re-snapped in one frame.
        if (
            !always &&
            (glideTo !== null ? !occluded(run, seat, ring, glideTo) : !occluded(run, seat, ring))
        ) {
            return;
        }
        if (!isPort(run)) return;
        if (glideTo === null && Math.abs(centreFor(run, seat) - scrollPos(run)) < 0.5) return;
        glideTowards(run, seat);
    }

    /** The seat that holds the run's destination, or null: the first rendered `aria-current`,
     *  read only when the run centres. A current element a page hides with its own CSS is
     *  counted by the tab stop and skipped here, as in 11.2.2. */
    function currentSeatOf(run: HTMLElement): HTMLElement | null {
        for (const el of run.querySelectorAll<HTMLElement>(CURRENT)) {
            if (el.getClientRects().length === 0) continue;
            return seatHolding(run, el) ?? null;
        }
        return null;
    }

    /** The current seat, unless the reader moved the run away from it. */
    const homeSeatOf = (run: HTMLElement): HTMLElement | null => (strayed ? null : currentSeatOf(run));

    /** The seat the tree declares current, read with no box (the tab stop's predicate). */
    const declaredSeatOf = (run: HTMLElement) => seatsOf(run)[openIndexOf(seatsOf(run))] ?? null;

    /** The seat declared current when the run last centred, and the run's posture at its last
     *  read. */
    let declared: HTMLElement | null = null;
    let open = false;
    let painted = false;
    /** Whether the posture has been read once: a dock is placed as it mounts. */
    let placed = false;

    /** The run's first seat it rests on, in document order. */
    function firstSeatOf(run: HTMLElement): HTMLElement | null {
        return restsIn(run)[0] ?? null;
    }

    /** The run's last seat it rests on, in document order. */
    function lastSeatOf(run: HTMLElement): HTMLElement | null {
        return restsIn(run).at(-1) ?? null;
    }

    /** The seat the run rests on that holds focus, or null. */
    function focusedSeatOf(run: HTMLElement): HTMLElement | null {
        const focused = deepActive();
        return restsIn(run).find((seat) => seat.contains(focused)) ?? null;
    }

    /**
     * Centre the current seat. A run the dock shows glides; a run that was not painted
     * (an open from folded, the first frame) takes the offset at once, before it paints.
     * `opening`: the dock opens, and a run with no current seat opens on its first seat,
     * where the engine's own first snap would rest on whichever seat it met first. A
     * first seat longer than the port (one box holding a toolbar's controls) has no
     * centred rest: a run that was not painted opens at its start, and one shown stays.
     */
    function centreCurrent(glides: boolean, opening = false): void {
        const run = runEl.value;
        if (!run) return;
        const seat = currentSeatOf(run);
        declared = declaredSeatOf(run);
        strayed = false;
        // The run sets out for its new current seat, whose rest is read anew even where no
        // travel follows: the seat can share the snap position the run is already at.
        if (seat || opening) restSoon();
        if (!isPort(run)) return;
        let target = seat;
        if (!target && opening) {
            target = firstSeatOf(run);
            if (!target) return;
            const [start, end] = extentOf(run, target);
            if (end - start > portOf(run)) {
                if (!glides) {
                    dropGlide();
                    seatAt(run, 0);
                }
                return;
            }
        }
        if (!target) return;
        if (glides) {
            reach(target, false, true, true);
            return;
        }
        // The glass can have sent the seats to this rest already.
        dropGlide();
        seatAt(run, centreFor(run, target));
    }

    /**
     * The seat the run is to keep as its geometry changes: the one it rests on, while that leaves the
     * current seat whole. Otherwise the current seat, unless the reader moved the run away from it. A
     * side dock that opened rests on the seat in its middle, and its current one can stand at its edge.
     */
    function keptSeatOf(run: HTMLElement): HTMLElement | null {
        const [rest, home] = [restingSeat(), homeSeatOf(run)];
        return rest && !(home && occluded(run, home, false, centreFor(run, rest))) ? rest : home;
    }

    /**
     * THE HOLD. The run's geometry changed under a resting run: the seat it keeps comes
     * back to the centre at once, or the far end it rests at stays its end. Not while a hand, a
     * settle, a glide or the carrier owns the run, which goes to that seat's new rest itself, nor
     * while the glass carries the seats (`setOut`).
     * True when it held.
     */
    function hold(): boolean {
        const run = runEl.value;
        if (!run || !open || owned() || carried() || !isPort(run)) return false;
        const seat = keptSeatOf(run);
        if (!seat) return false;
        const to = centreFor(run, seat);
        if (seat === resting) restAt = to;
        // `seenPos` stays what the reader last saw: where the seats moved, the glass carries them
        // over this write in the same frame, and says so (`port.taken`).
        if (Math.abs(to - scrollPos(run)) >= 0.5) place(run, to);
        return true;
    }

    /**
     * THE SEATS SET OUT. The offset goes, once, where the run is to rest: on the seat a glide was on
     * its way to, or the one it keeps, or where the reader left it, within its range.
     * The seats' travel is the glide from there, so a glide and a settle end here. A hand keeps the run
     * where it is, and the run settles as it lifts.
     */
    function setOut(run: HTMLElement): void {
        holdSnap(run, true);
        const seat = glideSeat && restsOn(glideSeat) ? glideSeat : null;
        const port = isPort(run);
        dropGlide();
        window.clearTimeout(settleTimer);
        settling = holding();
        stand = null;
        if (settling || !port) return;
        const on = seat ?? keptSeatOf(run);
        const [lo, hi] = rangeOf(run);
        stand = on ? centreFor(run, on) : Math.min(Math.max(scrollPos(run), lo), hi);
        if (on) [resting, restAt] = [on, stand];
        place(run, stand);
    }

    /**
     * `aria-current` moved, or the seats changed: a new current seat comes to the centre.
     * The snap is held before the new layout is read: the engine re-snaps a `mandatory`
     * port on the layout a read forces, so a seat that changes width at once (an
     * auto-sized seat's exchange) would move the run in that frame. With no glide to run,
     * the snap goes back to the engine.
     */
    function followCurrent(): void {
        const run = runEl.value;
        if (!run || !open) return;
        if (declaredSeatOf(run) === declared) return;
        holdSnap(run, true);
        centreCurrent(true);
        handBack(run);
    }

    /**
     * The run's posture, from its classes. On the open the current seat centres. On the
     * fold the snap stays held, so the leaving run goes on to its seat as it fades (useDockGlass.ts);
     * the next open hands the snap back. A REOPENED RUN CENTRES ITS
     * CURRENT SEAT whatever the reader scrolled since, as the dock opens on where they
     * are; with no current seat it opens where the fold left it.
     */
    function readPosture(): void {
        const run = runEl.value;
        if (!run) return;
        const active = run.classList.contains("is-active");
        const shown = painted;
        painted = active || run.classList.contains("is-leaving");
        const stands = placed && !!run.closest("[data-stands]");
        placed = true;
        if (active === open) return;
        open = active;
        if (!active) {
            settling = false;
            window.clearTimeout(settleTimer);
            window.clearTimeout(restTimer);
            resting = null;
            stopGlide(false);
            return;
        }
        // Seats that come in over the run's offset are snapped where they are drawn: the snap waits for them.
        const first = firstSeatOf(run);
        holdSnap(run, !!first && Math.abs(offOf(run, first)) > 0.5);
        // A side dock opens from its chosen seat, which does not move: its run stays where the
        // fold left it, unless that hides the seat, and rests there, on the seat in its middle.
        const seat = stands ? currentSeatOf(run) : null;
        if (stands && !(seat && occluded(run, seat, false))) {
            declared = declaredSeatOf(run);
            strayed = false;
            resting = nearestSeat(run);
            if (resting) restAt = centreFor(run, resting);
            readRestSoon();
            return;
        }
        centreCurrent(shown, true);
    }

    /** A hand's first move on a run that travels: true where it stops. */
    function takeOver(run: HTMLElement): boolean {
        homing = false;
        if (!glideSeat && !snapHeld(run)) return false;
        settling = true;
        carry?.halt(true);
        dropGlide();
        stand = null;
        return true;
    }

    /** A hand on the run takes it over: a running glide stops where it is, with the snap
     *  held, so the run neither fights the hand nor jumps to a snap under it, and a held
     *  press is never carried out from under its pointer. */
    function grip(run: HTMLElement, press?: PointerEvent): void {
        const first = !holding();
        if (press) carry?.stand();
        if (takeOver(run)) {
            // A browser can round the offset the run stopped at, and a press at a seat's edge stays on its seat.
            const seat = press && seatHolding(run, press.target as Node);
            if (seat) {
                const box = seat.getBoundingClientRect();
                const [at, from, to] = vertical() ? [press.clientY, box.top, box.bottom] : [press.clientX, box.left, box.right];
                const by = Math.min(Math.max(at, from + 2), to - 2) - at;
                if (by) writeScroll(run, scrollPos(run) + by);
            }
        }
        // Read after the halt is written: the hand's start is where the run then shows.
        if (first) touchFrom = scrollPos(run);
    }

    /** The hand lifts: the platform takes the run's rest, and a reach asked meanwhile runs,
     *  unless the hand moved the run (its swipe owns the rest). A hand that stopped a glide
     *  settles the run once its travel is still. */
    function lift(run: HTMLElement): void {
        const asked = deferred;
        deferred = null;
        const moved = Math.abs(scrollPos(run) - touchFrom) >= 1;
        if (moved) strayed = true;
        if (asked && !moved) {
            if (asked.always) settling = false;
            reach(asked.seat, asked.ring, asked.always, true);
        }
        // A hand that stopped a glide and lifted without moving the run rests
        // it on the seat it reached (above) or on its current seat's rest, never on a third
        // seat; a swipe is the reader's scroll and settles on the nearest seat. The run stands till the
        // click has come: Chromium looks for what a tap hit without the travel a lift has just begun.
        homing = !moved && !!currentSeatOf(run);
        if (settling && !glideSeat) settleSoon();
        else {
            carry?.resume();
            handBack(run);
        }
    }

    function onTouchStart(): void {
        const run = runEl.value;
        if (!run) return;
        grip(run);
        touching = true;
    }

    /** The last finger on the run lifts. */
    function onTouchEnd(event: TouchEvent): void {
        const run = runEl.value;
        if (!run || !touching) return;
        if ([...event.touches].some((touch) => run.contains(touch.target as Node))) return;
        touching = false;
        if (!pressing) lift(run);
    }

    /**
     * A MOUSE OR PEN BUTTON HELD DOWN IN THE RUN holds it as a finger does, from the press
     * until the button lifts, or until the engine ends the press with no lift (a drag). A
     * glide begun elsewhere (a press on another seat, a key, the page's own `aria-current`)
     * no longer carries the pressed seat away before the click; the click reaches once the
     * button is up, after the release has been hit-tested, as a finger's tap does.
     */
    function onPointerDown(event: PointerEvent): void {
        const run = runEl.value;
        if (!run || event.button !== 0 || pressing) return;
        grip(run, event);
        // A finger holds it from its `touchstart`.
        if (event.pointerType === "touch") return;
        pressing = true;
        for (const type of PRESS_ENDS) window.addEventListener(type, onPressEnd, true);
    }

    function onPressEnd(): void {
        for (const type of PRESS_ENDS) window.removeEventListener(type, onPressEnd, true);
        if (!pressing) return;
        pressing = false;
        const run = runEl.value;
        if (run && !touching) lift(run);
    }

    /**
     * THE RUN'S WRITES, keyed by element, valued by the `tabindex` attribute the element
     * carried before the run's first write (null when it had none). Every `tabIndex` the
     * run sets goes through `writeStop`, so `release` can hand a child that stops being a
     * declared seat exactly the tab stop it had before the run touched it.
     */
    const authored = new WeakMap<HTMLElement, string | null>();

    function writeStop(seat: HTMLElement, value: 0 | -1): void {
        if (!authored.has(seat)) authored.set(seat, seat.getAttribute("tabindex"));
        seat.tabIndex = value;
    }

    function release(child: HTMLElement): void {
        if (!authored.has(child)) return;
        const original = authored.get(child) ?? null;
        authored.delete(child);
        if (original === null) child.removeAttribute("tabindex");
        else child.setAttribute("tabindex", original);
    }

    /**
     * ROVING TABINDEX. Exactly one seat is in the tab order; the rest are reachable by
     * arrow key. The RED this replaces was total — every focusable seat carried
     * `tabIndex 0` across all five docks (13/13, 9/9, 7/7, 5/5, 15/15) and `keydown`
     * was bound 0/0 — so tabbing through a route dock cost one stop per destination and
     * arrow keys did nothing, which is neither the toolbar pattern nor any other one.
     *
     * The stop follows the OPEN seat when there is one (returning to a dock puts focus
     * on where you are, not on where the list begins) and the first seat otherwise.
     */
    /**
     * The rows the keys rove. The run's own children are one row; the active
     * face of a layer group that is a direct child of the run is another, its seats the
     * face content's children. Each row has one Tab stop and its own arrows, and the
     * face's row is re-derived when the face changes.
     */
    function faceRows(run: HTMLElement): HTMLElement[] {
        return seatsOf(run)
            .filter((child) => child.matches(".dock-layer-group"))
            .map((group) => group.querySelector<HTMLElement>(":scope .dock-face.is-active > .dock-face-content"))
            .filter((row): row is HTMLElement => !!row);
    }

    function syncRow(row: HTMLElement): void {
        const seats = declaredSeatsOf(row);
        const claim = isToolbar(row);
        if (claim) {
            row.setAttribute("role", "toolbar");
            row.setAttribute("aria-orientation", vertical() ? "vertical" : "horizontal");
        } else if (row.getAttribute("role") === "toolbar") {
            row.removeAttribute("role");
            row.removeAttribute("aria-orientation");
        }
        rove(seats);
    }

    /** One stop in a set: a seat that already holds focus keeps it (re-seating it to the
     *  open seat mid-interaction would fight the user's own arrow keys), else the open
     *  seat, else the first. */
    function rove(seats: HTMLElement[]): void {
        if (seats.length === 0) return;
        const openIdx = openIndexOf(seats);
        // 11.2.2 row 2: the focused element read through open shadow roots.
        const focused = deepActive();
        const focusedIdx = seats.findIndex((seat) => seat.contains(focused));
        const stop = focusedIdx >= 0 ? focusedIdx : openIdx >= 0 ? openIdx : 0;
        seats.forEach((seat, idx) => writeStop(seat, idx === stop ? 0 : -1));
    }

    function syncRoving(): void {
        const run = runEl.value;
        if (!run) return;
        for (const row of faceRows(run)) syncRow(row);
        const region = capsule();
        toolbar.value = isToolbar(run) && (!region || isToolbar(region));
        controls.value = controlsOf(run);
        // A child the run wrote into and that has since dropped its declaration gets
        // its authored `tabindex` back: the run writes nothing into an undeclared child,
        // and that includes not leaving its own past write behind.
        for (const child of region ? [...seatsOf(run), ...seatsOf(region)] : seatsOf(run)) {
            if (!isDeclaredSeat(child)) release(child);
        }
        rove(rovingSet(run));
    }

    function moveTo(seats: HTMLElement[], idx: number): void {
        const seat = seats[idx];
        if (!seat) return;
        // Glide FIRST, focus second. `focus()` on an occluded child triggers the
        // engine's own scroll-into-view, which lands at the engine's anchor rather than
        // the lattice's and then fights the spring for the same scroll offset.
        // `preventScroll` refuses that, and reach owns the travel.
        if (!capsule()?.contains(seat)) reach(seat, true, true);
        seat.focus({ preventScroll: true });
    }

    /** Focus on a seat makes it its row's stop, whatever brought it there. */
    function onFocusin(event: FocusEvent): void {
        const run = runEl.value;
        if (!run) return;
        const on = (seat: HTMLElement) => seat.contains(event.target as Node);
        const seats = [...faceRows(run).map(declaredSeatsOf), rovingSet(run)].find((row) => row.some(on));
        if (seats) rove(seats);
    }

    function onKeydown(event: KeyboardEvent): void {
        const run = runEl.value;
        if (!run) return;
        // A key pressed inside an undeclared child belongs to that child: `from` stays
        // −1 for it and the handler returns before claiming the key.
        // R-13: a key inside a layer group's active face roves that face's row; any other
        // key roves the run's seats, with the capsule's after them.
        const row = faceRows(run).find((r) => r.contains(event.target as Node));
        const seats = row ? declaredSeatsOf(row) : rovingSet(run);
        if (seats.length === 0) return;
        const from = seats.findIndex((seat) => seat.contains(event.target as Node));
        if (from < 0) return;

        const [prev, next] = vertical()
            ? (["ArrowUp", "ArrowDown"] as const)
            : (["ArrowLeft", "ArrowRight"] as const);

        let to: number;
        switch (event.key) {
            case prev:
                to = from - 1;
                break;
            case next:
                to = from + 1;
                break;
            case "Home":
                to = 0;
                break;
            case "End":
                to = seats.length - 1;
                break;
            default:
                return;
        }
        // No wrap. A toolbar's ends are real: wrapping a route dock sends the user from
        // the last destination to the first on one keypress with no cue that it
        // happened, and the lattice's terminals are exactly where "flush = completeness"
        // is being taught by the cap.
        if (to < 0 || to >= seats.length) return;
        event.preventDefault();
        if (!row) moveTo(seats, to);
        else seats[to]!.focus({ preventScroll: true });
    }

    /**
     * The seat reach brings into view for an event on `target`: the nearest declared
     * seat inside the run that holds it, so a seat inside a layer group is reached by
     * its own box rather than by the group frame around it, and otherwise the run's
     * direct child that holds it.
     */
    function seatHolding(run: HTMLElement, target: Node): HTMLElement | undefined {
        const el = target instanceof Element ? target : target.parentElement;
        const declared = el?.closest<HTMLElement>(`[${DOCK_SEAT_ATTR}]`);
        if (declared && declared !== run && run.contains(declared)) return declared;
        return seatsOf(run).find((s) => s.contains(target));
    }

    /**
     * REACH ON ACTIVATION, in CAPTURE on the run's own subtree. Capture-phase on the
     * run — not a `DockContext` widening and not a public `seat` member — is the whole
     * mechanism: it is strictly fewer public bytes than the refused context member, it
     * needs no cooperation from the seats, and it works for a seat a consumer authored
     * five components deep.
     *
     * A focus the engine marks visible (a key's) reaches with its ring's room. The focus a held
     * button gives reaches for nothing and says nothing: the click does, and a press that leaves the
     * dock has none. Nor does the one a tap gives a run it stopped, which comes before its click.
     * [2026-12-07 · 11.2.2] ~~A focus reaches only when the engine marks it visible~~: a
     * script's focus after a press reached nothing; the held run now keeps the press.
     *
     * A dock inside a seat of this one names its own seats, so this run reaches for it and
     * stays quiet: for a press there, and for the focus that dock hands its folded face when
     * the press is on this one.
     */
    function onActivate(event: Event): void {
        const run = runEl.value;
        if (!run) return;
        readRestSoon();
        const focus = event.type === "focusin";
        const ring = focus && (event.target as Element).matches?.(":focus-visible") === true;
        if (focus && (pressing || (settling && homing && !ring))) return;
        const seat = seatHolding(run, event.target as Node);
        if (!seat) return;
        if (event.type === "focusin") {
            focusSeat = seat;
            focusRing = ring;
            focusAt = performance.now();
            engineScroll(run);
        }
        const dock = event.composedPath().find((el) => el instanceof Element && el.matches(".glass-dock"));
        reach(seat, ring, false, dock !== run.closest(".glass-dock"));
    }

    /**
     * THE ENGINE'S FOCUS SCROLL IS A RETARGET. A focus that moves onto a seat
     * the port hides scrolls the run in the engine, in one frame, before script answers
     * (Chromium); that is a write the carrier did not make. Read at the focus and at the
     * scroll it sends, it is taken back to where the run stood, and the reach the focus
     * asks glides from there.
     */
    let focusSeat: HTMLElement | null = null;
    let focusRing = false;
    let focusAt = -Infinity;
    function engineScroll(run: HTMLElement): boolean {
        if (glideSeat || holding() || settling || !open || !isPort(run)) return false;
        if (Math.abs(scrollPos(run) - seenPos) <= 0.5) return false;
        seatAt(run, seenPos);
        return true;
    }

    /**
     * WHEEL CONTAINMENT AT THE ENDS [atlas U/B7, R-INTERACT §7]. The run's
     * `overscroll-behavior-<axis>: contain` (run.css) keeps a wheel that reaches the
     * run's end from scrolling the page in Chromium. Firefox honours it only inside one wheel transaction: once the run sits at
     * its end and the transaction lapses (about 1.5 s), Firefox picks the next scroller
     * that can move, and the page behind the dock scrolls (measured: 10 of 20 wheel steps
     * scrolled the page 600 px at 1440 and 390). The platform cannot express "contain
     * across transactions", so the run declines the wheel itself, on its own axis, only
     * while it is a real scroller and only at the end the wheel pushes against. Mid-run
     * wheels are untouched, so native momentum and the mandatory snap still own the glide.
     */
    function onWheel(event: WheelEvent): void {
        const run = runEl.value;
        if (!run || event.ctrlKey) return;
        const delta = vertical() ? event.deltaY : event.deltaX;
        if (delta === 0) return;
        // Right to left a wheel's positive delta still moves the run toward the larger offset.
        const [lo, hi] = rangeOf(run);
        if (lo === hi) return;
        // A wheel on the run's own axis takes it over from a glide: the glide stops where it
        // is, the wheel travels, and the run settles on a seat once it is still.
        if (takeOver(run)) settleSoon();
        const pos = scrollPos(run);
        if ((delta > 0 && pos >= hi - 0.5) || (delta < 0 && pos <= lo + 0.5)) event.preventDefault();
        else strayed = true;
    }

    let mo: MutationObserver | null = null;
    let posture: MutationObserver | null = null;
    let firstFrame = 0;
    let sizes: ResizeObserver | null = null;
    let sized = false;
    /** What `sizes` observes besides the run: its seats, and the current seat wherever it
     *  stands. A seat that changes length moves every seat after it. */
    let watched: HTMLElement[] = [];
    let geometry: MutationObserver | null = null;
    /** The run's reading the measure last wrote on the root, and its fit flag. */
    let reading = "";

    function watchSeats(run: HTMLElement): void {
        if (!sizes) return;
        const seat = currentSeatOf(run);
        const now = seatsOf(run);
        if (seat && !now.includes(seat)) now.push(seat);
        for (const el of watched) if (!now.includes(el)) sizes.unobserve(el);
        for (const el of now) if (!watched.includes(el)) sizes.observe(el);
        watched = now;
    }

    let again = 0;
    /** The seats have changed, and a seat may have changed them inside an observer's delivery (a
     *  strip that folds). A box whose size is news then, and that is no deeper than that seat,
     *  waits for the next frame and raises the browser's "ResizeObserver loop" error, so nothing
     *  is watched from here until a task of its own. */
    function watchAgain(run: HTMLElement): void {
        if (!sizes) return;
        sizes.disconnect();
        watched = [];
        // A strip that folds as the page loads changes the seats before the first delivery.
        if (!sized) {
            sized = true;
            readPosture();
        }
        window.clearTimeout(again);
        again = window.setTimeout(() => {
            sizes?.observe(run);
            watchSeats(run);
        });
    }

    /** The measure wrote the run's reading or flipped its fit flag: the hold. */
    function onGeometry(): void {
        const root = runEl.value?.closest<HTMLElement>(".glass-dock");
        if (!root) return;
        const now = dockRunReadingOf(root);
        if (now === reading) return;
        reading = now;
        hold();
    }

    function feedsRun(run: HTMLElement, record: MutationRecord): boolean {
        if (record.type !== "attributes") return true;
        if (["aria-current", DOCK_SEAT_ATTR, "inert"].includes(record.attributeName!))
            return true;
        const target = record.target as HTMLElement;
        // R-13: a layer group's face changing re-derives that row's stop.
        if (record.attributeName === "class") return target.classList.contains("dock-face");
        return !isDeclaredSeat(target) && (target.parentElement === run || seatsOf(run).includes(target));
    }

    let capsuleMo: MutationObserver | null = null;

    /** The capsule region's keys and seat set: bound while it is rendered. */
    function watchCapsule(region: HTMLElement | null, was: HTMLElement | null): void {
        was?.removeEventListener("keydown", onKeydown);
        was?.removeEventListener("focusin", onFocusin);
        capsuleMo?.disconnect();
        capsuleMo = null;
        if (!region) return;
        region.addEventListener("keydown", onKeydown);
        region.addEventListener("focusin", onFocusin);
        capsuleMo = new MutationObserver((records) => {
            if (records.some((record) => feedsRun(region, record))) syncRoving();
        });
        capsuleMo.observe(region, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["aria-current", DOCK_SEAT_ATTR, "inert", "aria-hidden", "tabindex"],
        });
        syncRoving();
    }

    if (capsuleEl) watch(capsuleEl, watchCapsule, { flush: "post" });

    onMounted(() => {
        const run = runEl.value;
        if (!run) return;
        run.addEventListener("keydown", onKeydown);
        run.addEventListener("focusin", onFocusin);
        run.addEventListener("wheel", onWheel, { passive: false });
        run.addEventListener("click", onActivate, { capture: true });
        run.addEventListener("focusin", onActivate, { capture: true });
        run.addEventListener("touchstart", onTouchStart, { passive: true });
        run.addEventListener("pointerdown", onPointerDown, { passive: true });
        run.addEventListener("scroll", onScroll, { passive: true });
        run.addEventListener("touchend", onTouchEnd, { passive: true });
        run.addEventListener("touchcancel", onTouchEnd, { passive: true });
        syncRoving();
        // The run's posture is its classes (GlassDock.vue): read after the patch that
        // opens or folds the dock and its arm, before the frame paints.
        posture = new MutationObserver(readPosture);
        posture.observe(run, { attributes: true, attributeFilter: ["class"] });
        // An open dock's first centring waits for the first frame's layout, so the mount
        // task forces none: an observer made in the first frame is told after the
        // measure's (made at mount), which writes the run's reading, and before the
        // first paint. Its later deliveries are the run's port and a seat changing
        // length: the hold.
        firstFrame = requestAnimationFrame(() => {
            firstFrame = 0;
            if (typeof ResizeObserver === "undefined") {
                readPosture();
                return;
            }
            sizes = new ResizeObserver(() => {
                if (sized) {
                    // Where a seat's length changed they set out from where they are drawn for their new
                    // places. Any other change is the port's.
                    if (!carry?.over(true) && !hold()) aimAnew(run);
                    return;
                }
                sized = true;
                readPosture();
            });
            sizes.observe(run);
            watchSeats(run);
        });
        // The measure writes the run's reading on the dock's root inside its own observer's delivery, after this frame's layout; a
        // record of it is read in that delivery's microtask, before the paint.
        const root = run.closest<HTMLElement>(".glass-dock");
        if (root && typeof MutationObserver !== "undefined") {
            geometry = new MutationObserver(onGeometry);
            geometry.observe(root, { attributes: true, attributeFilter: DOCK_RUN_READING_ATTRS });
        }
        // The seat set is consumer content: it changes when a route list changes, when a
        // face swaps, when `aria-current` moves, when a child declares itself a seat, and
        // when a direct child's `aria-hidden` or `tabindex` moves it into or out of the
        // `FORM_SELECT` shape the toolbar claim waives. Re-derive the tab stop and the
        // claim on those, and on nothing else: a scroll or a resize changes neither. A
        // `tabindex` record on a declared seat is the run's own write and one deeper in the
        // tree is a seat's interior; neither feeds the claim, and reacting to the first
        // would loop. A record that moves `aria-current` or the seats brings the new
        // current seat to the centre (`followCurrent`).
        mo = new MutationObserver((records) => {
            if (records.some((record) => feedsRun(run, record))) syncRoving();
            const swapped = records.some((r) => r.type === "childList" && !isMarkRecord(r));
            if (swapped || records.some((r) => r.attributeName === "aria-current")) {
                followCurrent();
                (swapped ? watchAgain : watchSeats)(run);
            }
        });
        mo.observe(run, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["aria-current", DOCK_SEAT_ATTR, "inert", "aria-hidden", "tabindex", "class"],
        });
    });

    onUnmounted(() => {
        const run = runEl.value;
        run?.removeEventListener("keydown", onKeydown);
        run?.removeEventListener("focusin", onFocusin);
        run?.removeEventListener("wheel", onWheel);
        run?.removeEventListener("click", onActivate, { capture: true });
        run?.removeEventListener("focusin", onActivate, { capture: true });
        run?.removeEventListener("touchstart", onTouchStart);
        run?.removeEventListener("pointerdown", onPointerDown);
        for (const type of PRESS_ENDS) window.removeEventListener(type, onPressEnd, true);
        run?.removeEventListener("scroll", onScroll);
        window.clearTimeout(settleTimer);
        window.clearTimeout(restTimer);
        window.clearTimeout(nameTimer);
        window.clearTimeout(again);
        run?.removeEventListener("touchend", onTouchEnd);
        run?.removeEventListener("touchcancel", onTouchEnd);
        cancelAnimationFrame(firstFrame);
        sizes?.disconnect();
        geometry?.disconnect();
        mo?.disconnect();
        posture?.disconnect();
        if (capsuleEl) watchCapsule(null, capsule());
        stopGlide();
    });

    // A vertical dock and a horizontal one take different arrow pairs and different
    // scroll axes; a dock that flips orientation re-derives its stop rather than keeping
    // a tab order that now reads across the wrong axis.
    watch(orientation, () => syncRoving());

    const port: DockPort = {
        shown: () => seenPos,
        rest: (sets) => {
            const run = runEl.value;
            if (!run || !open) return;
            if (sets) return setOut(run);
            stand = null;
            // A glide to a seat that left ends, and the run goes back to the seat it is to hold.
            if (glideSeat && !restsOn(glideSeat)) stopGlide(false);
            aimAnew(run);
            const held = hold();
            // Landed, the run hands the snap back on its rest, or goes to the nearest.
            if (owned() || carried() || !snapHeld(run)) return;
            if (held) handBack(run);
            else settleSoon();
        },
        taken: () => {
            if (runEl.value) seenPos = scrollPos(runEl.value);
        },
        further: () => {
            const run = runEl.value;
            const seat = run && (currentSeatOf(run) ?? firstSeatOf(run));
            if (!seat || !isPort(run)) return 0;
            const [to, [lo, hi]] = [centreFor(run, seat), rangeOf(run)];
            const ends = [hi - to, lo - to];
            const way = (lo < 0 ? ends.reverse() : ends).find((x) => Math.abs(x) >= 1) ?? 0;
            const port = portOf(run);
            return Math.max(-port, Math.min(port, way));
        },
    };
    return { reach, syncRoving, toolbar, controls, port };
}
