import type { DeckCore } from "./useDeck.js";
export interface UseDeckHashSyncOptions {
    /** Member ids, index-aligned. Falls back to the 1-based number. */
    ids?: readonly string[];
    /** Read the fragment at mount and jump to it. Default true. */
    initial?: boolean;
}
export declare function useDeckHashSync(deck: DeckCore, options?: UseDeckHashSyncOptions): void;
