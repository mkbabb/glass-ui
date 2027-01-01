import { onBeforeUnmount, onMounted, ref, watch, type Ref } from "vue";
import { useReducedMotion } from "../../../composables/motion/core/useReducedMotion";
import { useDirection } from "../../../composables/dom/useDirection";
import type { DeckCore } from "./useDeck";

/* useDeckSnap — the substrate's INERTIAL TRAVEL arm, on the platform's own snap.
   LAW 11 partitions motion into two vocabularies that never mix: TRAVEL is
   inertial and EXPANSION is fired. This is the travel half wherever the strip
   actually scrolls, and the platform already owns it — momentum, rubber-banding,
   trackpad and touch scrubbing, and the snap itself all come free and correct in
   both engines. A tween library re-implementing scroll physics is the third
   vocabulary LAW 11 forbids; it is not imported here, and the strip does the
   scrolling.

   THE SETTLED INDEX comes from the platform's reports: `scrollsnapchange` commits
   its snap target where the engine fires it, and in every engine an
   IntersectionObserver says when a member crosses 55 % of its own box in view. The
   observer is the trigger, not the reader: on a strip that shows several members
   whole, the member with the most of its box in view is often one at the far edge,
   so the commit is the member whose snap position the strip is nearest, read from
   the members' own offsets. The same reading commits each time the strip rests,
   since a strip that shows part of a card can make its last crossing while it is
   still nearer the member it is leaving, and after this arm's own scroll, whose
   reports were held back. Under a finger nothing commits: a drag commits the member
   the finger lifts over, at the lift, and the coast that follows a flick commits as a
   wheel does, once the strip passes the middle of a member.

   THE CONTINUOUS CHANNEL is fed from the same scroll the platform is already
   dispatching — a fractional member position plus its derivative, zeroed at rest —
   for a consumer that reads the deck's position. The Carousel's own travel scale
   does not read it: the platform draws that from a view timeline. The feed is the
   deck core's OPTIONAL channel: a deck driven by transforms rather than scroll
   simply never mounts this arm.

   THE STRIP CAN CHANGE SIZE (a rotation, a resized window). A snap position is read
   from the member's own offset when it is needed, never from a cached pitch; a
   ResizeObserver re-measures the pitch the continuous channel divides by. Nothing
   here reads a `getBoundingClientRect` per frame. */

export interface UseDeckSnapOptions {
    /** The scroll container (the strip). Its element children are the members. */
    strip: Ref<HTMLElement | null>;
    /** The core this arm drives and is driven by. */
    deck: DeckCore;
    /**
     * Feed the core's continuous position/velocity channel off the live scroll.
     * Default true; a consumer whose seam admits no continuous scalar turns it off.
     */
    continuous?: boolean;
}

export interface UseDeckSnap {
    /** Scroll a member into view. `smooth` rides the platform's own inertia; under
        reduced motion a press fades the strip out, seats it and fades it back in. A press
        made while the reader's gesture still settles waits for the strip to rest. */
    scrollTo(index: number, behavior?: ScrollBehavior): void;
    /** Re-measure the member extent (a resize, a member count change). */
    measure(): void;
    /** The strip is moving: from its first scroll event, or a scroll call, until it
        rests (its `scrollend`, or 150 ms with no scroll event). Under reduced motion a
        press raises it as its dip starts, and a rest heard during the dip's out leg is an
        earlier seat's, which leaves it raised. */
    moving: Readonly<Ref<boolean>>;
}

interface SnapChangeEvent extends Event {
    snapTargetInline: Element | null;
    snapTargetBlock: Element | null;
}

export function useDeckSnap(options: UseDeckSnapOptions): UseDeckSnap {
    const { strip, deck } = options;
    const feedContinuous = options.continuous !== false;
    /** Where the strip scrolls from the right, `scrollLeft` runs from 0 down and a member's
        start is its right edge. Every offset below is the distance from the strip's own
        start, so the rest of this arm reads one axis in both directions. */
    const direction = useDirection(() => strip.value);
    const rtl = (): boolean => direction.value === "rtl" && deck.axis.value !== "vertical";
    const lead = (el: HTMLElement): number =>
        deck.axis.value === "vertical"
            ? el.offsetTop
            : rtl()
              ? -(el.offsetLeft + el.offsetWidth)
              : el.offsetLeft;

    /** The member pitch along the axis, in px, for the continuous channel only. */
    let extent = 0;
    /** Hold the commit path while a programmatic scroll is settling. */
    let programmatic = 0;
    /** The member the strip is heading to: the last one it reported, or the last one
        this arm sent it to. */
    let heading = -1;
    let lastPosition = 0;
    let lastTime = 0;
    let observer: IntersectionObserver | null = null;
    let resizer: ResizeObserver | null = null;
    const reduced = useReducedMotion();
    /** No scroll event for this long is rest. An engine without `scrollend` (Safari
        before 26.2) gets the event from it. */
    const scrollEnds = typeof window === "undefined" || "onscrollend" in window;
    const REST_IDLE_MS = 150;
    let idle: ReturnType<typeof setTimeout> | undefined;
    /** The strip is moving: it has scrolled, or been sent, since it last rested. */
    const moving = ref(false);
    /** The finger that came down on the strip, as it came down, and whether the reader's
        last touch first moved (past 10 px) along the axis: null until it moves, undefined
        after a wheel. `touches` lists every finger on the screen, wherever it came down, so
        the strip follows its own finger by its identifier, and the lift is the event in
        which that finger leaves `touches`. */
    let start: Touch | undefined;
    let along: boolean | null | undefined;
    const TOUCH = ["touchstart", "touchmove", "touchend", "touchcancel"] as const;
    /** The node the finger came down on, the first node of the touch's own path: inside a
        shadow root the strip's listener sees the host. Its touch events go to it even once
        the page has taken it out of the strip (a slide that swaps its content as the strip
        moves), and then they no longer reach the strip, so the lift is heard on the node as
        well. While the finger is down the window hears the lift too, in its capture phase,
        before any node on the way can stop it. A closed shadow root keeps its nodes out of
        the path, so a lift on a node the page has swapped out inside one is read at the
        next touch on the strip. */
    let touched: EventTarget | null = null;
    const onLift = (event: Event): void => onTouch(event as TouchEvent);
    function hear(target: EventTarget | null): void {
        for (const type of TOUCH.slice(2)) {
            if (!touched) break;
            touched.removeEventListener(type, onLift);
            window.removeEventListener(type, onLift, true);
        }
        touched = target;
        for (const type of TOUCH.slice(2)) {
            if (!touched) break;
            touched.addEventListener(type, onLift, { passive: true });
            window.addEventListener(type, onLift, { capture: true, passive: true });
        }
    }
    /** Armed by each wheel event along the axis until the wheel pauses for the idle floor.
        A wheel has no end of its own and the engine snaps once it pauses (WebKit about
        115 ms after the last event), so a `scrollend` before then is the wheel's, not rest. */
    let wheeling: ReturnType<typeof setTimeout> | undefined;
    let wheelSign = 0;
    /** A press waits for the strip to rest, holding the strip's reports. */
    let waiting = false;
    /** The side the member pressed for lay on when it was pressed, read from the member
        the strip was nearest: 1 ahead, -1 behind, 0 that member. */
    let side = 0;
    /** Under reduced motion a press dips: the strip fades out where it is, seats while
        hidden, and fades back in, each leg 100 ms (the canon's figure; no token names it).
        `dip` is the out leg while it runs, `shown` the in leg. */
    const DIP_MS = 100;
    let dip: Animation | null = null;
    let shown: Animation | null = null;

    const members = (): HTMLElement[] => {
        const el = strip.value;
        return el ? (Array.from(el.children) as HTMLElement[]) : [];
    };

    function measure(): void {
        const el = strip.value;
        if (!el) return;
        const kids = members();
        const first = kids[0];
        if (!first) {
            extent = 0;
            return;
        }
        // The PITCH, not the member's own box: a gutter between members makes the
        // two different.
        const vertical = deck.axis.value === "vertical";
        const second = kids[1];
        if (second) {
            extent = lead(second) - lead(first);
        }
        if (!extent) {
            const box = first.getBoundingClientRect();
            extent = vertical ? box.height : box.width;
        }
    }

    function offset(): number {
        const el = strip.value;
        if (!el) return 0;
        if (deck.axis.value === "vertical") return el.scrollTop;
        return rtl() ? -el.scrollLeft : el.scrollLeft;
    }

    /** The offset that seats member `index` at the strip's start, from the members'
        live offsets, clamped to the strip's end. */
    function offsetOf(index: number): number {
        const el = strip.value;
        const kids = members();
        const first = kids[0];
        const kid = kids[index];
        if (!el || !first || !kid) return 0;
        const vertical = deck.axis.value === "vertical";
        const max = vertical ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
        return Math.min(lead(kid) - lead(first), max);
    }

    /** The member whose snap position the strip rests on; where the strip's end
        clamps several to one offset, the first of them. */
    function restingOn(): number {
        const at = offset();
        const n = members().length;
        let best = 0;
        let gap = Infinity;
        for (let i = 0; i < n; i++) {
            const d = Math.abs(offsetOf(i) - at);
            if (d < gap - 0.5) {
                best = i;
                gap = d;
            }
        }
        return best;
    }

    /** The strip reports the member it is settling on. It is already going there, so
        the commit never scrolls it again. */
    function commit(index: number): void {
        if (programmatic > 0 || waiting) return;
        // A strip that shows several members reports the ones beside the member it rests
        // on (the observer catches up a frame after an instant seat). While the strip
        // rests on the member it is heading to, such a report changes nothing.
        if (heading >= 0 && index !== heading && Math.abs(offset() - offsetOf(heading)) < 1) return;
        heading = index;
        deck.go(index);
    }

    /** The strip is at rest: a waiting press goes, the strip commits the member it rests
        on, and the continuous channel reads its position, still. While a wheel is armed or
        a finger is down, the wheel's pause commits instead, and so does the lift. */
    function rest(): void {
        // A rest heard while a dip's out leg runs is an earlier seat's (its `scrollend`, or
        // the idle floor its scroll armed): the strip is still moving for the press, until
        // the dip's own seat rests or `reveal()` finds no seat to make.
        if (!dip) moving.value = false;
        lastTime = 0;
        settle();
        if (!wheeling && !start) commit(restingOn());
        if (!feedContinuous || extent <= 0) return;
        lastPosition = offset() / extent;
        deck.feed(lastPosition, 0);
    }

    /** A waiting press seats once the strip rests, no wheel coasts and no finger is down.
        Dropped, it goes, and the strip commits where it is now and again where it rests.
        A dip's out leg drops the same way, fading the strip back in from what it shows. */
    function settle(drop = false): void {
        const el = strip.value;
        if (!el) return;
        if (drop && dip) {
            reveal(el);
            return commit(restingOn());
        }
        if (!waiting || (!drop && (moving.value || wheeling || start))) return;
        waiting = false;
        if (!drop) return land(el, heading, "smooth");
        commit(restingOn());
    }

    // The reader's next gesture decides a waiting press. A finger on the strip holds it, and
    // its first move decides: along the axis the press drops, across it (a page pan begun on
    // the strip) it waits on, and a lift with no move drops it. A page pan cancels a pointer.
    function onTouch(event: TouchEvent): void {
        const held = start && Array.from(event.touches).find((t) => t.identifier === start!.identifier);
        if (start && !held) {
            start = undefined;
            hear(null);
            settle(along === null);
            commit(restingOn());
        }
        if (!start) {
            const t = event.type === "touchstart" ? event.changedTouches[0] : undefined;
            if (!t) return;
            start = t;
            along = null;
            hear(event.composedPath()[0] ?? event.target);
            if (dip) settle(true);
        } else if (held && along === null) {
            const dx = Math.abs(held.clientX - start.clientX);
            const dy = Math.abs(held.clientY - start.clientY);
            if (dx < 10 && dy < 10) return;
            along = deck.axis.value === "vertical" ? dy > dx : dx > dy;
            if (along) settle(true);
        }
    }

    function onWheel(event: WheelEvent): void {
        const vertical = deck.axis.value === "vertical";
        const [delta, across] = vertical ? [event.deltaY, event.deltaX] : [event.deltaX, event.deltaY];
        // A wheel across the strip's axis (a page scroll passing over it) does nothing.
        if (Math.abs(delta) <= Math.abs(across)) return;
        const sign = Math.sign(delta);
        // The coast of the gesture a waiting press was made in keeps it waiting. A wheel
        // that starts anew (after a pause, or turning back) is the reader's next gesture.
        const anew = !wheeling || sign !== wheelSign;
        wheelSign = sign;
        along = undefined;
        clearTimeout(wheeling);
        wheeling = setTimeout(() => {
            wheeling = undefined;
            if (!moving.value) rest();
        }, REST_IDLE_MS);
        if (anew) settle(true);
    }

    function onScroll(): void {
        moving.value = true;
        // Under reduced motion a waiting press drops once the reader's gesture carries the
        // strip past the member pressed for (for the member it was nearest, once another is
        // nearer), so the press never takes the strip back.
        if (waiting && reduced.value && (side ? (offset() - offsetOf(heading)) * side > 1 : restingOn() !== heading)) settle(true);
        clearTimeout(idle);
        const end = scrollEnds ? rest : () => strip.value?.dispatchEvent(new Event("scrollend"));
        idle = setTimeout(end, REST_IDLE_MS);
        if (!feedContinuous || extent <= 0) return;
        const now = performance.now();
        const position = offset() / extent;
        const dt = lastTime ? (now - lastTime) / 1000 : 0;
        const velocity = dt > 0 ? (position - lastPosition) / dt : 0;
        lastPosition = position;
        lastTime = now;
        deck.feed(position, velocity);
    }

    function onSnapChange(event: Event): void {
        const e = event as SnapChangeEvent;
        const target =
            deck.axis.value === "vertical" ? e.snapTargetBlock : e.snapTargetInline;
        if (!target || start) return;
        const i = members().indexOf(target as HTMLElement);
        if (i >= 0) commit(i);
    }

    function observe(): void {
        const el = strip.value;
        if (!el || typeof IntersectionObserver === "undefined") return;
        observer?.disconnect();
        observer = new IntersectionObserver(
            (entries) => {
                if (!start && entries.some((e) => e.intersectionRatio >= 0.55)) commit(restingOn());
            },
            { root: el, threshold: [0.55, 0.75, 1] },
        );
        for (const member of members()) observer.observe(member);
    }

    function scrollTo(index: number, behavior: ScrollBehavior = "smooth"): void {
        const el = strip.value;
        if (!el || !members()[index]) return;
        heading = index;
        side = Math.sign(index - restingOn());
        // During a dip's out leg a press moves only the seat; a press back to the member on
        // show turns the strip round.
        if (dip) {
            if (Math.abs(offset() - offsetOf(index)) < 1) reveal(el);
            return;
        }
        if (waiting) return;
        // A strip settling from the reader carries itself back off a scroll sent into it, so
        // the press waits for rest: under reduced motion after any gesture (an instant seat
        // never stops a settle), with motion allowed after a touch (its settle resumes when a
        // smooth scroll ends). A wheel's coast gives way to a smooth scroll, and a scroll this
        // arm sent is retargeted at once. Under reduced motion a press at rest dips.
        const settling = moving.value && (reduced.value || along !== undefined);
        if (programmatic === 0 && (settling || (reduced.value && wheeling))) waiting = true;
        else land(el, index, behavior);
    }

    /** Send the strip to member `index`: a press under reduced motion dips, anything else
        scrolls (at once under reduced motion). */
    function land(el: HTMLElement, index: number, behavior: ScrollBehavior): void {
        if (!reduced.value) {
            seat(el, index, behavior);
            return;
        }
        if (behavior === "smooth" && Math.abs(offset() - offsetOf(index)) >= 1) return dipTo(el);
        seat(el, index, "instant");
    }

    const ease = (el: HTMLElement, token: string): string =>
        getComputedStyle(el).getPropertyValue(token).trim();

    /** The out leg, from the opacity on screen (an in leg turns round from where it is),
        on `--ease-in`, whose steepest frame is its last. It holds the strip's reports from
        the press; at its end the strip seats on the last member pressed for and fades in.
        Each leg is made before the state it changes, so a curve that does not parse throws
        with the strip live and on show. The strip is moving from the press, as a scroll
        would make it, so a slide waiting for rest starts once. */
    function dipTo(el: HTMLElement): void {
        const from = Number(getComputedStyle(el).opacity);
        const out = el.animate({ opacity: [from, 0] }, { duration: DIP_MS, easing: ease(el, "--ease-in"), fill: "forwards" });
        shown?.cancel();
        programmatic += 1;
        dip = out;
        moving.value = true;
        out.finished.then(
            () => {
                if (dip !== out) return;
                reveal(el, seat(el, heading, "instant"));
            },
            () => {},
        );
    }

    /** The in leg, from the opacity on screen, on `--ease-apple`, which starts slowly
        enough that no 60 Hz frame lands more than two fifths of it. Where no seat follows
        (a press back to the member on show, a finger, a wheel), the strip rests here. */
    function reveal(el: HTMLElement, seated = false): void {
        const out = dip;
        if (!out) return;
        dip = null;
        programmatic -= 1;
        if (!seated) moving.value = false;
        const now = Number(getComputedStyle(el).opacity);
        out.cancel();
        shown = el.animate([{ opacity: now }, {}], { duration: DIP_MS, easing: ease(el, "--ease-apple") });
    }

    /** Scroll the strip to member `index`, holding its reports until it rests. False where
        the strip is there already. */
    function seat(el: HTMLElement, index: number, behavior: ScrollBehavior): boolean {
        const to = offsetOf(index);
        if (Math.abs(offset() - to) < 1) return false;
        programmatic += 1;
        moving.value = true;
        el.scrollTo(
            deck.axis.value === "vertical" ? { top: to, behavior } : { left: rtl() ? -to : to, behavior },
        );
        // Release the hold once, on the platform's `scrollend` or on the floor for an
        // engine that never fires one, whichever comes first. A second release would drop
        // a later scroll's hold. A `scrollend` while a wheel coasts is the wheel's, and one
        // that finds the strip short of where it was sent is another scroll's (a wheel's,
        // just after its pause) unless the strip is still 150 ms later.
        let released = false;
        // Released at rest, the strip commits the member it rests on, which is the one it
        // was sent to unless a reader's swipe or the page's own scroll took it elsewhere:
        // the reports it made during the hold were held back. Released while it moves, it
        // commits at its next rest.
        const release = (event?: Event): void => {
            if (released || (event && wheeling)) return;
            if (event && Math.abs(offset() - to) > 1) {
                setTimeout(() => moving.value || release(), REST_IDLE_MS);
                return;
            }
            released = true;
            clearTimeout(floor);
            el.removeEventListener("scrollend", release);
            programmatic -= 1;
            if (programmatic === 0 && !moving.value) commit(restingOn());
        };
        const floor = setTimeout(release, 900);
        el.addEventListener("scrollend", release);
        return true;
    }

    // The index drives the strip and the strip commits the index. The strip moves only
    // when the index is not where it is already heading, so a commit it made itself
    // never scrolls it again.
    watch(
        () => deck.index.value,
        (i) => i !== heading && scrollTo(i),
    );
    // The strip turned: the same member, from the other side.
    watch(direction, () => {
        measure();
        scrollTo(deck.index.value, "instant");
    });
    watch(() => deck.total.value, () => {
        measure();
        observe();
    });

    onMounted(() => {
        const el = strip.value;
        if (!el) return;
        measure();
        // `scrollsnapchange` is the platform's settled-snap signal. Chromium fires it
        // only at rest, so the observer (installed by the member count's watcher, in
        // every engine) is what commits while the strip still moves.
        if ("onscrollsnapchange" in el) {
            el.addEventListener("scrollsnapchange", onSnapChange);
        } else {
            observe();
        }
        el.addEventListener("scroll", onScroll, { passive: true });
        el.addEventListener("wheel", onWheel, { passive: true });
        for (const type of TOUCH) el.addEventListener(type, onTouch, { passive: true });
        el.addEventListener("scrollend", rest);
        if (typeof ResizeObserver !== "undefined") {
            resizer = new ResizeObserver(() => measure());
            resizer.observe(el);
        }
        scrollTo(deck.index.value, "instant");
    });

    onBeforeUnmount(() => {
        const el = strip.value;
        el?.removeEventListener("scrollsnapchange", onSnapChange);
        el?.removeEventListener("scroll", onScroll);
        el?.removeEventListener("wheel", onWheel);
        for (const type of TOUCH) el?.removeEventListener(type, onTouch);
        hear(null);
        el?.removeEventListener("scrollend", rest);
        clearTimeout(wheeling);
        dip?.cancel();
        shown?.cancel();
        observer?.disconnect();
        observer = null;
        resizer?.disconnect();
        resizer = null;
        clearTimeout(idle);
    });

    return { scrollTo, measure, moving };
}
