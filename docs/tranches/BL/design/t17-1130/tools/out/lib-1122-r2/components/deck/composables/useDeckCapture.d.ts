import { type Ref } from "vue";
export type DeckCaptureMode = "live" | "print" | "export" | "freeze";
/** The document-element attribute a capture tool waits on. */
export declare const DECK_SETTLED_ATTR = "data-deck-settled";
/**
 * Read the capture mode from a query string — the ONE reader. Defaults to `live`
 * for an absent or unknown value, so a stray query never silently freezes a deck.
 */
export declare function deckCaptureMode(search?: string): DeckCaptureMode;
export interface UseDeckCaptureOptions {
    /** Override the URL-read mode (a story, a test, an SSR host). */
    mode?: DeckCaptureMode;
    /** Settlers to await before the deck declares itself still. */
    settlers?: ReadonlyArray<() => void | Promise<void>>;
}
export interface UseDeckCapture {
    /** The resolved mode. */
    mode: DeckCaptureMode;
    /** True once `settle()` has completed. */
    settled: Readonly<Ref<boolean>>;
    /** Register one more settler (a member's count-up, a viz's first stable frame). */
    onSettle(fn: () => void | Promise<void>): void;
    /** Await every settler + two quiet frames, then stamp the document. */
    settle(): Promise<void>;
}
export declare function useDeckCapture(options?: UseDeckCaptureOptions): UseDeckCapture;
