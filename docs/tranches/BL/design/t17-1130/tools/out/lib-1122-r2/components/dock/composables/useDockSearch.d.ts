import { type MaybeRefOrGetter, type Ref } from "vue";
import type { UseDockStateReturn } from "./useDockState.js";
import { type FuzzySearchState, type SearchableItem, type SearchResult } from "../../../composables/search/index.js";
import { type UseScrollChromeReturn } from "../../../composables/motion/scroll/useScrollChrome.js";
export interface UseDockSearchOptions<T extends SearchableItem = SearchableItem> {
    /** Composes the existing dock state machine (no fork) — `armSearch`/`disarmSearch`
        ride its `expand`/`keepOpen`/`release`. */
    dockState: UseDockStateReturn;
    /**
     * The search items (sync) — a static array or a getter. Drives the composed
     * `useFuzzySearch` matcher. MUTUALLY EXCLUSIVE with `onSearch` (sync XOR async).
     */
    items?: T[] | (() => T[]);
    /**
     * The pluggable async data source (the words network case). The consumer owns the
     * abort/network race-guard; the dock owns the gesture/shrink/dropdown. When set, the
     * dock awaits the source on each query, cancelling the prior request's
     * `AbortController` (the generic thin abort). MUTUALLY EXCLUSIVE with `items`.
     */
    onSearch?: (query: string, signal: AbortSignal) => Promise<T[]>;
    /** Debounce delay in ms forwarded to the matcher / the async source. Default 120. */
    debounceMs?: number;
    /** Maximum results forwarded to the matcher. Default 30. */
    maxResults?: number;
    /**
     * Opt-in collapse-on-scroll — composes `useScrollChrome` (persistent-default, the
     * iOS-27 lesson). DEFAULT FALSE: the dock is PERSISTENT; the morph fires on user
     * intent (tap/focus), never a passive scroll. When true the chrome shrinks+fades on
     * scroll-down + expands on scroll-up (the transform-only `--chrome-collapse-t` ramp).
     */
    collapseOnScroll?: boolean;
    /** The scroll source for the optional collapse-on-scroll (a container or window). */
    scrollContainer?: MaybeRefOrGetter<HTMLElement | Window | null>;
    /** The dock element the collapse-on-scroll writes `--chrome-collapse-t` onto. */
    chromeRef?: MaybeRefOrGetter<HTMLElement | null>;
    /**
     * Result-select hook — wires the ToC subsume: `ensureTargetWindow(id)` (seat the
     * target's bounded render window) + `scrollTo(id)` (the rAF-retry scroll-to-and-land).
     * The dock owns the gesture; the consumer passes the two leaves' bound functions.
     */
    onResultSelect?: (result: SearchResult<T>) => void;
    /**
     * Consumer-provided target-window step. Called BEFORE `scrollTo` on result
     * selection so a windowed target can render before the scroll lands.
     */
    ensureTargetWindow?: (id: string) => void;
    /**
     * The ToC scroll-to (composed `useScrollTo.scrollTo`) — the rAF-retry scroll-to-id.
     * Called AFTER the target-window step on a result-select.
     */
    scrollTo?: (id: string) => void;
}
export interface UseDockSearchReturn<T extends SearchableItem = SearchableItem> {
    /** The composed `useFuzzySearch` handle (query/results/selectedIndex/onKeydown/…). */
    fuzzy: FuzzySearchState<T>;
    /** The ghost-text top-match completion (the unmatched suffix of `results[0].label`). */
    autocompleteText: Ref<string>;
    /** The optional collapse-on-scroll machine (null when `collapseOnScroll` is false). */
    scrollChrome: UseScrollChromeReturn | null;
    /** Tap/focus → expand + hold (composes `expand()` + `keepOpen()`). */
    armSearch: () => void;
    /** Close → release the hold (composes `release`) + close the fuzzy surface. */
    disarmSearch: () => void;
    /** Tab/Space/ArrowRight → fill the ghost-text into the query. */
    acceptAutocomplete: () => void;
    /** True while the search field is the armed/morphed surface. */
    isSearchArmed: Ref<boolean>;
}
/**
 * The dock-search seam — composes `useDockState` + `useFuzzySearch` (+ optional
 * `useScrollChrome`); the `armSearch`/`disarmSearch`/`autocompleteText`/
 * `acceptAutocomplete` surface; the async `onSearch` adapter; the `onResultSelect` →
 * `ensureTargetWindow` + `scrollTo` wire. Does NOT edit the morph engine
 * (`useDockMorph`/`DOCK_SPRING` byte-untouched — the box-inviolate fence); the
 * pill→field morph is the dock's OWN `--dock-morph-t`/`--dock-t` plate glide, and the
 * results surface is consumer-authored and can be portaled independently of the dock.
 *
 * @example
 * ```ts
 * const dockState = useDockState({ rootEl });
 * const search = useDockSearch({ dockState, items: () => sections.value });
 * // armSearch() on tap → the pill morphs into the field; type → fuzzy dropdown ranks.
 * ```
 */
export declare function useDockSearch<T extends SearchableItem = SearchableItem>(options: UseDockSearchOptions<T>): UseDockSearchReturn<T>;
