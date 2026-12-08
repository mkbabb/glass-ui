/** A bounded LRU-ish cache for the un-wrap (clears wholesale past the cap). */
export interface ResolveTokenColorCache {
    resolve: (css: string, el: HTMLElement | null) => string;
    /** Drop every cached entry — call on a cascade change (dark-mode flip) so a token re-resolves. */
    invalidate: () => void;
}
/**
 * Un-wrap a `var(--token)` color to a concrete `rgb(...)` via a single cached cascade
 * read; a literal (no `var()`) passes straight through. Paints `css` onto the element's
 * `color` property — a `var(--token)` painted on a real CSS property resolves through
 * the cascade, so `getComputedStyle(el).color` returns the concrete `rgb(...)` — then
 * restores the prior value. SSR-safe (returns `css` unchanged when `window`/`el` are
 * absent).
 *
 * @param css the color string (a `var(--token)` wrapper or a literal)
 * @param el  the element to resolve the cascade against (the host wrapper)
 * @returns the concrete color string a `(css) => rgb` resolver can parse
 */
export declare function resolveTokenColor(css: string, el: HTMLElement | null): string;
/**
 * Build a bounded cache around `resolveTokenColor` — the un-wrap (a forced sync
 * reflow) runs once per unique color string. `invalidate()` drops every entry so a
 * token re-resolves on a dark-mode flip (the SFC observes `<html>.class` and calls it).
 *
 * @param maxEntries the cache cap before a wholesale clear (default 256)
 */
export declare function createTokenColorCache(maxEntries?: number): ResolveTokenColorCache;
