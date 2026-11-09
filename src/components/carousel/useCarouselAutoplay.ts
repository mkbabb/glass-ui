import {
    computed,
    onBeforeUnmount,
    onMounted,
    ref,
    toValue,
    watch,
    type ComputedRef,
    type MaybeRefOrGetter,
    type Ref,
} from "vue";
import type { DeckCore } from "../deck";
import { useReducedMotion } from "../../composables/motion/core/useReducedMotion";

/* useCarouselAutoplay — one pass through the strip, and only while nobody is reading.

   It advances one member per `interval` through the deck core's own `next()`, so the
   travel is the strip's native snap scroll and the index has its one writer. It makes
   ONE pass: at the last member it stops, because the core does not wrap and a strip
   that loops back to its start has no end for a reader to reach.

   It never advances while a reader is engaged. The HOLDS are transient (the pointer is
   over the root, focus is inside it, less than half of it is in view, the tab is
   hidden); the LATCH is not: once the reader has swiped, scrolled the strip, pressed a
   dot or chevron, pressed a paging key or selected text inside the root, the pass ends
   for the visit. That is reading, and a strip that moves under a reader is the failure
   WCAG 2.2.2 names. Reduced motion never plays.

   The timer is one `setTimeout`, re-armed when the index changes and cleared on every
   hold, so at rest there is no loop. A consumer that offers the pause control (WCAG
   2.2.2) reads `playing` and calls `toggle`; the control marks itself with
   `data-autoplay-toggle` so pressing it does not trip the reading latch. */

export interface UseCarouselAutoplayOptions {
    /** Milliseconds per member. Absent, zero or negative means autoplay is off. */
    interval: MaybeRefOrGetter<number | undefined>;
}

export interface CarouselAutoplay {
    /** Whether the pass is live: not paused, not latched, not at the end. */
    playing: ComputedRef<boolean>;
    /** Whether a pass can run at all (an interval, motion allowed, not at the end). */
    available: ComputedRef<boolean>;
    /** Pause a live pass, or resume a paused one. */
    toggle: () => void;
}

/** The attribute a pause control carries so pressing it is not read as reading. */
export const AUTOPLAY_TOGGLE_ATTR = "data-autoplay-toggle";

const PAGING_KEYS = new Set([
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Home",
    "End",
    "PageUp",
    "PageDown",
]);

export function useCarouselAutoplay(
    deck: DeckCore,
    root: Ref<HTMLElement | null>,
    options: UseCarouselAutoplayOptions,
): CarouselAutoplay {
    const reduced = useReducedMotion();

    const paused = ref(false);
    const read = ref(false);
    const hovered = ref(false);
    const focused = ref(false);
    const inView = ref(true);
    const tabHidden = ref(
        typeof document !== "undefined" ? document.visibilityState === "hidden" : false,
    );

    const interval = computed(() => {
        const ms = toValue(options.interval);
        return typeof ms === "number" && Number.isFinite(ms) && ms > 0 ? ms : 0;
    });
    const atEnd = computed(() => deck.index.value >= deck.total.value - 1);
    const available = computed(
        () => interval.value > 0 && !reduced.value && deck.total.value > 1 && !atEnd.value,
    );
    const playing = computed(() => available.value && !paused.value && !read.value);
    const held = computed(
        () => hovered.value || focused.value || !inView.value || tabHidden.value,
    );

    let timer: ReturnType<typeof setTimeout> | null = null;
    function clear(): void {
        if (timer !== null) clearTimeout(timer);
        timer = null;
    }
    function arm(): void {
        clear();
        if (!playing.value || held.value) return;
        timer = setTimeout(() => {
            timer = null;
            if (playing.value && !held.value) deck.next();
        }, interval.value);
    }
    watch([playing, held, () => deck.index.value, interval], arm);

    function toggle(): void {
        if (playing.value) {
            paused.value = true;
            return;
        }
        if (!available.value) return;
        paused.value = false;
        read.value = false;
    }

    const fromToggle = (event: Event): boolean =>
        event.target instanceof Element &&
        event.target.closest(`[${AUTOPLAY_TOGGLE_ATTR}]`) !== null;

    function latch(event: Event): void {
        if (!fromToggle(event)) read.value = true;
    }
    function onKey(event: KeyboardEvent): void {
        if (PAGING_KEYS.has(event.key)) latch(event);
    }
    function onWheel(event: WheelEvent): void {
        if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) latch(event);
    }
    function onSelection(): void {
        const el = root.value;
        const selection = typeof document !== "undefined" ? document.getSelection() : null;
        if (!el || !selection || selection.isCollapsed) return;
        if (selection.anchorNode && el.contains(selection.anchorNode)) read.value = true;
    }
    const onEnter = () => (hovered.value = true);
    const onLeave = () => (hovered.value = false);
    const onFocusIn = () => (focused.value = true);
    function onFocusOut(event: FocusEvent): void {
        const el = root.value;
        const next = event.relatedTarget;
        focused.value = !!el && next instanceof Node && el.contains(next);
    }
    const onVisibility = () => (tabHidden.value = document.visibilityState === "hidden");

    let observer: IntersectionObserver | null = null;

    onMounted(() => {
        const el = root.value;
        if (!el) return;
        el.addEventListener("pointerenter", onEnter);
        el.addEventListener("pointerleave", onLeave);
        el.addEventListener("focusin", onFocusIn);
        el.addEventListener("focusout", onFocusOut);
        el.addEventListener("pointerdown", latch);
        el.addEventListener("touchstart", latch, { passive: true });
        el.addEventListener("wheel", onWheel, { passive: true });
        el.addEventListener("keydown", onKey);
        document.addEventListener("selectionchange", onSelection);
        document.addEventListener("visibilitychange", onVisibility);
        if (typeof IntersectionObserver !== "undefined") {
            observer = new IntersectionObserver(
                (entries) => {
                    const entry = entries[entries.length - 1];
                    if (entry) inView.value = entry.intersectionRatio >= 0.5;
                },
                { threshold: [0, 0.5, 1] },
            );
            observer.observe(el);
        }
        arm();
    });

    onBeforeUnmount(() => {
        clear();
        const el = root.value;
        el?.removeEventListener("pointerenter", onEnter);
        el?.removeEventListener("pointerleave", onLeave);
        el?.removeEventListener("focusin", onFocusIn);
        el?.removeEventListener("focusout", onFocusOut);
        el?.removeEventListener("pointerdown", latch);
        el?.removeEventListener("touchstart", latch);
        el?.removeEventListener("wheel", onWheel);
        el?.removeEventListener("keydown", onKey);
        document.removeEventListener("selectionchange", onSelection);
        document.removeEventListener("visibilitychange", onVisibility);
        observer?.disconnect();
        observer = null;
    });

    return { playing, available, toggle };
}
