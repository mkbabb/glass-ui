/** An engagement-envelope role name. */
export type EngageRole = "press-drain" | "medium-exit" | "control-engage" | "signal-decay";
/** One envelope row: the (attack, release) time constants + who rides it. */
export interface EngageEnvelopeRow {
    /** The role this envelope serves — the lookup key. */
    readonly role: EngageRole;
    /** τ_up: the first-order attack time constant in ms (the shared acknowledge class). */
    readonly attackMs: number;
    /** τ_down: the release time constant in ms. Always slower than the attack. */
    readonly releaseMs: number;
    /** The named surface this row was measured on — one rider per row. */
    readonly rider: string;
    /** The register this envelope serves. */
    readonly comment: string;
}
/**
 * The ONE press-acknowledge attack class every role shares. Attacks do not vary by
 * role — an acknowledge is an acknowledge — so the class is a BAND that every row's
 * τ_up must sit inside, not a per-row invention. Releases are where the roles differ:
 * that is what makes a drain feel like a cancel and a decay feel like a level falling.
 */
export declare const ENGAGE_ATTACK_CLASS: {
    readonly minMs: 40;
    readonly maxMs: 60;
};
/**
 * The acknowledge window: a press must be visibly answered within this budget, measured
 * as the envelope's t90 rather than its time constant. The class band above is drawn so
 * that even its slowest attack lands inside this window.
 */
export declare const ACKNOWLEDGE_WINDOW_MS = 150;
/**
 * The engagement envelopes. No envelope constant may be minted outside this table: a
 * new engagement earns a new ROW here, never a literal at a call site. That is the same
 * no-second-authority rule the spring table holds, for the channel springs do not own.
 */
export declare const ENGAGE_ENVELOPES: readonly EngageEnvelopeRow[];
/** Look one engagement envelope up by role. */
export declare function engageEnvelope(role: EngageRole): EngageEnvelopeRow;
/**
 * The role's acknowledge time — when the attack reaches 90% of its target. A first-order
 * envelope's t90 is `τ·ln(10)`; it is DERIVED here so the acknowledge budget is checked
 * against the shipped time constant rather than against a remembered millisecond figure.
 */
export declare function engageAttackT90Ms(role: EngageRole): number;
