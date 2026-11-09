import { onBeforeUnmount, shallowRef, watch, type ShallowRef } from "vue";

/**
 * THE SHEET WIDTH (U/B7 D-6). Below 30rem an overlay has no width to sit beside
 * what the reader was choosing for, so it covers the page as a sheet. A sheet hides
 * the page, so it wears the surface axis's opaque rung (the solid `--card` plate, no
 * backdrop). The width is a fact of the viewport, read here once for every overlay
 * that has a sheet form; no content component carries a material prop for it.
 *
 * The query is held only while the overlay is open, so a closed overlay keeps no
 * listener; it is read synchronously on open, before the content renders.
 */
const SHEET_QUERY = "(width < 30rem)";

export function useSheetWidth(open: () => boolean): Readonly<ShallowRef<boolean>> {
    const sheet = shallowRef(false);
    let query: MediaQueryList | null = null;
    const sync = () => {
        sheet.value = query?.matches ?? false;
    };
    const release = () => {
        query?.removeEventListener("change", sync);
        query = null;
    };
    watch(
        open,
        (isOpen) => {
            release();
            if (isOpen && typeof window !== "undefined" && typeof window.matchMedia === "function") {
                query = window.matchMedia(SHEET_QUERY);
                query.addEventListener("change", sync);
            }
            sync();
        },
        { immediate: true, flush: "sync" },
    );
    onBeforeUnmount(release);
    return sheet;
}

/** The sheet's side and foot gutter: the plate's own pad above the screen edge. */
export const SHEET_GUTTER = 16;

/**
 * WHERE A SHEET STANDS (design pass 6, P6-filters-9). A phone sheet keeps a 16px
 * gutter from the screen's sides and foot, and when a dock is seated along the foot
 * it stands on the dock's top edge instead of covering it. The answer is a zero-height
 * reference rectangle for floating-ui: the sheet opens upward from it at its width.
 *
 * `docks` are the bounding boxes of the mounted glass docks; only one seated in the
 * lower half of the viewport is a foot dock. Pure, so the arithmetic is testable
 * without a layout engine.
 */
export function sheetFootRect(
    viewport: { width: number; height: number },
    docks: readonly Pick<DOMRect, "top" | "bottom" | "height">[] = [],
): DOMRect {
    let foot = viewport.height - SHEET_GUTTER;
    for (const dock of docks) {
        if (dock.height > 0 && dock.top > viewport.height / 2 && dock.bottom <= viewport.height + 1) {
            foot = Math.min(foot, dock.top - SHEET_GUTTER / 2);
        }
    }
    return new DOMRect(SHEET_GUTTER, foot, Math.max(0, viewport.width - 2 * SHEET_GUTTER), 0);
}
