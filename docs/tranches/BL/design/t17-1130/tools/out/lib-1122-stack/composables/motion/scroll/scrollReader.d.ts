/** The scroll source: an element with its own scroll-port, the Window, or null. */
export type ScrollSource = HTMLElement | Window | null;
export interface ScrollReader {
    /** The resolved scroll-listener TARGET (the element, or `document` for the window). */
    readonly target: EventTarget | null;
    /** The current scroll position on the source (px) — `scrollTop` / `scrollY`. */
    position: () => number;
    /** The scrollable extent on the source (px) — `scrollHeight - clientHeight` / doc. */
    extent: () => number;
    /** Force a coalesced tick now (post-resize/layout re-read). */
    schedule: () => void;
    /** Detach the listener + cancel any in-flight frame. */
    stop: () => void;
}
/**
 * Attach ONE rAF-coalesced scroll listener to the source and call `onTick(reader)`
 * once per scroll burst (a single in-flight frame). The `onTick` callback reads the
 * live `position()`/`extent()` off the returned reader. The listener is the SAME
 * `{ passive: true }` scroll listener `useScrollTracker` and `useFadingScroll`
 * already used — factored to ONE site.
 *
 * @param source the scroll source (element / Window / null)
 * @param onTick called once per coalesced scroll frame with the live reader
 */
export declare function createScrollReader(source: ScrollSource, onTick: (reader: ScrollReader) => void): ScrollReader;
