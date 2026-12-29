// useScrollChrome: a floating bar's collapse, as a state.
//
// Scroll down and the bar collapses; turn back up, or reach the top, and it expands. The
// scroll sets one attribute, `data-collapsed`, on the bar once per change of direction, and
// `.scroll-chrome` (styles/scroll-chrome.css) plays each change on one curve. Nothing is
// written while the scroll merely moves, so the bar never stands part way between its two
// states.
//
// It composes `useScrollTrigger`, the one scroll reader, for the direction (committed once
// the scroll has held it for `flipDeltaPx`) and for the crossing of the top. Reaching the
// top counts as a turn up, so a scroll that rocks across it collapses the bar only once it
// has gone down `flipDeltaPx` again. A bar stays expanded unless its page asks for the
// collapse (`collapseOnScroll`): a bar that comes and goes costs the reader a second look
// for it.
//
// Reduced motion is the stylesheet's: there the change is a fade.
//
// It imports `vue` alone, so it ships on the engine-free `/motion-core` subpath.

import {
    computed,
    toValue,
    watch,
    type ComponentPublicInstance,
    type ComputedRef,
    type MaybeRefOrGetter,
    type Ref,
} from "vue";
import { useScrollTrigger } from "./useScrollTrigger";
import { asElement } from "../core/asElement";

export interface UseScrollChromeOptions {
    /** Collapse on scroll. Default false: the bar stays expanded. */
    collapseOnScroll?: boolean;
    /** How far (px) the scroll holds a new direction before it counts. Default 8. */
    flipDeltaPx?: number;
    /**
     * The bar (a dock, a header): the element, or a component whose root is one. It
     * carries `data-collapsed` while the bar is collapsed. Without it, bind `collapsed`.
     */
    chromeRef?: MaybeRefOrGetter<HTMLElement | ComponentPublicInstance | null>;
}

export interface UseScrollChromeReturn {
    /** True while the bar is collapsed. */
    collapsed: ComputedRef<boolean>;
    /** The scroll's direction, once it has held for `flipDeltaPx`. "up" at the top. */
    direction: Ref<"down" | "up" | null>;
    /** Read the scroll again, after a resize or a layout change. */
    recalculate: () => void;
}

/** The top of the page (px): within it the bar is always expanded. */
const TOP_PX = 8;

/**
 * Collapse a floating bar as the page scrolls down and expand it as the page turns back up.
 *
 * @example
 * ```ts
 * const header = ref<HTMLElement | null>(null)
 * useScrollChrome(() => window, { collapseOnScroll: true, chromeRef: header })
 * // <header ref="header" class="scroll-chrome">
 * ```
 */
export function useScrollChrome(
    scrollContainer: MaybeRefOrGetter<HTMLElement | Window | null>,
    opts: UseScrollChromeOptions = {},
): UseScrollChromeReturn {
    const { collapseOnScroll = false, flipDeltaPx = 8, chromeRef } = opts;

    const { direction, recalculate: readAgain } = useScrollTrigger(scrollContainer, {
        flipDeltaPx,
        trackProgress: false,
        triggers: [{ at: TOP_PX }],
        onLeave: settleTop,
    });

    // At the top the direction is up, whatever step reached it.
    function settleTop(): void {
        if (direction.value !== "down") return;
        const source = toValue(scrollContainer);
        const at = source instanceof HTMLElement ? source.scrollTop : window.scrollY;
        if (at < TOP_PX) direction.value = "up";
    }
    // A flip distance shorter than the top is deep commits "down" inside it.
    watch(direction, settleTop, { flush: "sync" });

    const collapsed = computed(() => collapseOnScroll && direction.value === "down");

    let warned = false;
    watch(
        [collapsed, () => toValue(chromeRef)] as const,
        ([down, chrome]) => {
            if (chrome == null) return;
            const el = asElement(chrome);
            if (el) {
                el.toggleAttribute("data-collapsed", down);
            } else if (!warned) {
                warned = true;
                console.warn(
                    "[useScrollChrome] chromeRef is a component whose root is not an element, " +
                        "so the bar cannot collapse. Pass an element ref, or give the component one root.",
                );
            }
        },
        { immediate: true, flush: "post" },
    );

    function recalculate(): void {
        readAgain();
        settleTop();
    }

    return { collapsed, direction, recalculate };
}
