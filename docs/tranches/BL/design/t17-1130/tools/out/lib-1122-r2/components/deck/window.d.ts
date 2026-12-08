/** Which window a recompute is allowed to choose. */
export type SequenceWindowPolicy = "recentre" | "nudge";
export interface SequenceWindowOptions {
    /** The window start the caller is coming FROM (the `"nudge"` policy's anchor). */
    from?: number;
    /** Default `"recentre"`. */
    policy?: SequenceWindowPolicy;
}
export interface SequenceWindow {
    /** The 0-based member indices inside the window, in order. */
    shown: number[];
    /** The window's first index — the FLIP delta is a difference of these. */
    start: number;
    /** Members exist before the window (a dimmed leading edge cue). */
    clippedStart: boolean;
    /** Members exist after the window (a dimmed trailing edge cue). */
    clippedEnd: boolean;
}
/**
 * The window of members around `active`.
 *
 * @param total   the member count
 * @param active  the active 0-based index
 * @param fit     how many members the window holds
 * @param options the policy + the window the caller is coming from
 */
export declare function sequenceWindow(total: number, active: number, fit: number, options?: SequenceWindowOptions): SequenceWindow;
