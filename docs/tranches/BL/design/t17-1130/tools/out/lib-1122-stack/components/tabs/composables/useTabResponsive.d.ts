import type { ComputedRef, Ref } from "vue";
import type { SegmentedTabOption, SegmentedTabsResponsive } from "../types.js";
/**
 * Package-private composable for `SegmentedTabs.vue` (the
 * roving-focus/responsive carve). The responsive-collapse concern
 * (the `<Select>`-below-the-breakpoint fold) lives here, held under
 * the no-god-module bound — the `useTabIndicator`/`useTabDragMorph` colocation-sibling
 * pattern. The SFC IMPORTS it and binds `stripValue`/`stripOptions`/`showMobileSelect`
 * in its template + feeds `stripValue`/`stripOptions` to the indicator/roving concerns.
 *
 * Owns the `matchMedia((min-width: <breakpoint>))` lifecycle END-TO-END (the
 * `onMounted`/`onBeforeUnmount` wiring lives HERE — a composable is a legitimate
 * lifecycle-hook owner), so the SFC never re-declares the `mql` listener. It owns the SSR/desktop-first
 * default, the mobile-only model fall-back, and the accessible name resolution.
 */
export interface UseTabResponsiveParams<V extends string = string> {
    /** The `:responsive` prop — `false` | `true` | a tuning object. */
    responsive: () => boolean | SegmentedTabsResponsive<V>;
    /** The full option list (the mobile `<Select>` keeps ALL options). */
    options: ComputedRef<SegmentedTabOption<V>[]>;
    /** The single-select model (the strip value the collapse falls back off). */
    model: Ref<V | undefined>;
}
export interface UseTabResponsiveReturn<V extends string = string> {
    /** The resolved responsive config, or `null` when `:responsive` is off. */
    responsiveCfg: ComputedRef<SegmentedTabsResponsive<V> | null>;
    /** The collapse breakpoint CSS length (default `"640px"`). */
    breakpoint: ComputedRef<string>;
    /** The desktop-strip option subset (falls back to the full list). */
    desktopOptions: ComputedRef<SegmentedTabOption<V>[]>;
    /** `true` at/above the breakpoint (the matchMedia state; SSR-default `true`). */
    isDesktop: Ref<boolean>;
    /** The value the STRIP renders (falls back off a mobile-only model). */
    stripValue: ComputedRef<V | undefined>;
    /** The options the STRIP renders (desktop subset when responsive, else full). */
    stripOptions: ComputedRef<SegmentedTabOption<V>[]>;
    /** The accessible name for the mobile `<SelectTrigger>`. */
    mobileAriaLabel: ComputedRef<string>;
    /** `true` when the mobile `<Select>` should render (responsive + below breakpoint). */
    showMobileSelect: ComputedRef<boolean>;
}
export declare function useTabResponsive<V extends string = string>(params: UseTabResponsiveParams<V>): UseTabResponsiveReturn<V>;
