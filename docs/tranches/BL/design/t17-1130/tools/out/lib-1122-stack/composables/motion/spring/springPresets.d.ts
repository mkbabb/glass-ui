/** A glass-ui named-spring preset name. */
export type SpringPresetName = "press" | "present" | "dock" | "panel" | "bloom" | "world";
/** One named-spring row: the analytic (response, dampingFraction) pair + its register doc. */
export interface SpringPresetRow {
    /** The token suffix for the generated `--spring-<name>` CSS pair. */
    readonly name: SpringPresetName;
    /** Response time in seconds (the spring's `response` solver input). */
    readonly response: number;
    /** Damping fraction ζ (1 = critical; <1 overshoots). */
    readonly dampingFraction: number;
    /** LAW 0b — the band the job is seen to settle within; the exit clock is a ratio of it. */
    readonly settleBand: 0.02 | 0.005;
    /** The register this curve serves (the doc-table derives from this one string). */
    readonly comment: string;
}
/**
 * The six rows. Every row owns exactly ONE job; no job is owned twice; no row
 * ships without a rider. The names match the `--spring-*` CSS tokens AND the CSS
 * consumers that read `var(--spring-press)` etc. directly, so a rename is a
 * clean break across the library and its consumers, never an alias.
 *
 * Exactly one row rebounds and it is the fired deploy — the measured corpus
 * ceiling is a clip edge, and a celebration's liveliness belongs to the LIGHT
 * channel (engageEnvelopes), never to a geometry bounce.
 *
 * Every figure describing these rows is GENERATED — the register mirror in
 * scheme-spring.css is emitted from this table by scripts/regen-spring-tokens.mjs.
 * Nothing here states a settle, a peak, or a clock in prose.
 */
export declare const SPRING_PRESETS: readonly SpringPresetRow[];
/** Lookup one Glass semantic spring preset by name. */
export declare function springPreset(name: SpringPresetName): SpringPresetRow;
