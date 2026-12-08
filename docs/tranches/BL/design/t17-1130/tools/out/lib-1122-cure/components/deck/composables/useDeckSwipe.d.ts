import { type Ref } from "vue";
import type { DeckMoves } from "./useDeckKeyboard.js";
import type { DeckAxis } from "../types.js";
export interface UseDeckSwipeOptions {
    /** The travel axis. Default horizontal. */
    axis?: () => DeckAxis;
    /** The commit distance in px. Default 44 (the coarse-target rung). */
    threshold?: number;
    /** Enabled. Default true. */
    enabled?: () => boolean;
}
export declare const DECK_SWIPE_THRESHOLD_PX = 44;
export declare function useDeckSwipe(host: Ref<HTMLElement | null>, deck: DeckMoves, options?: UseDeckSwipeOptions): void;
