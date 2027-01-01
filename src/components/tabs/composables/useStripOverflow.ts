import { computed, nextTick, onBeforeUnmount, shallowRef, watch, type Ref } from "vue";

/* WHETHER THE STRIP'S TABS RUN PAST ITS BOX, and the selected tab kept in view while they
 * do. Bind `overflow` to `data-overflow`; segmented.css makes the strip a scroller only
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
 * where it is until its choice changes or it or one of its tabs resizes.
 *
 * EACH END. `start` and `end` say whether members are hidden past that end of the scroller,
 * its inline start and end, so where the scroller runs right to left (by a `dir` attribute
 * or a CSS `direction`) the start is the right. An
 * IntersectionObserver rooted on the scroller watches the first and the last member, so no
 * scroll listener runs and an end is written only when it flips. Its root margin of 1 px is
 * the same slack the overflow reading keeps: a member within a pixel of the edge is in
 * view. `pan(n)` brings the member n places past the first one wholly in view to the
 * scroller's start (n < 0 goes back), on the scroller's own `scroll-behavior`. The
 * members' offsets are read against the scroller, so the scroller is their offset parent
 * (`position: relative`).
 *
 * `selected` is optional for a scroller with no selection to keep in view. */
export interface StripOverflow {
    /** `""` while the members run past the scroller, `undefined` otherwise: bind it to
     *  `data-overflow`. */
    overflow: Readonly<Ref<"" | undefined>>;
    /** Whether members are hidden past the scroller's inline start. */
    start: Readonly<Ref<boolean>>;
    /** Whether members are hidden past the scroller's inline end. */
    end: Readonly<Ref<boolean>>;
    /** Pan by `n` members, toward the end for n > 0 and toward the start for n < 0. */
    pan: (n: number) => void;
}

/** The members' overflow past the scroller, each end apart, and the pan. */
export function useStripOverflow(
    strip: Ref<HTMLElement | null>,
    tabs: Ref<HTMLElement[]>,
    selected?: () => number,
): StripOverflow {
    const { overflow, start, end, pan } = useStripReading(strip, tabs, selected);
    return { overflow, start, end, pan };
}

/** The reading SegmentedTabs' feather draws from: the same reading, with
 *  - `width`, the scroller's visible width (`clientWidth`, 0 before the first reading),
 *    which sizes the mask's window;
 *  - `rtl`, whether the scroll runs from the right, from the scroller's computed
 *    `direction`. It is the one reading of direction the feather's sides and `pan()`
 *    share, so a `dir` attribute and a CSS `direction` read alike. It is read at each
 *    reading, each end that flips and each pan, and again whenever `readDirection()` is
 *    called: SegmentedTabs calls it when its port signals a turn;
 *  - `feather`, whether the feather is drawn: from the first reading that overflows until
 *    the ramps on `port` have narrowed to 0 after the strip stops overflowing, so the
 *    feather never leaves in one frame and a strip that fits has no mask at rest. The
 *    ramps are the port's own transitions of a custom property, so their names live in
 *    segmented.css alone; with no port (the public reader) nothing is waited on and no
 *    animation is read.
 *  The package exports `useStripOverflow` only, so these stay inside glass. */
export function useStripReading(
    strip: Ref<HTMLElement | null>,
    tabs: Ref<HTMLElement[]>,
    selected: () => number = () => -1,
    port?: Ref<HTMLElement | null>,
): StripOverflow & {
    width: Readonly<Ref<number>>;
    rtl: Readonly<Ref<boolean>>;
    feather: Readonly<Ref<boolean>>;
    readDirection: () => void;
    /** Whether the strip has been in layout since a frame before this one. */
    seen: () => boolean;
} {
    const overflow = shallowRef<"" | undefined>(undefined);
    const width = shallowRef(0);
    const rtl = shallowRef(false);
    const feather = shallowRef(false);
    // Whether the first and the last member are wholly in view, by the end observer.
    const firstWhole = shallowRef(true);
    const lastWhole = shallowRef(true);
    let observer: ResizeObserver | null = null;
    let ends: IntersectionObserver | null = null;
    let observedStrip: HTMLElement | null = null;
    let observed: HTMLElement[] = [];
    // The strip's width at the last reading: 0 before the first and while it has no layout.
    let laidOut = 0;
    // The frame of its first one. The document's clock stands still within a frame.
    let since: unknown;
    const clock = () => document.timeline?.currentTime;

    const readDirection = (el: HTMLElement, style = getComputedStyle(el)) =>
        (rtl.value = style.direction === "rtl");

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
        // A strip with no layout (under `display: none`, or out of the document) has no
        // width and no offsets to read: its last reading stands until it is laid out again.
        if (el.clientWidth === 0) {
            laidOut = 0;
            return;
        }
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
        // The feather lands with the first overflowing reading; it leaves below.
        if (overflow.value === "") feather.value = true;
        const behavior: ScrollBehavior = laidOut > 0 ? "auto" : "instant";
        if (laidOut === 0) since = clock();
        laidOut = el.clientWidth;
        width.value = laidOut;
        readDirection(el, style);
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
            ends?.disconnect();
            ends = null;
            if (el !== observedStrip) laidOut = 0;
            observedStrip = el;
            observed = list;
            if (!el) return;
            if (typeof ResizeObserver !== "undefined") {
                observer = new ResizeObserver(measure);
                observer.observe(el);
                for (const tab of list) observer.observe(tab);
            }
            const first = list[0];
            const last = list[list.length - 1];
            if (!first || !last || typeof IntersectionObserver === "undefined") return;
            ends = new IntersectionObserver(
                (entries) => {
                    // Hidden, every member reads out of view; the ends keep their last reading.
                    if (el.clientWidth === 0) return;
                    readDirection(el);
                    for (const entry of entries) {
                        const whole = entry.isIntersecting && entry.intersectionRatio >= 1;
                        if (entry.target === first) firstWhole.value = whole;
                        if (entry.target === last) lastWhole.value = whole;
                    }
                },
                { root: el, rootMargin: "1px", threshold: 1 },
            );
            ends.observe(first);
            if (last !== first) ends.observe(last);
        },
        { flush: "post", immediate: true },
    );

    watch(selected, () => reveal("auto"), { flush: "post" });

    // When the strip stops overflowing, the ends' attributes leave at the same flush and
    // their ramps narrow over their transition; the feather goes once those transitions
    // end, or at once if no ramp was open. A strip that overflows again meanwhile keeps it.
    // A ramp is a transition of a custom property on the port itself (its direction signal,
    // `left`, is not one).
    let settling = 0;
    const isRamp = (a: Animation) =>
        ((a as CSSTransition).transitionProperty ?? "").startsWith("--");
    watch(
        overflow,
        (now) => {
            const token = ++settling;
            if (now === "" || !feather.value) return;
            // Reading the animations flushes the style, which starts the ramps' transitions.
            const ramps = port?.value?.getAnimations?.().filter(isRamp) ?? [];
            void Promise.allSettled(ramps.map((a) => a.finished)).then(() => {
                if (token === settling) feather.value = false;
            });
        },
        { flush: "post" },
    );

    const pan = (n: number) => {
        const el = strip.value;
        const list = observed.filter((tab) => tab.isConnected);
        if (!el || !list.length || !n) return;
        const style = getComputedStyle(el);
        // Read along the inline axis from the scroller's start edge. Offsets and the scroll
        // position are physical, and the scrollport is [scrollLeft, scrollLeft +
        // clientWidth] in offset space either way (under rtl `scrollLeft` runs from 0 down),
        // so rtl mirrors both about the scrollport.
        const rtl = readDirection(el, style);
        const pad = parseFloat(rtl ? style.scrollPaddingRight : style.scrollPaddingLeft) || 0;
        const startOf = (tab: HTMLElement) =>
            rtl ? el.clientWidth - tab.offsetLeft - tab.offsetWidth : tab.offsetLeft;
        const at = (rtl ? -el.scrollLeft : el.scrollLeft) + pad - 0.5;
        let from = list.findIndex((tab) => startOf(tab) >= at);
        if (from < 0) from = list.length - 1;
        const to = list[Math.max(0, Math.min(list.length - 1, from + n))]!;
        const left = startOf(to) - pad;
        el.scrollTo({ left: rtl ? -left : left, behavior: "auto" });
    };

    onBeforeUnmount(() => {
        observer?.disconnect();
        observer = null;
        ends?.disconnect();
        ends = null;
    });

    return {
        overflow,
        // An end hides members only while the strip runs past its box, so a strip that is
        // out of layout reads no cut end.
        start: computed(() => overflow.value === "" && !firstWhole.value),
        end: computed(() => overflow.value === "" && !lastWhole.value),
        width,
        rtl,
        feather,
        readDirection: () => {
            if (strip.value) readDirection(strip.value);
        },
        seen: () => laidOut > 0 && since !== clock(),
        pan,
    };
}
