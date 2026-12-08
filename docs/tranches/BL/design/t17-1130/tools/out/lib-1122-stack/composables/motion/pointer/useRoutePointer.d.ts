import { type MaybeRefOrGetter, type Ref } from "vue";
import type { PointerVec2 } from "./usePointerVelocityField.js";
export type { PointerVec2 };
export interface RoutePointerContext {
    /** The viewport-normalized pointer (0..1 across the viewport). */
    readonly pointer: Readonly<Ref<PointerVec2>>;
    /** True while a live pointer is over the viewport (and not PRM/paused-silenced). */
    readonly active: Readonly<Ref<boolean>>;
    /** Tear down the window listeners (auto-run on scope dispose). */
    dispose(): void;
}
export interface UseRoutePointerOptions {
    /**
     * The route's paused signal (the WCAG-2.2.2 background pause). While truthy the
     * broadcaster holds its last value + reports inactive (the backgrounds freeze).
     */
    paused?: MaybeRefOrGetter<boolean>;
    /** Honor `prefers-reduced-motion: reduce` (default true). */
    respectReducedMotion?: boolean;
    /**
     * Force a FRESH provider even if an ancestor already provided one (default false —
     * the standard behaviour reuses an injected context so there is ONE window listener
     * per route). A test harness that wants an isolated instance passes `true`.
     */
    fresh?: boolean;
}
/**
 * The route pointer broadcaster (FC4). The FIRST caller on a route installs the ONE
 * capture-phase window listener + provides the context; nested background vizzes reuse the
 * injected context (no second listener). Returns the shared `{ pointer, active }` a
 * background viz feeds into its own `usePointerVelocityField.setPointer`.
 *
 * @example
 * ```ts
 * const route = useRoutePointer({ paused })          // in the route chassis (provides)
 * // in each background viz (injects the same instance):
 * const route = useRoutePointer()
 * watchEffect(() => field.setPointer(route.pointer.value.x, route.pointer.value.y))
 * ```
 */
export declare function useRoutePointer(options?: UseRoutePointerOptions): RoutePointerContext;
