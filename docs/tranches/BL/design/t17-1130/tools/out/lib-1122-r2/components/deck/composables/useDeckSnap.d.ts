import { type Ref } from "vue";
import type { DeckCore } from "./useDeck.js";
export interface UseDeckSnapOptions {
    /** The scroll container (the strip). Its element children are the members. */
    strip: Ref<HTMLElement | null>;
    /** The core this arm drives and is driven by. */
    deck: DeckCore;
    /**
     * Feed the core's continuous position/velocity channel off the live scroll.
     * Default true; a consumer whose seam admits no continuous scalar turns it off.
     */
    continuous?: boolean;
}
export interface UseDeckSnap {
    /** Scroll a member into view. `smooth` rides the platform's own inertia; under
        reduced motion every press seats the strip at once. A press made while the
        reader's gesture still settles waits for the strip to rest. */
    scrollTo(index: number, behavior?: ScrollBehavior): void;
    /** Re-measure the member extent (a resize, a member count change). */
    measure(): void;
}
export declare function useDeckSnap(options: UseDeckSnapOptions): UseDeckSnap;
