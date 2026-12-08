import type { SearchableItem, SearchResult, FuzzySearchState } from "./types.js";
export interface UseFuzzySearchOptions<T extends SearchableItem = SearchableItem> {
    /** Reactive or static list of searchable items. */
    items: T[] | (() => T[]);
    /** Debounce delay in ms (default: 120). */
    debounceMs?: number;
    /** Maximum results to return (default: 30). */
    maxResults?: number;
    /** Callback when a result is selected (Enter or click). */
    onSelect?: (result: SearchResult<T>) => void;
}
export declare function useFuzzySearch<T extends SearchableItem = SearchableItem>(options: UseFuzzySearchOptions<T>): FuzzySearchState<T>;
