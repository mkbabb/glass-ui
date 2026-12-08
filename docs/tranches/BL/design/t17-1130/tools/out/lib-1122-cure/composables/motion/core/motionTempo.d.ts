/**
 * Read the effective `--motion-tempo` off `el` (or `:root` when omitted). Returns a
 * positive multiplier (the identity `1` off-DOM, on a malformed value, or on any
 * value ≤ 0). Read once at spring construction — a tempo change is a settings-level
 * knob (a re-mount picks it up), never a per-frame read. The `:root` value is shared
 * within one synchronous run: one read however many springs it builds.
 */
export declare function motionTempo(el?: Element | null): number;
