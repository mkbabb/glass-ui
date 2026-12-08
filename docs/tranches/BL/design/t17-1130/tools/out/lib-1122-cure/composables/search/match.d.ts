/**
 * The engine's matcher — builds a flat searchable index from items and scores queries
 * with VSCode-style fuzzy matching. Pure functions, no Vue reactivity.
 *
 * [2026-08-25 · BK #42 W-SEARCH] Landed here from
 * `src/components/search/composables/fuzzySearchIndex.ts`. The name lost its
 * `fuzzySearchIndex` prefix with the directory: under `composables/search/` the words
 * "search" and "fuzzy" are the path, and a file called `search/fuzzySearchIndex.ts`
 * says them twice.
 */
import type { SearchableItem, SearchResult } from "./types.js";
interface IndexEntry<T extends SearchableItem> {
    item: T;
    /** Pre-lowercased fields, built once at index time. */
    _lc: {
        label: string;
        text: string;
        type: string;
    };
}
/** Opaque index handle. */
export type SearchIndex<T extends SearchableItem = SearchableItem> = IndexEntry<T>[];
/**
 * Scores a fuzzy subsequence match of `pattern` against `text`.
 * Every character in `pattern` must appear in `text` in order.
 * Returns null if no match, otherwise { score, matches }.
 *
 * Scoring bonuses:
 *   +8  match at index 0 (start of string)
 *   +7  match after a word separator (space, -, _, ., /, \, :)
 *   +6  camelCase boundary (lowercase -> uppercase)
 *   +5  consecutive characters in a run
 *   +3  pattern index === text index (prefix alignment)
 *   +1  base per-character match
 *  -0.1 per excess character in text (prefer tighter matches)
 */
export declare function fuzzyMatch(pattern: string, text: string): {
    score: number;
    matches: number[];
} | null;
/** Build a search index from a list of items. */
export declare function buildIndex<T extends SearchableItem>(items: T[]): SearchIndex<T>;
/** Search the index for items matching `query`. */
export declare function searchIndex<T extends SearchableItem>(index: SearchIndex<T>, query: string, maxResults?: number): SearchResult<T>[];
/** Clear search caches. Pass an index to clear only that instance. */
export declare function clearSearchCache(index?: SearchIndex): void;
export {};
