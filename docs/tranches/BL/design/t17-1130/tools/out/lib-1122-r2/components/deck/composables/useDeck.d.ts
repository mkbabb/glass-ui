import { type ComputedRef, type MaybeRefOrGetter, type Ref } from "vue";
import type { DeckAxis, DeckState } from "../types.js";
export interface DeckCore {
    /** The 0-based active member index (clamped). The ONE authority. */
    index: Ref<number>;
    /** The live member count. */
    total: ComputedRef<number>;
    /** The travel axis. */
    axis: ComputedRef<DeckAxis>;
    /** 1-based completion as a percentage (member 1 of N → 100/N), for a bar. */
    progress: ComputedRef<number>;
    /** Whether a forward step exists (the clamp, published once). */
    canNext: ComputedRef<boolean>;
    /** Whether a backward step exists. */
    canPrev: ComputedRef<boolean>;
    /**
     * The OPTIONAL continuous position, in members (2.4 = 40% past member 2).
     * Mirrors `index` until a producer feeds it.
     */
    position: Readonly<Ref<number>>;
    /** The OPTIONAL continuous velocity, in members per second. 0 unless fed. */
    velocity: Readonly<Ref<number>>;
    /** Whether a continuous producer has opened the channel. */
    continuous: Readonly<Ref<boolean>>;
    /** The accessible "Slide N of M[: name]" announcement off the live index. */
    liveMessage: ComputedRef<string>;
    /** The ONE `[data-state]` vocabulary for member `i`. */
    stateFor: (i: number) => DeckState;
    go: (i: number) => void;
    next: () => void;
    prev: () => void;
    first: () => void;
    last: () => void;
    /**
     * The producer's channel writer — a scroll-snap strip, a drag scrub, a
     * transform stage. Feeding it opens the continuous channel for this core's
     * lifetime; the integer authority is untouched (a producer commits an index
     * through `go`, never through here).
     */
    feed: (position: number, velocity?: number) => void;
}
export interface UseDeckOptions {
    /** The initial 0-based index (clamped). Default 0. */
    initial?: number;
    /** The travel axis. Default horizontal. */
    axis?: MaybeRefOrGetter<DeckAxis>;
    /** Fired AFTER a navigation commits, with the new + previous index. */
    onChange?: (to: number, from: number) => void;
    /** Resolve a per-member accessible name for the live announcement. */
    label?: (index: number) => string;
}
export declare function useDeck(total: MaybeRefOrGetter<number>, opts?: UseDeckOptions): DeckCore;
