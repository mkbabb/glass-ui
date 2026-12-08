import type { RouteNavClass } from "./routeGrammar.js";
/** The name the travelling window carries. One per document state, always. */
export declare const ROUTE_WINDOW_NAME = "gl-route-window";
/** The name the window's own label carries, so it can leave before the window does. */
export declare const ROUTE_LABEL_NAME = "gl-route-label";
/** The attribute a destination marks its window with, read after the mutation. */
export declare const ROUTE_WINDOW_ATTR = "data-route-window";
/** The attribute a source marks its label with, read before the mutation. */
export declare const ROUTE_LABEL_ATTR = "data-route-label";
/** The root property the `lateral` class reads its swap direction from. */
export declare const ROUTE_DIRECTION_PROP = "--route-direction";
export interface RouteTransitionOptions {
    /** Which grammar class this navigation is. */
    nav: RouteNavClass;
    /** The DOM mutation — typically an awaited router push plus a render tick. */
    mutate: () => void | Promise<void>;
    /**
     * The tapped element. Named `gl-route-window` for the OLD state; its
     * `[data-route-label]` descendant, if any, is named `gl-route-label`.
     */
    source?: HTMLElement | null;
    /**
     * Resolves the destination's window AFTER `mutate` settles, still inside the update
     * callback — the last moment before the new state is snapshotted.
     */
    target?: () => HTMLElement | null;
    /** `lateral` only: +1 forward, −1 back, 0 unknown (the arriving card does not travel). */
    direction?: number;
}
/**
 * Run a route mutation under the typed grammar.
 *
 * @returns `{ finished }` — await it to route focus, per the substrate's a11y MANDATORY.
 *
 * @example
 *   await routeTransition({
 *       nav: "zoom",
 *       source: cardEl,
 *       target: () => document.querySelector("[data-route-window]"),
 *       mutate: async () => { await router.push(to); await nextTick(); },
 *   }).finished;
 */
export declare function routeTransition(options: RouteTransitionOptions): {
    finished: Promise<void>;
};
