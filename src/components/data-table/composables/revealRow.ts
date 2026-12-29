/**
 * Bring a row a key has moved to into view, by the least distance, in every box that
 * scrolls it up and down, from the table's own out to the page. A row in view moves
 * nothing, and no box moves sideways. In the box the header sticks to, the row clears the
 * header. A box's `scroll-padding` and the row's `scroll-margin` count, as they do for
 * `scrollIntoView`; a margin that already clears the header is not added to it. The move
 * is made at once, whatever `scroll-behavior` a box has, so a held key queues none.
 */
export function revealRow(row: HTMLElement): void {
    const doc = row.ownerDocument;
    const page = doc.scrollingElement ?? doc.documentElement;
    const root = getComputedStyle(doc.documentElement);
    // The body's overflow is the page's while the root's is visible on both axes.
    const bodyIsPage = root.overflowX === "visible" && root.overflowY === "visible";
    const margin = getComputedStyle(row);
    // The header's cells stick in the first box round them that scrolls.
    let head = row.closest("table")?.querySelector("thead th");
    if (head && getComputedStyle(head).position !== "sticky") head = undefined;

    for (let box = parentOf(row); box; box = parentOf(box)) {
        const isPage = box === page || (box === doc.body && bodyIsPage);
        const style = getComputedStyle(isPage ? page : box);
        const overflow = !isPage ? style.overflowY : (bodyIsPage ? getComputedStyle(doc.body) : root).overflowY;
        const held = overflow === "hidden" || overflow === "clip";
        if (isPage ? !held : overflow === "auto" || overflow === "scroll") {
            const port = isPage ? page : box;
            const height = port.clientHeight;
            const top = isPage ? 0 : box.getBoundingClientRect().top + box.clientTop;
            let above = px(style.scrollPaddingTop, height) + px(margin.scrollMarginTop);
            if (head)
                above = Math.max(above, px(getComputedStyle(head).top, height) + head.getBoundingClientRect().height);
            const below = px(style.scrollPaddingBottom, height) + px(margin.scrollMarginBottom);
            const rect = row.getBoundingClientRect();
            const start = rect.top - top - above;
            const end = rect.bottom - top - height + below;
            // Hidden past one end alone; a row that covers the box stays.
            const by =
                start < -0.5 && end < 0
                    ? Math.floor(Math.max(start, end))
                    : end > 0.5 && start > 0
                      ? Math.ceil(Math.min(start, end))
                      : 0;
            if (by) port.scrollTo({ top: port.scrollTop + by, behavior: "instant" });
        }
        if (overflow !== "visible" && overflow !== "clip") head = undefined;
        // No box past a fixed one moves it.
        if (isPage || style.position === "fixed") return;
    }
}

/** A computed length or percentage in px; `auto` is none. */
const px = (value: string, whole = 0): number =>
    (parseFloat(value) || 0) * (value.endsWith("%") ? whole / 100 : 1);

/** The element round `el` in the page as drawn: its slot, its parent, or its shadow host. */
const parentOf = (el: Element): Element | null =>
    el.assignedSlot ?? el.parentElement ?? (el.getRootNode() as ShadowRoot).host ?? null;
