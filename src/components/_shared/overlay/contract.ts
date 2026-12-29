/**
 * THE OVERLAY CONTRACT: how high each overlay stands, how near the edge it comes, what
 * closes it and which box holds it. Every overlay reads its answers here.
 *
 * - `z`: the rung it stands on. One opened from inside another stands at least one step
 *   above that one (`layer.ts`).
 * - `gap`: the token that holds the space to its trigger. A `sideOffset` of the site's own
 *   wins.
 * - `escape`: one Escape closes the newest open overlay and no other. It marks the key as
 *   handled, so a page's own Escape shortcut rests.
 * - `outside`: a press beside it closes it. `dock` says a press on a GlassDock isn't
 *   beside it: a live Sheet stays open while its page is worked from the dock.
 * - `frame`: it closes when the focus leaves for another document, a frame in the page or
 *   the page round a frame: a press there is one its own document never hears of. Its
 *   `pointerDownOutside` and `interactOutside` listeners are asked first.
 * - `host`: `trigger` puts it in the nearest box around its trigger that the page has
 *   raised (`hostOf`). One of glass's own is as large as the screen and holds it as it is.
 *   A native popover or dialog clips what it holds, and one that is frosted or transformed
 *   moves it too, so there it is raised in a layer of its own inside that box (`layer.ts`).
 *   `top` raises it by itself, when it is modal and when it was opened from a raised box. It
 *   goes into a native modal dialog or an element shown full screen alone, since nothing
 *   outside those is seen or pressed; any other box can close behind what it opened.
 *
 * The block ceiling is the stylesheet's: an anchored overlay takes the room its popper
 * measured (`glass/overlay-plate.css`), a Dialog the viewport less its margin
 * (`dialog/styles.css`), and each scrolls inside.
 */
export type OverlayRole = "hint" | "menu" | "panel" | "dialog" | "sheet" | "figure";

export interface OverlayRule {
    z: "--z-tooltip" | "--z-popover" | "--z-modal";
    gap?: "--overlay-side-offset" | "--overlay-side-offset-hint";
    escape: true;
    outside: boolean;
    dock?: true;
    frame?: true;
    host: "trigger" | "top";
}

export const OVERLAYS: Readonly<Record<OverlayRole, OverlayRule>> = {
    hint: {
        z: "--z-tooltip",
        gap: "--overlay-side-offset-hint",
        escape: true,
        outside: true,
        frame: true,
        host: "trigger",
    },
    menu: {
        z: "--z-popover",
        gap: "--overlay-side-offset",
        escape: true,
        outside: true,
        frame: true,
        host: "trigger",
    },
    panel: {
        z: "--z-popover",
        gap: "--overlay-side-offset",
        escape: true,
        outside: true,
        frame: true,
        host: "trigger",
    },
    dialog: { z: "--z-modal", escape: true, outside: true, dock: true, host: "top" },
    sheet: { z: "--z-modal", escape: true, outside: true, dock: true, host: "top" },
    // An enlarged ExpandableContainer: it fills the screen, so nothing is beside it.
    figure: { z: "--z-modal", escape: true, outside: false, host: "trigger" },
};

/** How near the screen's edge an anchored overlay comes, in px. */
export const OVERLAY_EDGE = 16;

/** The attribute on a box of glass's own that holds the overlays opened inside it. The
 *  toasts' layer writes it as `last`: it goes back on top each time another is raised. */
export const OVERLAY_HOST = "data-overlay-host";

const matches = (el: Element, selector: string): boolean => {
    try {
        return el.matches(selector);
    } catch {
        // An engine without the pseudo-class has no such box.
        return false;
    }
};
/** A box the browser draws or presses nothing outside of: a native modal dialog, and an
 *  element shown full screen. */
const isWhole = (el: Element): boolean => matches(el, ":modal") || matches(el, ":fullscreen");
const isHost = (el: Element): boolean =>
    el.hasAttribute(OVERLAY_HOST) ||
    matches(el, ":popover-open") ||
    isWhole(el);

/** The node round `node` in the tree the page draws, through slots and shadow roots. */
export function around(node: Node): Node | null {
    return (
        (node as Element).assignedSlot ?? node.parentNode ?? (node as ShadowRoot).host ?? null
    );
}

/** Whether `node` sits in `box`, shadow roots included. */
export function holds(box: Node, node: Node | null | undefined): boolean {
    for (let at = node ?? null; at; at = around(at)) if (at === box) return true;
    return false;
}

/**
 * The nearest box around `node` that stands over the page and so has to hold what is opened
 * from inside it: an open native dialog or popover, an element shown full screen, a modal
 * Dialog's or Sheet's layer, an enlarged ExpandableContainer. Null where there is none and
 * the overlay goes where the site sends it. The root and `body` hold every overlay already,
 * so a page shown full screen by either is not a host. `whole` asks for a native modal
 * dialog or an element shown full screen alone.
 */
export function hostOf(node: Node | null | undefined, whole = false): HTMLElement | null {
    for (let at = node ?? null; at; at = around(at)) {
        if (!(at instanceof HTMLElement) || at.matches("html, body")) continue;
        if (whole ? isWhole(at) : isHost(at)) return at;
    }
    return null;
}

/** The boxes raised over the page now, in the document and in the shadow roots around each of
 *  `from`. The toasts' layer isn't one: it is never under what opens. */
export function raisedBoxes(...from: (Node | null | undefined)[]): Set<Element> {
    const roots = new Set<ParentNode>([document]);
    for (const node of from)
        for (let at = node ?? null; at; at = around(at))
            if (at instanceof ShadowRoot) roots.add(at);
    const boxes = new Set<Element>();
    for (const selector of [
        `[${OVERLAY_HOST}]:not([${OVERLAY_HOST}="last"])`,
        ":popover-open",
        ":modal",
        ":fullscreen",
    ])
        for (const root of roots)
            try {
                root.querySelectorAll(selector).forEach((el) => boxes.add(el));
            } catch {
                // An engine without the pseudo-class has no such box.
            }
    for (const box of boxes) if (box.getAttribute(OVERLAY_HOST) === "last") boxes.delete(box);
    return boxes;
}

/** The gap a role keeps to its trigger, in px, as `at` resolves the token. */
export function gapOf(role: OverlayRole, at: Element | null | undefined): number {
    const token = OVERLAYS[role].gap;
    if (!token || typeof document === "undefined") return 0;
    const value = getComputedStyle(at ?? document.documentElement).getPropertyValue(token).trim();
    const number = Number.parseFloat(value) || 0;
    // The token is a registered length and reads in px. A page that keeps glass's
    // stylesheet inside a shadow root registers nothing, and there it reads as written.
    return value.endsWith("rem")
        ? number * Number.parseFloat(getComputedStyle(document.documentElement).fontSize)
        : number;
}
