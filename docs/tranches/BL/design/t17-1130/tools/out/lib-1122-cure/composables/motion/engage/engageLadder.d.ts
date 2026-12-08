import type { EngageRole } from "./engageEnvelopes.js";
import type { SpringPresetName } from "../spring/springPresets.js";
/** The five rungs of MOTION-CANON §4, in ascending engagement order. */
export type EngageRungName = "rest" | "hover" | "press" | "engaged" | "modal";
/**
 * The four channels a rung may move (§4 G3). `geometry` is the only one with mass and
 * therefore the only one a spring may drive; the other three are envelope territory.
 */
export type EngageChannel = "geometry" | "luminance" | "blur" | "light";
/** One rung: what it moves, what it moves ON, and the guards it carries. */
export interface EngageRungRow {
    /** The rung name — the lookup key. */
    readonly rung: EngageRungName;
    /**
     * The rank of this rung's LEADING channel. Exactly one channel leads at rank 0
     * (§4 G2); `null` means the rung sits outside the rank system entirely, which is
     * true of `rest` alone.
     */
    readonly rank: 0 | null;
    /**
     * The rank at which the WORLD channel follows the rung's lead, or `null` where the
     * rung recruits no world. §4 gives the engaged veil +6 and the modal scrim +2.
     */
    readonly worldLagRank: number | null;
    /** The geometry row this rung rides, by name. `null` = the rung moves no rect. */
    readonly spring: SpringPresetName | null;
    /** The light row this rung rides, by role. `null` = the rung drives no envelope. */
    readonly envelope: EngageRole | null;
    /** Every channel this rung is permitted to move. Length ≤ `CHANNEL_BUDGET` (G3). */
    readonly channels: readonly EngageChannel[];
    /** Whether the rung exists only on a fine pointer — `@media (hover: hover)` (G7). */
    readonly pointerFine: boolean;
    /** Whether at most one element in the document may hold this rung (G6). */
    readonly singleton: boolean;
    /** The rung's ONE job, in the register's own words. */
    readonly comment: string;
}
/**
 * §4 G3 — "no rung changes more than 2 of {geometry, luminance, blur, light}". The
 * budget is the reason the ladder reads as one language rather than as five effects
 * firing at once: a rung that moves three channels has stopped being a rung and become
 * a scene.
 */
export declare const CHANNEL_BUDGET = 2;
/**
 * §4 HOVER — "size ≤8%". Stated as the multiplicative ceiling a hover scale may reach,
 * so a component row's own token is checkable against the ladder without the ladder
 * knowing that component exists. The shipped `--scale-hover` (1.08) sits exactly on it.
 */
export declare const HOVER_GEOMETRY_BUDGET = 1.08;
/**
 * Which channel each asymmetry law governs — the ruling the two roots' opposite
 * charters force (see the header). A checker reads THIS rather than assuming one
 * direction is universal.
 *
 * THE CONTROL SURFACE RUNS TWO CLOCKS, AND THIS IS THE LAW THAT KEEPS THEM APART.
 * A control's colour/border/shadow legs are clocked by an ATTACK channel and a RELEASE
 * channel, and neither may be re-pointed at the other:
 *   · ATTACK is bounded ABOVE by `ACKNOWLEDGE_WINDOW_MS` — `--duration-control` (the
 *     0.12s control beat, `@utility transition-control`) and `--engage-*-attack` both
 *     sit inside it. The standing strike against the 0.2s calm clock at
 *     `utilities/btn.css` is a statement about THIS channel and no other.
 *   · RELEASE is bounded BELOW by its own attack, by `light` here. A release inside the
 *     acknowledge window is not a faster acknowledgement, it is a cut.
 * A gate or a seat that reads one channel's bound as universal will "fix" the other into
 * nonexistence; that is the collision this constant exists to forbid.
 */
export declare const LADDER_EXIT_LAW: {
    /** Spatial legs depart faster than they arrive; the generator ships 0.6 ×. */
    readonly geometry: "faster-than-entry";
    /** Light legs outlive their attack; the envelope table ships release > attack. */
    readonly light: "slower-than-entry";
};
/**
 * The ladder. Ordered by ascending engagement, which is also the order a control
 * climbs: no rung may be reached without its predecessor being reachable.
 */
export declare const ENGAGE_LADDER: readonly EngageRungRow[];
/** Look one rung up by name. */
export declare function engageRung(rung: EngageRungName): EngageRungRow;
/**
 * The rungs that ride a given envelope role — the reverse index the light-channel
 * gate reads so a role's CSS clock can be checked against every rung that consumes it
 * without the check enumerating rungs by hand.
 */
export declare function rungsForEnvelope(role: EngageRole): readonly EngageRungRow[];
