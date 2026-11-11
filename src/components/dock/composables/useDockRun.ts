// The dock RUN — reach, roving tabindex, and the live-region announcement.
//
// [2026-08-24 · BK #47 W3 LATTICE + W6 REACH/KEYBOARD] One composable owns the three
// behaviours the lattice makes closed-form, because all three are the same arithmetic
// read three ways: where a seat rests, which seat holds the tab stop, and what the
// user is told when the dock moves under them.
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
// THE ANCHOR. Seat i (1-based) rests at
//
//     (i−1)·P + [openIdx < i]·(m−1)·P − P/2      clamped to [0, scrollMax]
//
// P = `--dock-pitch`, m = `--dock-open-pitches`. The first term is the lattice; the
// second is the open seat's extra (m−1) pitches pushing every LATER seat along — drop
// it and reach is wrong for every seat after the open one, which is the mutation that
// bites G-DOCK-REACH. The −P/2 term is the modular correction: with `scroll-padding:
// P/2` an interior rest is ≡ P/2 (mod P), so the anchor computed WITHOUT it is not a
// snap position and the engine drags the glide off it the moment it settles.
//
// The clamp is what makes the terminals flush (0 and scrollMax, ≡ 0 mod P by
// definition) rather than half-peeked — completeness at the ends, peek in the middle.

import { onMounted, onUnmounted, ref, watch, type ComputedRef, type Ref } from "vue";

import { FOCUSABLE_SELECTOR } from "../../_shared/focus";
import { DOCK_SEAT_ATTR, DOCK_SPRING } from "../constants";
import { useDockSpring } from "./useDockSpring";

export interface UseDockRunOptions {
    /** The scroll port — `.dock-run`, the element the seats are children of. */
    runEl: Ref<HTMLElement | null>;
    /** The `role="status"` node reach announces through. */
    statusEl: Ref<HTMLElement | null>;
    /** Resolved layout axis; selects the scroll axis and the arrow-key pair. */
    orientation: ComputedRef<"horizontal" | "vertical">;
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
     */
    toolbar: Readonly<Ref<boolean>>;
}

/** Read a registered custom property off `el` as a finite number of px (or units). */
function readScalar(el: HTMLElement, prop: string): number {
    const raw = getComputedStyle(el).getPropertyValue(prop).trim();
    const n = Number.parseFloat(raw);
    return Number.isFinite(n) ? n : 0;
}

/**
 * The run's SEATS — its direct element children, in document order. Direct children
 * only: a seat is a lattice cell, and a focusable descendant *inside* one (a menu item
 * in an open popover, an input in the search slot) is not a second seat. Taking
 * `querySelectorAll` here would put the tab stop inside a seat and desynchronise the
 * roving index from the pitch index the anchor is computed from.
 */
function seatsOf(run: HTMLElement): HTMLElement[] {
    return Array.from(run.children).filter(
        (child): child is HTMLElement => child instanceof HTMLElement,
    );
}

/**
 * The OPEN seat's index, or −1. The open seat is the selected destination, and the one
 * thing every expression of "selected" in this tree agrees on is `aria-current` — which
 * `RouterLink` sets natively and which GF-DOCK ratifies over `role="tab"` for a dock
 * whose seats are routes. Read as a NEGATION of the false poles so any truthy token
 * (`"page"`, `"true"`, `"step"`) counts. A wrapper seat is read one level down only,
 * and a `<PagerDots>` seat never: its current dot is a position inside the pager, not the
 * pager as the open seat — the same two limits `run.css` states in its selector.
 */
function openIndexOf(seats: HTMLElement[]): number {
    return seats.findIndex((seat) => {
        const marked = seat.matches("[aria-current]")
            ? seat
            : seat.matches('[data-slot="pager-dots"]')
              ? null
              : seat.querySelector(':scope > [aria-current]:not([aria-current="false"])');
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
function isToolbar(run: HTMLElement): boolean {
    const children = seatsOf(run).filter(
        (child) => !child.matches(DOCK_SEPARATOR) && !child.matches(FORM_SELECT),
    );
    return children.length > 0 && children.every(isDeclaredSeat);
}

export function useDockRun(options: UseDockRunOptions): UseDockRunReturn {
    const { runEl, statusEl, orientation } = options;

    // ONE spring for every glide. A second reach that arrives mid-glide RE-TARGETS this
    // spring from its live (value, velocity) rather than racing a second episode — the
    // interruptible-physics continuity, and the reason a fast tab-through reads as one
    // continuous travel instead of a stutter of restarts.
    const toolbar = ref(false);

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

    /** The closed-form anchor for `seat`. See the header for the derivation. */
    function anchorFor(run: HTMLElement, seat: HTMLElement): number {
        const seats = seatsOf(run);
        const i = seats.indexOf(seat);
        if (i < 0) return scrollPos(run);

        const pitch = readScalar(run, "--dock-pitch");
        // A zero pitch means the dock has not painted (jsdom, an engine that dropped
        // the registration). There is no lattice to anchor to, so hold position — a
        // guessed anchor would move the port to an arbitrary offset, which is worse
        // than not reaching at all.
        if (pitch <= 0) return scrollPos(run);

        const m = Math.max(1, readScalar(run, "--dock-open-pitches"));
        const openIdx = openIndexOf(seats);
        const openExtra = openIdx >= 0 && openIdx < i ? (m - 1) * pitch : 0;

        const raw = i * pitch + openExtra - pitch / 2;
        return Math.min(Math.max(raw, 0), scrollMax(run));
    }

    /**
     * True when `seat` is not FULLY inside the port. Reach fires on partial visibility,
     * not on absence: a seat cut by the peek is exactly the case the lattice creates on
     * purpose at every interior rest, and it is exactly the case a user cannot click.
     */
    function occluded(run: HTMLElement, seat: HTMLElement): boolean {
        const port = run.getBoundingClientRect();
        const box = seat.getBoundingClientRect();
        // Sub-pixel tolerance: a flush seat routinely measures a fraction outside its
        // port under fractional device ratios, and reaching for it would glide by ~0px
        // on every focus — motion with no cause.
        const slack = 1;
        return vertical()
            ? box.top < port.top - slack || box.bottom > port.bottom + slack
            : box.left < port.left - slack || box.right > port.right + slack;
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

    function reach(seat: HTMLElement): void {
        const run = runEl.value;
        if (!run) return;
        announce(seat);
        if (!occluded(run, seat)) return;
        const from = scrollPos(run);
        const to = anchorFor(run, seat);
        if (Math.abs(to - from) < 1) return;
        // The spring writes a 0→1 progress; the position is the lerp. `useDockSpring` is
        // armed `respectReducedMotion: true`, so under `reduce` this JUMPS in one frame
        // — the destination is identical, only the travel is removed.
        glide.playTo(0, 1, {
            onFrame: (t) => {
                const el = runEl.value;
                if (el) writeScroll(el, from + (to - from) * t);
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
    function syncRoving(): void {
        const run = runEl.value;
        if (!run) return;
        toolbar.value = isToolbar(run);
        // A child the run wrote into and that has since dropped its declaration gets
        // its authored `tabindex` back: the run writes nothing into an undeclared child,
        // and that includes not leaving its own past write behind.
        for (const child of seatsOf(run)) {
            if (!isDeclaredSeat(child)) release(child);
        }
        const seats = declaredSeatsOf(run);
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
        reach(seat);
        writeStop(seat, 0);
        seat.focus({ preventScroll: true });
        syncRoving();
    }

    function onKeydown(event: KeyboardEvent): void {
        const run = runEl.value;
        if (!run) return;
        // A key pressed inside an undeclared child belongs to that child: `from` stays
        // −1 for it and the handler returns before claiming the key.
        const seats = declaredSeatsOf(run);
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
        moveTo(seats, to);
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
        const seat = seatsOf(run).find((s) => s.contains(event.target as Node));
        if (seat) reach(seat);
    }

    /**
     * WHEEL CONTAINMENT AT THE ENDS [atlas U/B7, R-INTERACT §7]. `overscroll-behavior:
     * contain` (run.css) keeps a wheel that reaches the run's end from scrolling the page in
     * Chromium. Firefox honours it only inside one wheel transaction: once the run sits at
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
        return target.parentElement === run && !isDeclaredSeat(target);
    }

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
        // because the lattice makes both irrelevant (the anchor is arithmetic, not a
        // measurement). A `tabindex` record on a declared seat is the run's own write and
        // one deeper in the tree is a seat's interior; neither feeds the claim, and
        // reacting to the first would loop.
        mo = new MutationObserver((records) => {
            if (records.some((record) => feedsRun(run, record))) syncRoving();
        });
        mo.observe(run, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["aria-current", DOCK_SEAT_ATTR, "aria-hidden", "tabindex"],
        });
    });

    onUnmounted(() => {
        const run = runEl.value;
        run?.removeEventListener("keydown", onKeydown);
        run?.removeEventListener("wheel", onWheel);
        run?.removeEventListener("click", onActivate, { capture: true });
        run?.removeEventListener("focusin", onActivate, { capture: true });
        mo?.disconnect();
        glide.dispose();
    });

    // A vertical dock and a horizontal one take different arrow pairs and different
    // scroll axes; a dock that flips orientation re-derives its stop rather than keeping
    // a tab order that now reads across the wrong axis.
    watch(orientation, () => syncRoving());

    return { reach, syncRoving, toolbar };
}
