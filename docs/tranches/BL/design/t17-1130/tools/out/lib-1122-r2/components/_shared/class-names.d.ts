export type ClassValue = string | number | false | null | undefined | ClassValue[] | {
    readonly [className: string]: unknown;
};
/**
 * `cn()` — class-name compositor for glass-ui components.
 *
 * Glass-ui uses a small, stable subset of Tailwind utilities, so a compact
 * local conflict table is sufficient. This keeps class normalization and
 * last-write-wins deduplication in one dependency-free owner.
 *
 * Semantics: `joinClassValues` normalises the variadic argument shape (strings,
 * arrays, conditional objects, falsy filtering). The deduplicator then
 * walks the joined string left-to-right, computes each token's
 * conflict-key (the CSS-property bucket the utility writes to), and
 * keeps only the last token per bucket. Variant prefixes like
 * `hover:`, `md:`, `dark:`, `[&::after]:` carry their own conflict
 * scope: a bucket-key incorporates the prefix so `text-small md:text-lg`
 * keeps both. `!`-important tokens scope identically to their
 * non-important twin (`!p-2 p-4` keeps `p-4` — last-write-wins ignores
 * importance, mirroring twMerge's behaviour for the cases glass-ui hits).
 *
 * Tokens that don't match a known bucket pass through untouched (custom
 * classes, arbitrary-value utilities like `[&::after]:hidden`, anything
 * not in the conflict table), and between two of them the winner is
 * stylesheet emission order, not argument order.
 * [2026-09-22 · O-32 §4.2 / O-23 L-2: the families that fall through at
 * 10.0.0, named so an override can be priced — the theme font registers
 * `font-text` / `font-display` / `font-serif-math` (the family bucket is
 * `font-sans|serif|mono` only), `tracking-*`, `leading-*`, and the semantic
 * `border-*` / `ring-*` colours (`border-border`, `ring-ring`; those buckets
 * match palette-number names only). Every `text-*` and `shadow-*` name
 * `.published-roster` carries IS bucketed, by its true property — a unit in
 * `tests/components/_shared/classNames.test.ts` reads the roster to hold it.]
 */
export declare function cn(...inputs: ClassValue[]): string;
/** Normalize Vue-compatible class values without shipping a runtime class helper. */
export declare function joinClassValues(...inputs: ClassValue[]): string;
