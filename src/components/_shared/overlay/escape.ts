import { watch } from "vue";

/* ONE ESCAPE CLOSES ONE LAYER.
 *
 * reka closes the top layer from a `keydown` listener on `window`, which the layer adds
 * as it mounts, and it never marks the key it took. A page listener on `window` added
 * before the layer opened (a sheet's, a selection's) runs first, finds the key unmarked
 * and closes its own surface as well; one added later finds it unmarked too. So the
 * layer on top takes its Escape on `document`, after every element on the key's way
 * has had it and before any `window` listener: it asks its own `escapeKeyDown`
 * listeners, and unless one keeps it open it marks the key handled (`preventDefault()`)
 * and closes through its root's own channel. reka's listener then finds the key marked
 * and does nothing more, as it does when a consumer keeps a layer open.
 *
 * An element that answers Escape itself (a field that clears first) still has the key
 * first; if it marks it, the layer stays open. A layer stands under another while an
 * open layer sits inside it or follows it in the document: a portal lands at the end of
 * `body` as it opens. There it leaves the key to the layer above. */

const LAYER = "[data-dismissable-layer]";
const CLOSED = '[data-state="closed"]';
const OPEN_LAYER = `${LAYER}:not(${CLOSED})`;

function covered(layer: Element): boolean {
    for (const other of document.querySelectorAll(OPEN_LAYER)) {
        if (other === layer || other.contains(layer)) continue;
        if (layer.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING) {
            return true;
        }
    }
    return false;
}

/**
 * Takes Escape for an open layer, as above. Returns the handler for reka's own
 * `escapeKeyDown`, which forwards every key but the one this layer already asked about.
 */
export function useLayerEscape(o: {
    open: () => boolean;
    /** The layer's content element; anything else while it is not rendered. */
    element: () => unknown;
    /** Asks the layer's `escapeKeyDown` listeners. */
    emit: (event: KeyboardEvent) => void;
    /** Closes the layer through its root, as reka's dismissal does. */
    close: () => void;
}): (event: KeyboardEvent) => void {
    let asked: KeyboardEvent | null = null;
    const onKeydown = (event: KeyboardEvent): void => {
        if (event.key !== "Escape" || event.defaultPrevented || !o.open()) return;
        const content = o.element();
        if (!(content instanceof Element)) return;
        // The content element is the layer, or a popper's wrapper with the layer inside
        // it; only then is the layer an ancestor, so a layer kept inside another (one
        // that does not portal) finds itself and not the one around it.
        const layer = content.matches(LAYER)
            ? content
            : (content.querySelector(LAYER) ?? content.closest(LAYER) ?? content);
        // A layer on its way out leaves the key to what stays.
        if (!layer.isConnected || layer.matches(CLOSED) || covered(layer)) return;
        asked = event;
        o.emit(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        o.close();
    };
    watch(
        o.open,
        (open, _was, onCleanup) => {
            if (!open || typeof document === "undefined") return;
            document.addEventListener("keydown", onKeydown);
            onCleanup(() => document.removeEventListener("keydown", onKeydown));
        },
        { immediate: true },
    );
    return (event) => {
        if (event !== asked) o.emit(event);
    };
}
