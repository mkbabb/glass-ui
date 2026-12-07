// The dock RUN — reach, roving tabindex, and the live-region announcement.
//
// [2026-08-24 · BK #47 W3 LATTICE + W6 REACH/KEYBOARD] One composable owns the three
// behaviours that read the run's seats: where a seat rests, which seat holds the tab
// stop, and what the user is told when the dock moves under them.
//
// WHAT IS *NOT* HERE, and why that is the point. No flick projector, no detent table,
// no item census, no bias filter, no rubber band, no per-detent damping. The run is a
// native snap scroller (`scroll-snap-type: mandatory` + `scroll-padding: P/2`,
// run.css) so the platform owns momentum and rest, and a JS gesture owner cannot
// coexist with it — `touchmove` is non-cancelable once native scroll begins, so
// claiming the gesture means `touch-action: none`, which un-scrollers the run and
// takes reach and `overscroll-behavior` with it. What remains for JS is exactly the
// part the platform has no opinion about: WHICH seat to bring into view, and when.
//
// THE ANCHOR. A seat rests where the platform's own snap puts it: its start on the
// scroll axis, measured from the seat's LAYOUT box (`offsetLeft`/`offsetTop`, summed up
// the offset-parent chain to the run, which is positioned, so the offset is in the
// run's scroll coordinates), less the run's `scroll-padding` start (`P/2` plus the
// run's reserve, run.css), clamped to [0, scrollMax]. A label-wide tab or the open seat is
// wider than one pitch, so the seat's measured start, not `i·P`, is the start the snap
// reads. The clamp makes the terminals flush (0 and scrollMax): completeness at the
// ends, peek in the middle.

import { onMounted, onUnmounted, ref, watch, type ComputedRef, type Ref } from "vue";

import { FOCUSABLE_SELECTOR } from "../../_shared/focus";
import { DOCK_SEAT_ATTR, DOCK_SPRING } from "../constants";
import { useDockSpring } from "./useDockSpring";
import { isRunSeat } from "./useDockRunMark";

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
}

export interface UseDockRunReturn {
    /**
     * Bring `seat` fully into view at its lattice anchor, on the DOCK spring. Exposed
     * so a consumer driving selection programmatically reaches the same anchor the
     * pointer and keyboard paths do — one reach, three callers.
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
     * aside. W-I.8 R-12: a controls dock with one control never folds, and it reads the
     * count here, never off the DOM.
     */
    controls: Readonly<Ref<number>>;
    /**
     * W-I.8 R-5: where the run's scroll offset rests after a content change, read on the
     * new layout from the offset `from`: the open seat's anchor when that seat is not
     * fully in view, else `from` clamped to the run's range. Null when the run does not
     * scroll on its axis.
     */
    restingScroll: (from: number) => number | null;
    /** Stops a reach's glide (the carrier owns the offset while it travels). */
    halt: () => void;
}

/**
 * The run's SEATS — its direct element children, in document order. Direct children
 * only: a seat is a lattice cell, and a focusable descendant *inside* one (a menu item
 * in an open popover, an input in the search slot) is not a second seat. Taking
 * `querySelectorAll` here would put the tab stop inside a seat that the snap never
 * aligns. The run's mark is its one child that is not a seat (`isRunSeat`).
 */
function seatsOf(run: HTMLElement): HTMLElement[] {
    // A control the host removed that the carrier holds while it fades (W-I.8 R-3) is not
    // a seat: it is inert, out of flow and gone at the landing.
    return Array.from(run.children).filter(
        (child): child is HTMLElement =>
            child instanceof HTMLElement && !child.hasAttribute("data-dock-leaving") && isRunSeat(child),
    );
}

/**
 * The OPEN seat's index, or −1. The open seat is the selected destination, and the one
 * thing every expression of "selected" in this tree agrees on is `aria-current` — which
 * `RouterLink` sets natively and which GF-DOCK ratifies over `role="tab"` for a dock
 * whose seats are routes. Read as a NEGATION of the false poles so any truthy token
 * (`"page"`, `"true"`, `"step"`) counts.
 */
function openIndexOf(seats: HTMLElement[]): number {
    return seats.findIndex((seat) => {
        const marked = seat.matches("[aria-current]")
            ? seat
            : seat.querySelector("[aria-current]");
        const current = marked?.getAttribute("aria-current");
        return current != null && current !== "false";
    });
}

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

/** The seats the run roves, in document order. */
function declaredSeatsOf(run: HTMLElement): HTMLElement[] {
    return seatsOf(run).filter(isDeclaredSeat);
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
    const { runEl, statusEl, orientation, capsuleEl } = options;

    /*
     * THE CAPSULE'S SEATS JOIN THE RUN'S. With `#capsule` authored, the roving set is the
     * run's declared seats, then the capsule's, in document order: one Tab stop for the
     * pair, and the arrows cross the gap between them. A folded dock's run is inert, so
     * its seats leave the set and the stop stands among the capsule's. A capsule seat is
     * in no scroll port, so nothing reaches for it.
     */
    function capsule(): HTMLElement | null {
        return capsuleEl?.value ?? null;
    }

    function rovingSet(run: HTMLElement): HTMLElement[] {
        const region = capsule();
        if (!region) return declaredSeatsOf(run);
        const live = run.hasAttribute("inert") ? [] : declaredSeatsOf(run);
        return [...live, ...declaredSeatsOf(region)];
    }

    // ONE spring for every glide. A second reach that arrives mid-glide RE-TARGETS this
    // spring from its live (value, velocity) rather than racing a second episode — the
    // interruptible-physics continuity, and the reason a fast tab-through reads as one
    // continuous travel instead of a stutter of restarts.
    const toolbar = ref(false);
    const controls = ref(0);

    const glide = useDockSpring({
        response: DOCK_SPRING.response,
        dampingFraction: DOCK_SPRING.dampingFraction,
    });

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

    function scrollMax(run: HTMLElement): number {
        return vertical()
            ? run.scrollHeight - run.clientHeight
            : run.scrollWidth - run.clientWidth;
    }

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

    /** Whether the run clips and scrolls on its scroll axis (run.css). */
    function isPort(run: HTMLElement): boolean {
        const style = getComputedStyle(run);
        return (vertical() ? style.overflowY : style.overflowX) !== "visible";
    }

    /** The run's reserve: its leading padding on the scroll axis (run.css `--dock-run-reserve-*`). */
    function reserveOf(run: HTMLElement): number {
        const style = getComputedStyle(run);
        return Number.parseFloat(vertical() ? style.paddingBlockStart : style.paddingInlineStart) || 0;
    }

    /** The snap position of `seat`, clamped to the run's terminals. See the header. */
    function anchorFor(run: HTMLElement, seat: HTMLElement): number {
        const style = getComputedStyle(run);
        const padding =
            Number.parseFloat(vertical() ? style.scrollPaddingBlockStart : style.scrollPaddingInlineStart) || 0;
        const [start] = extentOf(run, seat);
        return Math.min(Math.max(start - padding, 0), scrollMax(run));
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
        const port = vertical() ? run.clientHeight : run.clientWidth;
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

    function restingScroll(from: number): number | null {
        const run = runEl.value;
        if (!run) return null;
        const max = scrollMax(run);
        if (max <= 0.5) return null;
        const clamped = Math.min(Math.max(from, 0), max);
        const seats = declaredSeatsOf(run);
        const open = seats[openIndexOf(seats)];
        if (!open) return clamped;
        const port = vertical() ? run.clientHeight : run.clientWidth;
        const reserve = reserveOf(run);
        const [start, end] = extentOf(run, open);
        const inView = start >= clamped + reserve - 0.5 && end <= clamped + port - reserve + 0.5;
        return inView ? clamped : anchorFor(run, open);
    }

    function announce(seat: HTMLElement): void {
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
     * it ends, on the snap position `anchorFor` read, so the hand-back moves nothing.
     */
    function holdSnap(run: HTMLElement | null, on: boolean): void {
        if (!run) return;
        if (on) run.style.setProperty("scroll-snap-type", "none");
        else run.style.removeProperty("scroll-snap-type");
    }

    /** Where the running glide lands, or null when none runs. */
    let glideTo: number | null = null;

    function stopGlide(): void {
        glide.dispose();
        glideTo = null;
        holdSnap(runEl.value, false);
    }

    function reach(seat: HTMLElement, ring = true): void {
        const run = runEl.value;
        if (!run) return;
        announce(seat);
        // W-I.8 RU-52: a run whose seats all show is not a scroll port (run.css), so it has
        // nothing to reach. Only the announcement above is reach's on a fitting run.
        if (run.closest(".glass-dock")?.hasAttribute("data-run-fits")) {
            stopGlide();
            return;
        }
        // The latest reach owns the travel, and a reach that needs none leaves it alone. A
        // glide still running keeps its course when it lands with this seat in view, so it
        // ends on the snap position it set out for and hands the snap back there; with no
        // glide, a seat in view needs no travel. A glide that would leave this seat out of
        // view (the engine's own focus scroll can bring it into view before `focusin`) is
        // taken over by this reach.
        // [2026-11-23 · 11.1.2] ~~A seat in view stops a running glide~~: with the
        // snap held for the glide, a glide stopped mid-way handed the snap back off a snap
        // position, and the engine re-snapped in one frame.
        if (glideTo !== null ? !occluded(run, seat, ring, glideTo) : !occluded(run, seat, ring)) {
            return;
        }
        const from = scrollPos(run);
        const to = anchorFor(run, seat);
        if (Math.abs(to - from) < 1) {
            stopGlide();
            return;
        }
        glideTo = to;
        holdSnap(run, true);
        // The spring writes a 0→1 progress; the position is the lerp. `useDockSpring` is
        // armed `respectReducedMotion: true`, so under `reduce` this JUMPS in one frame
        // — the destination is identical, only the travel is removed.
        glide.playTo(0, 1, {
            onFrame: (t) => {
                const el = runEl.value;
                if (el) writeScroll(el, from + (to - from) * t);
            },
            onSettle: () => {
                glideTo = null;
                holdSnap(runEl.value, false);
            },
        });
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
     * W-I.8 R-13: the rows the keys rove. The run's own children are one row; the active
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
        if (seats.length === 0) return;
        const openIdx = openIndexOf(seats);
        const focusedIdx = seats.findIndex((seat) => seat.contains(document.activeElement));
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
        const seats = rovingSet(run);
        if (seats.length === 0) return;
        const openIdx = openIndexOf(seats);
        // A seat that already holds focus keeps the stop — re-seating it to the open
        // seat mid-interaction would fight the user's own arrow keys.
        const focusedIdx = seats.findIndex((seat) => seat.contains(document.activeElement));
        const stop = focusedIdx >= 0 ? focusedIdx : openIdx >= 0 ? openIdx : 0;
        seats.forEach((seat, idx) => {
            writeStop(seat, idx === stop ? 0 : -1);
        });
    }

    function moveTo(seats: HTMLElement[], idx: number): void {
        const seat = seats[idx];
        if (!seat) return;
        // Glide FIRST, focus second. `focus()` on an occluded child triggers the
        // engine's own scroll-into-view, which lands at the engine's anchor rather than
        // the lattice's and then fights the spring for the same scroll offset.
        // `preventScroll` refuses that, and reach owns the travel.
        if (!capsule()?.contains(seat)) reach(seat);
        writeStop(seat, 0);
        seat.focus({ preventScroll: true });
        syncRoving();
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
        else {
            writeStop(seats[to]!, 0);
            seats[to]!.focus({ preventScroll: true });
            syncRow(row);
        }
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
     */
    function onActivate(event: Event): void {
        const run = runEl.value;
        if (!run) return;
        const seat = seatHolding(run, event.target as Node);
        // A ring paints only for a focus the engine marks visible (a key's); a click,
        // a tap and a pointer's focus draw none.
        const ring = event.type === "focusin" && (event.target as Element).matches?.(":focus-visible") === true;
        if (seat) reach(seat, ring);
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
        const vertical = orientation.value === "vertical";
        const delta = vertical ? event.deltaY : event.deltaX;
        if (delta === 0) return;
        const pos = vertical ? run.scrollTop : run.scrollLeft;
        const max = vertical
            ? run.scrollHeight - run.clientHeight
            : run.scrollWidth - run.clientWidth;
        if (max <= 0) return;
        if ((delta > 0 && pos >= max - 0.5) || (delta < 0 && pos <= 0.5)) event.preventDefault();
    }

    let mo: MutationObserver | null = null;

    function feedsRun(run: HTMLElement, record: MutationRecord): boolean {
        if (record.type !== "attributes") return true;
        if (record.attributeName === "aria-current" || record.attributeName === DOCK_SEAT_ATTR)
            return true;
        const target = record.target as HTMLElement;
        // R-13: a layer group's face changing re-derives that row's stop.
        if (record.attributeName === "class") return target.classList.contains("dock-face");
        return target.parentElement === run && !isDeclaredSeat(target);
    }

    let capsuleMo: MutationObserver | null = null;

    /** The capsule region's keys and seat set: bound while it is rendered. */
    function watchCapsule(region: HTMLElement | null, was: HTMLElement | null): void {
        was?.removeEventListener("keydown", onKeydown);
        capsuleMo?.disconnect();
        capsuleMo = null;
        if (!region) return;
        region.addEventListener("keydown", onKeydown);
        capsuleMo = new MutationObserver((records) => {
            if (records.some((record) => feedsRun(region, record))) syncRoving();
        });
        capsuleMo.observe(region, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["aria-current", DOCK_SEAT_ATTR, "aria-hidden", "tabindex"],
        });
        syncRoving();
    }

    if (capsuleEl) watch(capsuleEl, watchCapsule, { flush: "post" });

    onMounted(() => {
        const run = runEl.value;
        if (!run) return;
        run.addEventListener("keydown", onKeydown);
        run.addEventListener("wheel", onWheel, { passive: false });
        run.addEventListener("click", onActivate, { capture: true });
        run.addEventListener("focusin", onActivate, { capture: true });
        syncRoving();
        // The seat set is consumer content: it changes when a route list changes, when a
        // face swaps, when `aria-current` moves, when a child declares itself a seat, and
        // when a direct child's `aria-hidden` or `tabindex` moves it into or out of the
        // `FORM_SELECT` shape the toolbar claim waives. Re-derive the tab stop and the
        // claim on those, and on nothing else: no scroll listener, no resize observer,
        // because reach reads the seat's layout box when it fires and holds nothing
        // between reaches. A `tabindex` record on a declared seat is the run's own write and
        // one deeper in the tree is a seat's interior; neither feeds the claim, and
        // reacting to the first would loop.
        mo = new MutationObserver((records) => {
            if (records.some((record) => feedsRun(run, record))) syncRoving();
        });
        mo.observe(run, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["aria-current", DOCK_SEAT_ATTR, "aria-hidden", "tabindex", "class"],
        });
    });

    onUnmounted(() => {
        const run = runEl.value;
        run?.removeEventListener("keydown", onKeydown);
        run?.removeEventListener("wheel", onWheel);
        run?.removeEventListener("click", onActivate, { capture: true });
        run?.removeEventListener("focusin", onActivate, { capture: true });
        mo?.disconnect();
        if (capsuleEl) watchCapsule(null, capsule());
        stopGlide();
    });

    // A vertical dock and a horizontal one take different arrow pairs and different
    // scroll axes; a dock that flips orientation re-derives its stop rather than keeping
    // a tab order that now reads across the wrong axis.
    watch(orientation, () => syncRoving());

    return { reach, syncRoving, toolbar, controls, restingScroll, halt: stopGlide };
}
