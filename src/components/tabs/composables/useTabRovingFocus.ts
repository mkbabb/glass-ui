import { computed, ref, watch } from "vue";
import type { ComputedRef, Ref } from "vue";
import { deepActive } from "../../_shared/focus";
import type { SelectionValue } from "../../_shared/selection";

const SCROLLS = new Set(["auto", "scroll", "overlay"]);

/**
 * Scroll `item` into view in its nearest scroll container, and nothing past it. That is
 * the nearest ancestor that scrolls on either axis (its overflow there is `auto`,
 * `scroll` or `overlay`, and its content is larger than its box), or the page's scroller
 * when none does. A strip with a run of its own scrolls that run; a strip that wraps, or
 * runs on in a pane or the page, scrolls the pane or the page. The walk crosses shadow
 * roots, and it ends at a fixed surface, since no scroller past one moves it. Each axis
 * the container scrolls on moves by the least distance that shows the whole item inside
 * the container's `scroll-padding`, and only if part of the item is hidden, so an item
 * already in view moves nothing. `scrollIntoView` would scroll every scroller around the
 * item, the page included.
 */
export function revealInScroller(item: HTMLElement): void {
    const doc = item.ownerDocument;
    const page = doc.scrollingElement ?? doc.documentElement;
    // The body's overflow passes to the page when the root's is visible on both axes, so
    // the body is then the page and the walk ends there. Otherwise the body keeps its own
    // overflow and is tested as any element: a page may scroll on the body.
    const root = getComputedStyle(doc.documentElement);
    const bodyIsPage = root.overflowX === "visible" && root.overflowY === "visible";
    let box: Element = page;
    for (
        let el = layoutParent(item);
        el && el !== page && !(el === doc.body && bodyIsPage);
        el = layoutParent(el)
    ) {
        const { overflowX, overflowY, position } = getComputedStyle(el);
        if (
            (SCROLLS.has(overflowX) && el.scrollWidth > el.clientWidth) ||
            (SCROLLS.has(overflowY) && el.scrollHeight > el.clientHeight)
        ) {
            box = el;
            break;
        }
        if (position === "fixed") return;
    }
    const style = getComputedStyle(box);
    // The page takes its overflow from the root, or from the body when the root's is
    // visible; a held axis (glass's scroll lock, a site's `overflow-x: hidden`) stays.
    const view = box !== page ? style : bodyIsPage ? getComputedStyle(doc.body) : root;
    const moves = (overflow: string) =>
        box === page ? overflow !== "hidden" && overflow !== "clip" : SCROLLS.has(overflow);
    const frame = box === page ? null : box.getBoundingClientRect();
    const x0 = frame ? frame.left + box.clientLeft : 0;
    const y0 = frame ? frame.top + box.clientTop : 0;
    const w = box.clientWidth;
    const h = box.clientHeight;
    const pad = (value: string, size: number) =>
        value.endsWith("%") ? (parseFloat(value) / 100) * size : parseFloat(value) || 0;
    const rect = item.getBoundingClientRect();
    const left = moves(view.overflowX)
        ? nearest(
              rect.left - x0 - pad(style.scrollPaddingLeft, w),
              rect.right - x0 - w + pad(style.scrollPaddingRight, w),
          )
        : 0;
    const top = moves(view.overflowY)
        ? nearest(
              rect.top - y0 - pad(style.scrollPaddingTop, h),
              rect.bottom - y0 - h + pad(style.scrollPaddingBottom, h),
          )
        : 0;
    if (left !== 0 || top !== 0) box.scrollBy({ left, top });
}

/** The box an element is laid out in: its slot, its parent, or its shadow root's host. */
function layoutParent(el: Element): Element | null {
    return el.assignedSlot ?? el.parentElement ?? (el.getRootNode() as ShadowRoot).host ?? null;
}

/** The least move along one axis that shows a box standing `start` past the port's
 *  start edge (below 0 when hidden there) and `end` past its end edge (above 0 when
 *  hidden there): none when the box is in view, or when it covers the whole port. */
function nearest(start: number, end: number): number {
    if (start < 0 === end > 0) return 0;
    return start < 0 ? Math.max(start, end) : Math.min(start, end);
}

/**
 * The minimal roving option shape reads only `value` + `disabled`, decoupling it
 * from `SegmentedTabOption` so the shared
 * headless `useSelectionGroup` can compose it VERBATIM over its generic option
 * type). Any richer option (the tabs' `SegmentedTabOption`) is structurally
 * assignable.
 *
 * Generic in the value scalar, defaulting to `string` (BK #84 C-1). The machine
 * only compares values with `===` and interpolates them into a reset key, so it is
 * indifferent to which scalar it carries — but a callback parameter is
 * contravariant, so `select` could not simply be widened in place without breaking
 * every narrower caller. The type variable is what lets `<ToggleGroup>` pass
 * `SelectionValue` and `<SegmentedTabs>` keep `string`, from one machine.
 */
export interface RovingSelectionOption<V extends SelectionValue = string> {
    value: V;
    disabled?: boolean;
}

export type TabActivation = "automatic" | "manual";

/**
 * The arrow model. `axis` is a tablist's and a toolbar's: the orientation's two arrows
 * move and the cross pair does nothing. `grid` is a radio group's, where every arrow
 * moves: Left and Right step in order (flipped in a right-to-left page), Up and Down go
 * to the nearest enabled item in the next row, and step in order where there is none.
 * Rows are read from layout at the key, so no column count is asked for.
 */
export type RovingArrows = "axis" | "grid";

/**
 * Package-private composable for `SegmentedTabs.vue` (the
 * roving-focus/responsive carve). The WAI-ARIA tablist/toolbar
 * roving-tabindex keyboard machine lives here, held under the
 * no-god-module bound. It is composed VERBATIM inside the shared
 * headless `useSelectionGroup` (the dock IS SegmentedTabs/ToggleGroup wearing
 * chrome — ONE roving machine, never re-forked). The SFC IMPORTS it and binds
 * `:tabindex="rovingTabindex(idx)"` + `@keydown="onStripKeydown"` in its template.
 *
 * EXACTLY ONE tab remains in the focus order. Automatic activation keeps that tabstop
 * on the selection; manual activation moves it independently and commits only on
 * Enter/Space. The arrow axis derives from `isVertical`, Home/End jump, navigation
 * wraps, and disabled options are skipped. This keyboard contract is never gated by
 * pointer motion.
 */
export interface UseTabRovingFocusParams<V extends SelectionValue = string> {
    /** The options the strip renders (index-aligned to `buttonRefs`). */
    stripOptions: ComputedRef<readonly RovingSelectionOption<V>[]>;
    /** The value the strip renders (the ONE tabstop anchor). */
    stripValue: ComputedRef<V | undefined>;
    /** True for the vertical (block-axis) orientation — flips the arrow axis. */
    isVertical: ComputedRef<boolean>;
    /** Automatic selection-follows-focus or manual Enter/Space activation. */
    activation: ComputedRef<TabActivation>;
    /** Per-option button refs, index-aligned to `stripOptions`. */
    buttonRefs: Ref<HTMLElement[]>;
    /** The SFC's selection handler (focus-follows activation → model write + squish). */
    select: (value: V, idx: number) => void;
    /** The arrow model; `axis` when omitted. */
    arrows?: ComputedRef<RovingArrows>;
}

export interface UseTabRovingFocusReturn {
    /** The selected index in the rendered strip. */
    activeIndex: ComputedRef<number>;
    /** The roving tabindex for option `idx`: exactly one `0`, all others `-1`. */
    rovingTabindex: (idx: number) => number;
    /** The strip-root keydown handler (axis-derived arrows + Home/End). */
    onStripKeydown: (e: KeyboardEvent) => void;
}

export function useTabRovingFocus<V extends SelectionValue = string>(
    params: UseTabRovingFocusParams<V>,
): UseTabRovingFocusReturn {
    const { stripOptions, stripValue, isVertical, activation, buttonRefs, select } =
        params;

    // The selected index in the rendered strip. If selection is absent or disabled,
    // anchor roving focus on the first enabled item; a fully-disabled strip has no
    // dishonest tab stop.
    const activeIndex = computed(() => {
        const idx = stripOptions.value.findIndex(
            (o) => o.value === stripValue.value,
        );
        if (idx >= 0 && !stripOptions.value[idx]?.disabled) return idx;
        return stripOptions.value.findIndex((option) => !option.disabled);
    });

    const focusedIndex = ref(activeIndex.value);
    const focusResetKey = computed(() =>
        [
            stripValue.value ?? "",
            ...stripOptions.value.map(
                (option) => `${option.value}:${option.disabled ? "1" : "0"}`,
            ),
        ].join("\u0000"),
    );
    watch(
        focusResetKey,
        () => {
            // A controlled selection update must not steal manual focus already
            // inside the strip. Outside the strip, the next Tab entry follows the
            // newly-selected (or first enabled) item.
            const activeElement = deepActive();
            const domIndex = buttonRefs.value.findIndex(
                (button, index) =>
                    button === activeElement && !stripOptions.value[index]?.disabled,
            );
            focusedIndex.value = domIndex >= 0 ? domIndex : activeIndex.value;
        },
        { flush: "post" },
    );

    const tabstopIndex = computed(() =>
        activation.value === "manual" &&
        focusedIndex.value >= 0 &&
        !stripOptions.value[focusedIndex.value]?.disabled
            ? focusedIndex.value
            : activeIndex.value,
    );

    // The roving tabindex follows selection automatically or focus in manual mode.
    function rovingTabindex(idx: number): number {
        return idx === tabstopIndex.value ? 0 : -1;
    }

    // The browser's own reveal of a focused element scrolls every scroller around it,
    // the page included, so the focus move scrolls nothing and the item is revealed in
    // its nearest scroll container. Manual activation moves focus without a select, so
    // the reveal belongs here as well as to the select.
    function focusOption(idx: number) {
        const option = stripOptions.value[idx];
        if (!option || option.disabled) return;
        focusedIndex.value = idx;
        const button = buttonRefs.value[idx];
        if (button) {
            button.focus({ preventScroll: true });
            revealInScroller(button);
        }
        if (activation.value === "automatic") select(option.value, idx);
    }

    // Whether a key may land on option `idx`: it is enabled and, among tiles, it has a box,
    // since a family of tiles may be folded away. Where nothing is laid out, all count.
    function reachable(idx: number): boolean {
        const option = stripOptions.value[idx];
        if (!option || option.disabled) return false;
        if (params.arrows?.value !== "grid") return true;
        const boxed = (el?: HTMLElement) => (el?.getBoundingClientRect().height ?? 0) > 0;
        return boxed(buttonRefs.value[idx]) || !buttonRefs.value.some(boxed);
    }

    // Move focus to (and activate) the next enabled tab in `dir` (+1/-1), wrapping.
    function focusEnabled(fromIdx: number, dir: 1 | -1) {
        const n = stripOptions.value.length;
        if (n === 0) return;
        for (let step = 1; step <= n; step++) {
            const idx = (fromIdx + dir * step + n * step) % n;
            if (reachable(idx)) {
                focusOption(idx);
                return;
            }
        }
    }

    // The enabled item in the next row in `dir` (+1 below, -1 above) whose centre is
    // nearest `fromIdx`'s on the inline axis, or -1 when no row lies that way. The next
    // row is the nearest item past the origin's centre line together with every item that
    // shares a centre line with it, so items of unequal height stay one row.
    function rowNeighbour(fromIdx: number, dir: 1 | -1): number {
        const at = buttonRefs.value[fromIdx]?.getBoundingClientRect();
        if (!at) return -1;
        const mid = (r: DOMRect) => r.top + r.height / 2;
        const centre = (r: DOMRect) => r.left + r.width / 2;
        const beyond = buttonRefs.value
            .map((el, idx) => ({ idx, r: el.getBoundingClientRect() }))
            .filter(({ idx }) => idx !== fromIdx && reachable(idx))
            .map((c) => ({ ...c, gap: dir === 1 ? c.r.top - mid(at) : mid(at) - c.r.bottom }))
            .filter((c) => c.gap > 0)
            .sort((a, b) => a.gap - b.gap);
        const lead = beyond[0]?.r;
        if (!lead) return -1;
        const holds = (a: DOMRect, b: DOMRect) => mid(b) >= a.top && mid(b) <= a.bottom;
        const row = beyond.filter((c) => holds(lead, c.r) || holds(c.r, lead));
        const off = (r: DOMRect) => Math.abs(centre(r) - centre(at));
        return row.reduce((best, c) => (off(c.r) < off(best.r) ? c : best)).idx;
    }

    // Move focus to (and activate) the first/last enabled tab.
    function focusEdge(edge: "first" | "last") {
        const n = stripOptions.value.length;
        const range =
            edge === "first"
                ? Array.from({ length: n }, (_, i) => i)
                : Array.from({ length: n }, (_, i) => n - 1 - i);
        for (const idx of range) {
            if (reachable(idx)) {
                focusOption(idx);
                return;
            }
        }
    }

    function onStripKeydown(e: KeyboardEvent) {
        const targetIndex = buttonRefs.value.indexOf(e.target as HTMLElement);
        const from =
            targetIndex >= 0 && !stripOptions.value[targetIndex]?.disabled
                ? targetIndex
                : tabstopIndex.value;
        // Axis-derived next/prev keys: vertical strips navigate on the BLOCK axis
        // (ArrowDown/Up), horizontal on the INLINE axis (ArrowRight/Left).
        const nextKey = isVertical.value ? "ArrowDown" : "ArrowRight";
        const prevKey = isVertical.value ? "ArrowUp" : "ArrowLeft";
        const currentTarget = e.currentTarget as HTMLElement | null;
        const computedDirection = currentTarget
            ? getComputedStyle(currentTarget).direction
            : "";
        const declaredDirection = currentTarget
            ?.closest<HTMLElement>("[dir]")
            ?.getAttribute("dir")
            ?.toLowerCase();
        const rtl =
            (!isVertical.value || params.arrows?.value === "grid") &&
            (computedDirection === "rtl" || declaredDirection === "rtl");
        const nextDirection: 1 | -1 = rtl ? -1 : 1;
        if (params.arrows?.value === "grid" && /^Arrow(Up|Down|Left|Right)$/.test(e.key)) {
            e.preventDefault();
            const across = e.key === "ArrowRight" || e.key === "ArrowLeft";
            const forward = e.key === "ArrowRight" || e.key === "ArrowDown";
            const dir: 1 | -1 = forward === (across && rtl) ? -1 : 1;
            const row = across ? -1 : rowNeighbour(from, dir);
            if (row >= 0) focusOption(row);
            else focusEnabled(from, dir);
            return;
        }
        switch (e.key) {
            case nextKey:
                e.preventDefault();
                focusEnabled(from, nextDirection);
                break;
            case prevKey:
                e.preventDefault();
                focusEnabled(from, nextDirection === 1 ? -1 : 1);
                break;
            case "Home":
                e.preventDefault();
                focusEdge("first");
                break;
            case "End":
                e.preventDefault();
                focusEdge("last");
                break;
            case "Enter":
            case " ": {
                if (activation.value !== "manual") break;
                e.preventDefault();
                const option = stripOptions.value[from];
                if (option && !option.disabled) {
                    focusedIndex.value = from;
                    select(option.value, from);
                }
                break;
            }
            default:
                break;
        }
    }

    return { activeIndex, rovingTabindex, onStripKeydown };
}
