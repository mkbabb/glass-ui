import { type ComputedRef } from "vue";
import type { DeckCore } from "./composables/useDeck.js";
export interface SlideContext {
    /** The member's 0-based index in the sequence. */
    index: ComputedRef<number>;
    /** The sequence's member count. */
    total: ComputedRef<number>;
    /** Whether this member is the active one. */
    active: ComputedRef<boolean>;
}
/** Provide the per-member context (called by `<DeckSlide>`). */
export declare function provideSlideContext(context: SlideContext): void;
/**
 * Read the per-member context. Outside a deck this answers member 0 of 1, active —
 * a lone card IS its own whole sequence, so consumers need no `if (inDeck)` branch.
 */
export declare function useSlideContext(): SlideContext;
/** Provide the sequence core (called by `<DeckStage>`). */
export declare function provideDeck(core: DeckCore): void;
/** Read the sequence core provided by an enclosing `<DeckStage>`, or `null`. */
export declare function useDeckStage(): DeckCore | null;
