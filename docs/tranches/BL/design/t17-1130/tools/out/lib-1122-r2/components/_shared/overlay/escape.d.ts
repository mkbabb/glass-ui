/**
 * Takes Escape for an open layer, as above. Returns the handler for reka's own
 * `escapeKeyDown`, which forwards every key but the one this layer already asked about.
 */
export declare function useLayerEscape(o: {
    open: () => boolean;
    /** The layer's content element; anything else while it is not rendered. */
    element: () => unknown;
    /** Asks the layer's `escapeKeyDown` listeners. */
    emit: (event: KeyboardEvent) => void;
    /** Closes the layer through its root, as reka's dismissal does. */
    close: () => void;
}): (event: KeyboardEvent) => void;
