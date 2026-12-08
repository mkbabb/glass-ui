/**
 * Take one count of the page's hold: the root keeps its scroll position and takes no
 * scroll from the reader, while script can still move it. Returns false where there is
 * no document. Pair each call with one `releaseRootScrollLock()`.
 */
export declare function acquireRootScrollLock(): boolean;
/**
 * Give back one count. The page moves again once every count is given back, and, if a
 * finger is on the screen then, once the last finger lifts.
 */
export declare function releaseRootScrollLock(): void;
/**
 * Hold the page still while `active()` is true. Every hold, a site's and glass's own (a
 * modal scrim, `ExpandableContainer`, a surface open on touch), is one count of one lock
 * on the root, so the page moves again only once the last of them lets go, and, if a
 * finger is down then, once that finger lifts.
 *
 * Inside a component or an effect scope the hold also ends with the scope; called
 * outside one, it follows `active()` alone.
 */
export declare function useRootScrollLock(active: () => boolean): void;
