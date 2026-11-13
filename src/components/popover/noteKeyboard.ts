// THE NOTE'S KEYBOARD PATH (U/ST G-06). reka's HoverCard is a pointer surface: it sets
// `tabindex="-1"` on every tabbable in its content and portals the content to the end
// of <body>, so a link in a hover note (atlas's "Open the rows") is out of reach of the
// keyboard. The note arm puts it back in reach without changing what a pointer does:
// Tab on an open note's trigger enters the content, Tab past its last control goes on
// to whatever follows the trigger in the page, and Shift+Tab before its first returns
// to the trigger. Escape closes the note, and focus held in it returns to the trigger.

/** The controls in a note, in order. reka marked them `tabindex="-1"`, so the shared
 *  sequential-focus selector would find none; a note has no deliberately skipped ones. */
const NOTE_CONTROLS = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "summary",
    '[contenteditable="true"]',
    "[tabindex]",
].join(", ");

export function noteControls(content: HTMLElement | null): HTMLElement[] {
    if (!content) return [];
    return [...content.querySelectorAll<HTMLElement>(NOTE_CONTROLS)].filter(
        (el) => el.getClientRects().length > 0 || el === document.activeElement,
    );
}

/** The first sequential-focus stop after `from` in the page, outside `skip`. */
export function nextStopAfter(from: HTMLElement, skip: HTMLElement | null, selector: string): HTMLElement | null {
    for (const el of document.querySelectorAll<HTMLElement>(selector)) {
        if (skip?.contains(el) || from.contains(el)) continue;
        if (!(from.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
        if (el.getClientRects().length === 0 || el.closest("[inert]")) continue;
        return el;
    }
    return null;
}
