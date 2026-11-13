// useFadingScroll — the JS fallback writer for the scroll-state-driven edge
// fade. The single shared scroll-aware measurement path (it generalizes the
// per-row measure loop into one writer).
//
// DUAL-PATH with a SINGLE writer (the `scroll-driven.css` / `useScrollProgress`
// discipline). The native `@supports (animation-timeline: scroll())` CSS recipe
// in `utilities/base.css` owns the visual axis on the compositor when the engine
// supports it; this composable is the feature-detected fallback that writes the
// SAME `--fade-start` / `--fade-end` mask-width customs. The two never both
// write: `supportsScrollTimeline()` gates the listener/observer machinery OFF on
// a supporting engine, so there is no double-feather.
//
// PRM is NOT an outer gate here (unlike `scroll-driven.css`). The edge fade is a
// LEGIBILITY cue, not motion — under `prefers-reduced-motion: reduce` it does
// not vanish; the discrete overflow-edge presence stays correct (the customs are
// written present-or-absent, the native side drops the interpolation, the
// fallback was always discrete). So this composable runs under PRM too.

import { onBeforeUnmount, onMounted, ref, unref } from "vue";
import type { MaybeRef, Ref } from "vue";
import { useResizeObserver } from "../../../composables/dom/useResizeObserver";
import { supportsScrollTimeline } from "../../../composables/motion/scroll/supportsCssTimeline";
import { SNAP_TOLERANCE } from "../constants";

type RtlScrollType = "negative" | "positive-ascending" | "positive-descending";

let rtlScrollType: RtlScrollType | undefined;

function getRtlScrollType(): RtlScrollType {
    if (rtlScrollType || typeof document === "undefined")
        return rtlScrollType ?? "negative";

    const port = document.createElement("div");
    const content = document.createElement("div");
    port.dir = "rtl";
    port.style.cssText =
        "position:absolute;inset:0 auto auto 0;visibility:hidden;width:4px;height:1px;overflow:scroll";
    content.style.width = "8px";
    port.append(content);
    document.body.append(port);

    if (port.scrollLeft > 0) rtlScrollType = "positive-descending";
    else {
        port.scrollLeft = 1;
        rtlScrollType = port.scrollLeft === 0 ? "negative" : "positive-ascending";
    }

    port.remove();
    return rtlScrollType;
}

/** Normalize every browser RTL scrollLeft model to distance from inline-start. */
export function normalizeHorizontalScrollLeft(
    scrollLeft: number,
    max: number,
    direction: string,
    type?: RtlScrollType,
): number {
    const rtlType = type ?? (direction === "rtl" ? getRtlScrollType() : undefined);
    const logical = direction !== "rtl"
        ? scrollLeft
        : rtlType === "negative"
          ? -scrollLeft
          : rtlType === "positive-descending"
            ? max - scrollLeft
            : scrollLeft;
    return Math.min(max, Math.max(0, logical));
}

export interface UseFadingScrollOptions {
    /** Scroll axis. `"x"` reads scrollLeft/Width; `"y"` reads scrollTop/Height; `"both"`
     *  writes the inline pair and the block pair (`--fade-block-*`). Default `"x"`. */
    axis?: MaybeRef<"x" | "y" | "both">;
    /** Feather the start edge once scrolled past the start. Default `true`. */
    fadeStart?: MaybeRef<boolean>;
    /** Feather the end edge while trailing overflow remains. Default `true`. */
    fadeEnd?: MaybeRef<boolean>;
}

export interface UseFadingScrollControls {
    /** True when this composable is the ACTIVE writer (the native timeline is absent). */
    readonly active: Readonly<Ref<boolean>>;
    /** Re-measure the scroll state and rewrite the customs. Safe to call manually. */
    measure: () => void;
    /** Detach all listeners/observers. Auto-called on unmount in a component scope. */
    stop: () => void;
}

/**
 * Drive the per-edge `--fade-start` / `--fade-end` mask-width customs off an
 * element's live scroll state, the JS fallback for the native `scroll(self)`
 * timeline. On a supporting engine this attaches NOTHING (the CSS recipe is the
 * sole writer); on a non-supporting engine it measures `scrollLeft/Top`,
 * `scrollWidth/Height − clientWidth/Height`, a `ResizeObserver` (the shared
 * `useResizeObserver` substrate) + a rAF-coalesced `scroll` listener, writing
 * `--fade-start = --fade-scroll-width` only past `scroll > 0` and `--fade-end`
 * only while trailing overflow remains. The customs default to `0px` (no
 * feather) so the at-rest no-overflow edge is SHARP.
 *
 * @param target the scroll-port element (the same element the CSS customs apply to)
 */
export function useFadingScroll(
    target: MaybeRef<HTMLElement | null>,
    options: UseFadingScrollOptions = {},
): UseFadingScrollControls {
    const { axis = "x", fadeStart = true, fadeEnd = true } = options;

    // The composable is the ACTIVE writer only when the native timeline is
    // absent. On a supporting engine `active` is false and nothing attaches.
    const active = ref(!supportsScrollTimeline());

    let rafId = 0;
    let resizeStop: (() => void) | null = null;

    function applyEdges(start: boolean, end: boolean, block = false): void {
        const el = unref(target);
        if (!el) return;
        // The customs read `var(--fade-scroll-width)` for a feathered edge and
        // `0px` for a sharp one — the same two endpoints the native
        // `animation-range` interpolates between.
        const [a, b] = block ? ["--fade-block-start", "--fade-block-end"] : ["--fade-start", "--fade-end"];
        el.style.setProperty(a, start ? "var(--fade-scroll-width)" : "0px");
        el.style.setProperty(b, end ? "var(--fade-scroll-width)" : "0px");
    }

    function measure(): void {
        if (unref(axis) === "both") {
            measureAxis(true);
            measureAxis(false, true);
            return;
        }
        measureAxis(unref(axis) === "x");
    }

    function measureAxis(horizontal: boolean, block = false): void {
        const el = unref(target);
        if (!el) return;
        const max =
            horizontal
                ? el.scrollWidth - el.clientWidth
                : el.scrollHeight - el.clientHeight;
        const pos = horizontal
            ? normalizeHorizontalScrollLeft(
                  el.scrollLeft,
                  max,
                  getComputedStyle(el).direction,
              )
            : Math.min(max, Math.max(0, el.scrollTop));
        const atStart = pos <= SNAP_TOLERANCE;
        const atEnd = pos >= max - SNAP_TOLERANCE;
        // An axis with nothing to scroll is sharp at both ends.
        const scrolls = max > 0;
        applyEdges(
            unref(fadeStart) && scrolls && !atStart,
            unref(fadeEnd) && scrolls && !atEnd,
            block,
        );
    }

    // rAF-coalesce the scroll handler — a single in-flight frame per burst. This
    // is the `useScrollProgress` fallback idiom (a one-shot coalescing guard, NOT
    // a free-running `useRAFLoop`, which would burn frames while the strip sits
    // idle — the scroll fade only needs a measure on the scroll/resize edge).
    function onScroll(): void {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
            rafId = 0;
            measure();
        });
    }

    function attach(): void {
        const el = unref(target);
        if (!el) return;
        el.addEventListener("scroll", onScroll, { passive: true });
        // Width/height changes shift the overflow extent — re-measure on resize
        // via the shared substrate (rAF-batched dispatch built in).
        const ro = useResizeObserver(target as Ref<HTMLElement | null>, measure);
        resizeStop = ro.stop;
        measure();
    }

    function stop(): void {
        const el = unref(target);
        el?.removeEventListener("scroll", onScroll);
        resizeStop?.();
        resizeStop = null;
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
        }
    }

    onMounted(() => {
        if (!active.value) return; // native timeline owns the axis — attach nothing
        attach();
    });
    onBeforeUnmount(stop);

    return { active, measure, stop };
}
