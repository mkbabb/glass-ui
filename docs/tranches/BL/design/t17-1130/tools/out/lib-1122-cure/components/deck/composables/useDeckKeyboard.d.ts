import { type MaybeRefOrGetter } from "vue";
import type { DeckAxis } from "../types.js";
/** The minimal move surface the handler drives (a structural subset of DeckCore). */
export interface DeckMoves {
    next(): void;
    prev(): void;
    first(): void;
    last(): void;
    go(i: number): void;
}
export interface DeckKeyOptions {
    /** The travel axis the arrows derive from. Default horizontal. */
    axis?: MaybeRefOrGetter<DeckAxis>;
    /** Override the focused-control test (defaults to `target.closest(controls)`). */
    isControl?: (target: EventTarget | null) => boolean;
    /** Digit jumps `1`–`9`. Default true. */
    digits?: boolean;
}
/**
 * Handle ONE keydown against a sequence. Returns true if it navigated (and called
 * `preventDefault`), false if the key was left for the page or the focused control.
 */
export declare function handleDeckKey(e: KeyboardEvent, deck: DeckMoves, opts?: DeckKeyOptions): boolean;
export interface UseDeckKeyboardOptions extends DeckKeyOptions {
    /** The element the listener binds to. Default `window` (the presentation register). */
    target?: MaybeRefOrGetter<EventTarget | null | undefined>;
}
/**
 * Bind the guarded paging contract to a target (default `window`) for the
 * component lifetime. The `target` may be a ref/getter so a not-yet-mounted
 * element resolves at `onMounted`.
 */
export declare function useDeckKeyboard(deck: DeckMoves, opts?: UseDeckKeyboardOptions): void;
