import { type Ref } from "vue";
import type { BlobMood, MoodParams } from "../types.js";
/** The interaction signals `update` reads to drive the auto-mood arc. */
export interface MoodInteraction {
    /** The pointer is over the blob (drives `curious`). */
    pointerActive: boolean;
    /** A click landed this frame (drives a one-shot `excited`). */
    clicked: boolean;
    /** ms since the last pointer activity (drives `sleepy` past IDLE_SLEEP_MS). */
    idleMs: number;
}
/**
 * Who is driving a `setMood` retarget. `"auto"` — the autonomic arc
 * (`update` from the pointer/idle state); `"manual"` — the public expose (an imperative
 * `setMood` from a consumer / the demo mood pills). A manual retarget arms the
 * `manualOverride` latch the auto-arc respects.
 */
export type MoodSource = "auto" | "manual";
/** The options bag for `setMood` — the source discriminant (default `"manual"`). */
export interface SetMoodOptions {
    /** Who is driving the retarget. Defaults to `"manual"` (the public-expose default). */
    source?: MoodSource;
}
/**
 * Animates the blob's mood parameters — a cross-fade between named mood targets
 * driven per frame by `tick(dt)`. `setMood(mood, { source })` retargets (a `"manual"`
 * source — the default — pins the mood above the auto arc;
 * `update(interaction)` drives the autonomic arc from pointer and idle state
 * (curious on approach, excited on click, sleepy after inactivity), always
 * `source: "auto"`, and early-returns while a manual mood is pinned; `params` is the
 * eased current value the renderer reads.
 */
export declare function useBlobMood(): {
    currentMood: Readonly<Ref<BlobMood>>;
    params: Readonly<Ref<MoodParams>>;
    setMood: (mood: BlobMood, options?: SetMoodOptions) => void;
    update: (interaction: MoodInteraction) => void;
    tick: (dt: number) => void;
    /** Quiescence predicate read by the renderer's demand gate. */
    isSettled: () => boolean;
    /** Milliseconds to the next automatic mood retarget. */
    nextAutoMoodMs: () => number;
};
export type BlobMoodSystem = ReturnType<typeof useBlobMood>;
