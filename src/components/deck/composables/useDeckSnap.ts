import { onBeforeUnmount, onMounted, watch, type Ref } from "vue";
import { useReducedMotion } from "../../../composables/motion/core/useReducedMotion";
import type { DeckCore } from "./useDeck";

/* useDeckSnap — the substrate's INERTIAL TRAVEL arm, on the platform's own snap.
   LAW 11 partitions motion into two vocabularies that never mix: TRAVEL is
   inertial and EXPANSION is fired. This is the travel half wherever the strip
   actually scrolls, and the platform already owns it — momentum, rubber-banding,
   trackpad and touch scrubbing, and the snap itself all come free and correct in
   both engines. A tween library re-implementing scroll physics is the third
   vocabulary LAW 11 forbids; it is not imported here, and the strip does the
   scrolling.

   THE SETTLED INDEX comes from `scrollsnapchange` where the engine fires it, and
   from ONE IntersectionObserver where it does not. There is no scroll-position
   arithmetic in the commit path: an index is committed because the platform said a
   snap target changed, or because a member is observed to hold the viewport.

   THE CONTINUOUS CHANNEL is fed from the same scroll the platform is already
   dispatching — a fractional member position plus its derivative — so the
   member-projection arm has a real timeline instead of a stepped one. The feed is
   the deck core's OPTIONAL channel: a deck driven by transforms rather than scroll
   simply never mounts this arm.

   THE VELOCITY SETTLES TO ZERO. The scroll stream has no last event that says "at
   rest": the final `scroll` carries whatever derivative the last two frames had. Fed
   as the resting velocity, that number holds the interior lag (LAW 3) off its seat
   for good: the active member's content rested up to 8% of its width to the left, in
   WebKit more than Chromium (U/HERO, WebKit 2287: −52 to −84 px at 1440). So the arm
   feeds a zero velocity on `scrollend`, and on an idle floor for an engine that does
   not fire it.

   A PAGE TURN IS A SPRING, NOT A SMOOTH SCROLL. A programmatic move (a chevron, a
   dot, the autoplay) jumps the strip to the target's exact snap offset and lets the
   members travel the distance on the glass `dock` spring (a `translate` transition on
   `--spring-dock`), with the snap suspended in flight and restored on landing. The platform's smooth scroll is an engine-private curve that
   lands short and is then nudged by the snap; this lands where the snap is, on the
   library's clock. A reader's own swipe is untouched: that stays the platform's.
   Reduced motion jumps with no travel.

   THE EXTENT FOLLOWS THE STRIP. A ResizeObserver re-measures the pitch and re-seats
   the strip on its member, so a strip that changes width after mount (fonts, a dock
   opening, a rotation) never pages on a stale pitch.

   Scroll-position reads are `scrollLeft`/`scrollTop` and a cached member extent —
   never a per-frame `getBoundingClientRect` over the members. */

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
    /** Scroll a member into view. `smooth` rides the platform's own inertia. */
    scrollTo(index: number, behavior?: ScrollBehavior): void;
    /** Re-measure the member extent (a resize, a member count change). */
    measure(): void;
}

interface SnapChangeEvent extends Event {
    snapTargetInline: Element | null;
    snapTargetBlock: Element | null;
}

export function useDeckSnap(options: UseDeckSnapOptions): UseDeckSnap {
    const { strip, deck } = options;
    const feedContinuous = options.continuous !== false;

    /** The member extent along the axis, in px — measured, never per frame. */
    let extent = 0;
    /** Suppress the commit path while a programmatic scroll is settling. */
    let programmatic = 0;
    let lastPosition = 0;
    let lastTime = 0;
    let observer: IntersectionObserver | null = null;
    let resizer: ResizeObserver | null = null;
    let restTimer: ReturnType<typeof setTimeout> | null = null;
    const reduced = useReducedMotion();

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
        // two different, and every snap position is a multiple of the pitch.
        const vertical = deck.axis.value === "vertical";
        const second = kids[1];
        if (second) {
            extent = vertical
                ? second.offsetTop - first.offsetTop
                : second.offsetLeft - first.offsetLeft;
        }
        if (!extent) {
            const box = first.getBoundingClientRect();
            extent = vertical ? box.height : box.width;
        }
    }

    function offset(): number {
        const el = strip.value;
        if (!el) return 0;
        return deck.axis.value === "vertical" ? el.scrollTop : el.scrollLeft;
    }

    function commit(index: number): void {
        if (programmatic > 0) return;
        deck.go(index);
    }

    /** The scroll offset that seats member `index` at the strip's start: its own
        offset from the first member, so a gutter or a sub-pixel pitch cannot drift. */
    function offsetOf(index: number): number {
        const kids = members();
        const first = kids[0];
        const kid = kids[index];
        if (!first || !kid) return index * extent;
        return deck.axis.value === "vertical"
            ? kid.offsetTop - first.offsetTop
            : kid.offsetLeft - first.offsetLeft;
    }

    /** The strip is at rest: the channel reads the settled position with no velocity. */
    function rest(): void {
        if (restTimer) clearTimeout(restTimer);
        restTimer = null;
        lastTime = 0;
        if (!feedContinuous || extent <= 0) return;
        lastPosition = offset() / extent;
        deck.feed(lastPosition, 0);
    }

    /** The idle floor for `scrollend`: no scroll for this long is rest. */
    const REST_IDLE_MS = 150;

    function onScroll(): void {
        if (!feedContinuous || extent <= 0) return;
        const now = performance.now();
        const position = offset() / extent;
        const dt = lastTime ? (now - lastTime) / 1000 : 0;
        // A programmatic page turn jumps in one frame; its travel is the members'
        // spring, so the jump itself carries no velocity.
        const velocity = programmatic > 0 ? 0 : dt > 0 ? (position - lastPosition) / dt : 0;
        lastPosition = position;
        lastTime = now;
        deck.feed(position, velocity);
        if (restTimer) clearTimeout(restTimer);
        restTimer = setTimeout(rest, REST_IDLE_MS);
    }

    /** The members' live travel offset, in px, read from their running transition. */
    function liveTravel(member: HTMLElement): number {
        const t = getComputedStyle(member).translate;
        if (!t || t === "none") return 0;
        const [x = "0", y = "0"] = t.split(" ");
        return parseFloat(deck.axis.value === "vertical" ? y : x) || 0;
    }

    /** A page turn in flight: its members travel on the spring while the strip's snap
        is suspended, because a snap area is measured on the TRANSFORMED box and a
        member translated off its seat moves the snap point under the scroll (Chromium
        re-snapped a one-page turn to 1995 px of a 1076 px pitch). */
    let flight: { cancel: () => void } | null = null;

    /** Clear every member's travel. */
    function clearTravel(kids: HTMLElement[]): void {
        for (const m of kids) {
            m.style.removeProperty("transition");
            m.style.removeProperty("translate");
        }
    }

    /**
     * Travel every member from `delta` px back to its seat on the glass dock spring,
     * then land: restore the snap on the exact offset and release the commit path.
     */
    function travel(el: HTMLElement, to: number, delta: number, release: () => void): void {
        const kids = members();
        const vertical = deck.axis.value === "vertical";
        const at = (d: number) => (vertical ? `0 ${d}px` : `${d}px 0`);
        // Seat the start without a transition, keeping whatever the member's own sheet
        // transitions (its opacity channel) so only the travel is added.
        const base = kids.map((m) => {
            m.style.removeProperty("transition");
            const own = getComputedStyle(m).transition;
            m.style.transition = "none";
            m.style.translate = at(delta);
            return own && own !== "none" && !own.startsWith("all 0s") ? `${own}, ` : "";
        });
        void el.offsetWidth;
        kids.forEach((m, i) => {
            m.style.transition = `${base[i]}translate var(--spring-dock-duration) var(--spring-dock)`;
            m.style.translate = at(0);
        });
        let done = false;
        const first = kids[0];
        const land = () => {
            if (done) return;
            done = true;
            first?.removeEventListener("transitionend", onEnd);
            clearTimeout(floor);
            flight = null;
            clearTravel(kids);
            el.style.removeProperty("scroll-snap-type");
            seat(el, to);
            // The restored snap may echo a snap change; hold the commit path one beat.
            setTimeout(release, 120);
        };
        const onEnd = (event: TransitionEvent) => {
            if (event.target === first && event.propertyName === "translate") land();
        };
        first?.addEventListener("transitionend", onEnd);
        // The floor for an engine that drops the transitionend (a hidden tab).
        const floor = setTimeout(land, 1500);
        flight = {
            cancel: () => {
                if (done) return;
                done = true;
                first?.removeEventListener("transitionend", onEnd);
                clearTimeout(floor);
                flight = null;
                release();
            },
        };
    }

    /** Scroll the strip to `to` at once. */
    function seat(el: HTMLElement, to: number): void {
        el.scrollTo(
            deck.axis.value === "vertical"
                ? { top: to, behavior: "instant" }
                : { left: to, behavior: "instant" },
        );
    }

    function onSnapChange(event: Event): void {
        const e = event as SnapChangeEvent;
        const target =
            deck.axis.value === "vertical" ? e.snapTargetBlock : e.snapTargetInline;
        if (!target) return;
        const i = members().indexOf(target as HTMLElement);
        if (i >= 0) commit(i);
    }

    function observe(): void {
        const el = strip.value;
        if (!el || typeof IntersectionObserver === "undefined") return;
        observer?.disconnect();
        observer = new IntersectionObserver(
            (entries) => {
                let best: IntersectionObserverEntry | null = null;
                for (const entry of entries) {
                    if (!best || entry.intersectionRatio > best.intersectionRatio)
                        best = entry;
                }
                if (!best || best.intersectionRatio < 0.55) return;
                const i = members().indexOf(best.target as HTMLElement);
                if (i >= 0) commit(i);
            },
            { root: el, threshold: [0.55, 0.75, 1] },
        );
        for (const member of members()) observer.observe(member);
    }

    function scrollTo(index: number, behavior: ScrollBehavior = "smooth"): void {
        const el = strip.value;
        if (!el || extent <= 0) return;
        const to = offsetOf(index);
        const from = offset();
        // A turn interrupting a turn starts from where the reader sees the strip: the
        // travel still in flight carries over.
        const kids = members();
        const carried = flight && kids[0] ? liveTravel(kids[0]) : 0;
        flight?.cancel();
        if (Math.abs(from - to) < 1 && Math.abs(carried) < 1) {
            clearTravel(kids);
            el.style.removeProperty("scroll-snap-type");
            return;
        }
        programmatic += 1;
        let released = false;
        const release = () => {
            if (released) return;
            released = true;
            programmatic = Math.max(0, programmatic - 1);
            el.removeEventListener("scrollend", release);
            rest();
        };
        if (behavior === "smooth" && !reduced.value) {
            el.style.scrollSnapType = "none";
            seat(el, to);
            travel(el, to, to - from + carried, release);
            return;
        }
        clearTravel(kids);
        el.style.removeProperty("scroll-snap-type");
        seat(el, to);
        // Release the suppression once the platform has settled the scroll. The
        // `scrollend` event is the honest signal; the timeout is its floor for an
        // engine that never fires one (a zero-distance programmatic scroll).
        el.addEventListener("scrollend", release, { once: true });
        setTimeout(release, 300);
    }

    /** Re-measure and re-seat the strip on its member after the strip changes size. */
    function reseat(): void {
        const before = extent;
        measure();
        if (extent > 0 && extent !== before) {
            const el = strip.value;
            const to = offsetOf(deck.index.value);
            if (el && Math.abs(offset() - to) >= 1) {
                programmatic += 1;
                el.scrollTo(deck.axis.value === "vertical" ? { top: to, behavior: "instant" } : { left: to, behavior: "instant" });
                setTimeout(() => {
                    programmatic = Math.max(0, programmatic - 1);
                    rest();
                }, 0);
            } else rest();
        }
    }

    // The index authority drives the strip; the strip commits the index back. The
    // guard above is what keeps that from being a loop.
    watch(
        () => deck.index.value,
        (i) => scrollTo(i),
    );
    watch(() => deck.total.value, () => {
        measure();
        observe();
    });

    onMounted(() => {
        const el = strip.value;
        if (!el) return;
        measure();
        // `scrollsnapchange` is the platform's own settled-snap signal; the
        // observer is the ONE fallback for an engine that has not shipped it.
        if ("onscrollsnapchange" in el) {
            el.addEventListener("scrollsnapchange", onSnapChange);
        } else {
            observe();
        }
        el.addEventListener("scroll", onScroll, { passive: true });
        el.addEventListener("scrollend", rest);
        if (typeof ResizeObserver !== "undefined") {
            resizer = new ResizeObserver(reseat);
            resizer.observe(el);
        }
        scrollTo(deck.index.value, "instant");
    });

    onBeforeUnmount(() => {
        const el = strip.value;
        el?.removeEventListener("scrollsnapchange", onSnapChange);
        el?.removeEventListener("scroll", onScroll);
        el?.removeEventListener("scrollend", rest);
        observer?.disconnect();
        observer = null;
        resizer?.disconnect();
        resizer = null;
        if (restTimer) clearTimeout(restTimer);
    });

    return { scrollTo, measure };
}
