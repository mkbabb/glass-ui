import { type MaybeRefOrGetter, type Ref } from "vue";
/**
 * Given a property name and resolved element,
 * return the property's value. Defaults to the live
 * `getComputedStyle(el).getPropertyValue(prop)` read; an injected resolver lets
 * SSR / tests close the DI loop without touching `document.documentElement`.
 */
export type TokenColorResolver = (prop: string, el?: HTMLElement) => string;
export interface UseTokenColorOptions {
    /** Element to resolve the property against. Defaults to `<html>`. */
    element?: MaybeRefOrGetter<HTMLElement | null | undefined>;
    /** Fallback when the property is unset or `document` is unavailable (SSR). */
    fallback?: string;
    /**
     * Injected property resolver. Defaults to the live
     * `getComputedStyle(el).getPropertyValue(prop)` read. Pass a custom resolver
     * for SSR / tests / a themed-context override without reaching the DOM.
     */
    resolver?: TokenColorResolver;
}
export interface UseTokenColorControls {
    /** Reactive resolved value. Trimmed; falls back to `options.fallback` when empty. */
    value: Readonly<Ref<string>>;
    /** Force a re-read of the property — useful after manual cascade mutations. */
    refresh: () => void;
}
/**
 * Read a CSS custom property as a reactive ref.
 *
 * The ref re-resolves automatically on dark-mode toggles via `useGlobalDark`
 * and at mount. SSR returns the fallback.
 *
 * @example
 * const stroke = useTokenColor("--meter-track-stroke", { fallback: "#ccc" });
 * watch(stroke, (next) => repaintRingTrack(next));
 *
 * // With an element-scoped resolve (e.g. a themed container):
 * const accent = useTokenColor("--accent", { element: panelEl });
 */
export declare function useTokenColor(token: MaybeRefOrGetter<string>, options?: UseTokenColorOptions): UseTokenColorControls;
