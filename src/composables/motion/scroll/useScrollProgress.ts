// Scroll-driven 0..1 progress: an element passing through the viewport, or a scroller's
// own scroll from its top to its end.
import { onBeforeUnmount, onMounted, ref, unref, watch } from "vue";
import type { MaybeRef, Ref } from "vue";
import { createScrollReader, type ScrollReader } from "./scrollReader";

interface ViewportProgressConfig {
    /** Element whose vertical position maps to 0..1. */
    target: MaybeRef<HTMLElement | null>;
    scroller?: never;
    /** Pixel offset added to the mapped start. Negative values start earlier. */
    offset?: number;
    /**
     * When true, progress reaches 1 at the target's bottom rather than its
     * top. Default false — progress is 0 when target top is at viewport
     * bottom, 1 when target top reaches viewport top.
     */
    trackExit?: boolean;
    /** Attach the reader only while this source is truthy. */
    enabled?: MaybeRef<boolean>;
}

interface ScrollerProgressConfig {
    /**
     * An element with its own scroll port. Progress is its block scroll over its
     * scrollable extent: 0 at the top, 1 at the end, and 0 while it does not overflow.
     */
    scroller: MaybeRef<HTMLElement | null>;
    target?: never;
    offset?: never;
    trackExit?: never;
    /** Attach the reader only while this source is truthy. */
    enabled?: MaybeRef<boolean>;
}

type ScrollProgressConfig = ViewportProgressConfig | ScrollerProgressConfig;

/**
 * Map a target element's scroll position in the viewport to a reactive
 * `Ref<number>` in [0, 1]. Drives things like scroll-linked typography
 * axes, parallax depth, or progress indicators.
 *
 * THE READER ALWAYS ATTACHES. The prior form gated the whole machine behind a
 * module-load `supportsScrollTimeline()` probe, so on a supporting engine the
 * returned ref froze at its mount value while reading alive at every call site —
 * a silent inert arm, not a fallback (its ONE consumer opted out of it with
 * `reactive: true`, which is how the arm survived untested in both directions).
 * A CSS-authored axis belongs in the `.scroll-progress` recipe and never calls
 * this composable at all; a caller who wants the NUMBER gets the number.
 *
 * With `scroller` in place of `target`, the number is that element's own scroll: its
 * `scrollTop` over `scrollHeight − clientHeight`, read once per scroll frame and again
 * when the scroller or a child of it changes size, or a child is added or removed
 * (`ScrollProgressRim`'s input, say).
 */
export function useScrollProgress(
    options: ScrollProgressConfig,
): Ref<number> {
    if (options.scroller !== undefined) return scrollerProgress(options);
    const { offset = 0, trackExit = false } = options;
    const progress = ref(0);

    let rafId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let mounted = false;
    let listening = false;

    const isEnabled = (): boolean => unref(options.enabled ?? true);

    function computeProgress(): void {
        const el = unref(options.target);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh + offset;
        const end = trackExit ? -rect.height : 0;
        const span = start - end;
        if (span === 0) {
            progress.value = 0;
            return;
        }
        const raw = (start - rect.top) / span;
        progress.value = Math.max(0, Math.min(1, raw));
    }

    function schedule(): void {
        if (!isEnabled() || rafId) return;
        rafId = requestAnimationFrame(() => {
            rafId = 0;
            computeProgress();
        });
    }

    function start(): void {
        if (!mounted || listening || !isEnabled()) return;
        listening = true;
        computeProgress();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule, { passive: true });
        const el = unref(options.target);
        if (el && typeof ResizeObserver !== "undefined") {
            resizeObserver = new ResizeObserver(schedule);
            resizeObserver.observe(el);
        }
    }

    function stop(): void {
        if (listening) {
            listening = false;
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        }
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
        resizeObserver?.disconnect();
        resizeObserver = null;
    }

    onMounted(() => {
        mounted = true;
        start();
    });

    watch(
        () => unref(options.target),
        (el, prev) => {
            if (prev && resizeObserver) resizeObserver.unobserve(prev);
            if (el && resizeObserver) resizeObserver.observe(el);
            if (listening) schedule();
            else if (isEnabled()) computeProgress();
        },
    );

    watch(
        () => isEnabled(),
        (enabled) => {
            if (enabled) start();
            else stop();
        },
    );

    onBeforeUnmount(() => {
        mounted = false;
        stop();
    });

    return progress;
}

/**
 * A scroller's own 0..1: one coalesced scroll listener on it, a size observer on it and
 * each child, and a child-list observer that hands a child added later to the size
 * observer (a row appended at a column's end grows the extent with no scroll).
 */
function scrollerProgress(options: ScrollerProgressConfig): Ref<number> {
    const progress = ref(0);
    let reader: ScrollReader | null = null;
    let sizes: ResizeObserver | null = null;
    let children: MutationObserver | null = null;
    let mounted = false;

    const isEnabled = (): boolean => unref(options.enabled ?? true);
    const read = (r: ScrollReader): void => {
        const extent = r.extent();
        progress.value = extent > 0 ? Math.max(0, Math.min(1, r.position() / extent)) : 0;
    };

    function start(): void {
        const el = unref(options.scroller);
        if (!mounted || reader || !el || !isEnabled()) return;
        reader = createScrollReader(el, read);
        read(reader);
        if (typeof ResizeObserver !== "undefined") {
            const r = reader;
            const observed = new ResizeObserver(() => r.schedule());
            sizes = observed;
            observed.observe(el);
            for (const child of Array.from(el.children)) observed.observe(child);
            if (typeof MutationObserver !== "undefined") {
                children = new MutationObserver((records) => {
                    for (const record of records) {
                        for (const node of Array.from(record.addedNodes)) {
                            if (node.nodeType === 1) observed.observe(node as Element);
                        }
                        for (const node of Array.from(record.removedNodes)) {
                            if (node.nodeType === 1) observed.unobserve(node as Element);
                        }
                    }
                    // A text node added or removed changes the extent too.
                    r.schedule();
                });
                children.observe(el, { childList: true });
            }
        }
    }

    function stop(): void {
        reader?.stop();
        reader = null;
        sizes?.disconnect();
        sizes = null;
        children?.disconnect();
        children = null;
    }

    onMounted(() => {
        mounted = true;
        start();
    });
    watch(
        () => [unref(options.scroller), isEnabled()] as const,
        () => {
            stop();
            start();
        },
    );
    onBeforeUnmount(() => {
        mounted = false;
        stop();
    });

    return progress;
}
