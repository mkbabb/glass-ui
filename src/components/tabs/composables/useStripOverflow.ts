import { nextTick, onBeforeUnmount, shallowRef, watch, type Ref } from "vue";

/* WHETHER THE STRIP'S TABS RUN PAST ITS BOX, and the selected tab kept in view while they
 * do. Bind the result to `data-overflow`; segmented.css makes the strip a scroller only
 * while it holds, because a scroll container ends the `touch-action` its ancestors set
 * (Pointer Events read it only up to the nearest scroll container), and a strip with
 * nothing to scroll must not lift a `touch-action: none` box's or a detented Sheet
 * header's restriction.
 *
 * The reading is the tabs' inline extent against the strip's content box: the span of
 * their layout boxes (`offset*`, as the dock reads its seats). A horizontal tab is never
 * narrower than its label (its `1fr` column's minimum is the tab's, the tab is `nowrap`,
 * and nothing clips it), so the tabs' span is the content's. A vertical strip's tabs take
 * its width, which segmented.css leaves at its longest label, so a vertical strip never
 * reads as overflowing. Layout boxes ignore transforms, so a strip in a sheet or a dialog
 * that scales in reads the same as at rest. Neither the span nor the room depends on
 * whether the strip scrolls (the strip's minimum is 0 in both states, and an offset is
 * read against the strip's unscrolled padding edge), so setting the attribute never
 * changes the reading. A strip's `scrollWidth` would: a scroller counts its end padding
 * and a box that does not scroll does not, so tabs that reach into the trim would read as
 * fitting until the strip scrolled and as overflowing after.
 *
 * A ResizeObserver on the strip and on each tab keeps it live: the strip resizes with its
 * container, and a tab resizes when its label or its font changes, which a strip already
 * at its cap would not show. Its first delivery is the first reading, after layout and
 * before paint.
 *
 * THE SELECTED TAB IN VIEW. While the strip scrolls, every reading and every change of
 * choice brings the selected tab whole into view, inside the scroll padding (the trim that
 * holds its ring). A strip that has just come into layout (its first reading, or out of
 * `display: none`) is at its tab from its first frame; one already on screen glides there
 * (`behavior: "auto"` takes segmented.css's `scroll-behavior`, smooth unless motion is
 * reduced). A tab already in view moves nothing, so a strip the reader has panned stays
 * where it is until its choice changes or it or one of its tabs resizes. */
export function useStripOverflow(
    strip: Ref<HTMLElement | null>,
    tabs: Ref<HTMLElement[]>,
    selected: () => number,
): Readonly<Ref<"" | undefined>> {
    const overflow = shallowRef<"" | undefined>(undefined);
    let observer: ResizeObserver | null = null;
    let observedStrip: HTMLElement | null = null;
    let observed: HTMLElement[] = [];
    // The strip's width at the last reading: 0 before the first and while it has no layout.
    let laidOut = 0;

    const reveal = (behavior: ScrollBehavior) => {
        const el = strip.value;
        const tab = tabs.value[selected()];
        if (!el || !tab?.isConnected || overflow.value === undefined) return;
        const style = getComputedStyle(el);
        const start = tab.offsetLeft - (parseFloat(style.scrollPaddingLeft) || 0);
        const end =
            tab.offsetLeft + tab.offsetWidth + (parseFloat(style.scrollPaddingRight) || 0) - el.clientWidth;
        // Half a pixel of slack: the scroll offset can be fractional while an offset is
        // whole pixels, and a tab flush within that is in view.
        const at = el.scrollLeft;
        if (start < at - 0.5) el.scrollTo({ left: start, behavior });
        else if (end > at + 0.5) el.scrollTo({ left: end, behavior });
    };

    const measure = () => {
        const el = strip.value;
        if (!el) return;
        let start = Infinity;
        let end = -Infinity;
        for (const tab of observed) {
            if (!tab.isConnected) continue;
            start = Math.min(start, tab.offsetLeft);
            end = Math.max(end, tab.offsetLeft + tab.offsetWidth);
        }
        const style = getComputedStyle(el);
        const room = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        // Each layout length is whole pixels, rounded, so a span within 1 px of the room
        // fits: the tabs then reach at most a pixel into the trim.
        overflow.value = end - start > room + 1 ? "" : undefined;
        const behavior: ScrollBehavior = laidOut > 0 ? "auto" : "instant";
        laidOut = el.clientWidth;
        // The attribute, and the scroller with it, lands at Vue's next flush.
        if (overflow.value === "") void nextTick(() => reveal(behavior));
    };

    watch(
        [strip, () => [...tabs.value]],
        ([el, list]) => {
            // A re-render refills the tab refs with the same buttons; nothing to re-observe.
            const same =
                observer !== null &&
                el === observedStrip &&
                list.length === observed.length &&
                list.every((t, i) => t === observed[i]);
            if (same) return;
            observer?.disconnect();
            observer = null;
            if (el !== observedStrip) laidOut = 0;
            observedStrip = el;
            observed = list;
            if (!el || typeof ResizeObserver === "undefined") return;
            observer = new ResizeObserver(measure);
            observer.observe(el);
            for (const tab of list) observer.observe(tab);
        },
        { flush: "post", immediate: true },
    );

    watch(selected, () => reveal("auto"), { flush: "post" });

    onBeforeUnmount(() => {
        observer?.disconnect();
        observer = null;
    });

    return overflow;
}
