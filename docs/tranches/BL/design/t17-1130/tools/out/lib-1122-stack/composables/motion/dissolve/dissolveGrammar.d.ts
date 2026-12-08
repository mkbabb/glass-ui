/** The five dialects, by the name each is known by in the codex table. */
export type DissolveDialect = "auto-expiry" | "flicked" | "miniaturize" | "row-dissolve" | "vaporize";
/**
 * A row states what the dialect IS, who ended it, and which roster row owns the surface
 * that speaks it. It carries no figures: a dialect that this library has not built has no
 * constants to carry, and the one it HAS built keeps its constants in
 * `VAPORIZE_CONSTANTS` below, where the CSS mirror reads them.
 */
export interface DissolveDialectRow {
    readonly dialect: DissolveDialect;
    /** Who ended it — the selector the codex row rules by ("who ended it selects the dialect"). */
    readonly endedBy: "timer" | "gesture" | "system" | "user";
    /** Built by THIS library today, or named-and-routed. */
    readonly built: boolean;
    /** The roster row that owns the surface speaking it. */
    readonly owner: string;
    readonly comment: string;
}
/** The table. Reading order is the codex row's, not a precedence. */
export declare const DISSOLVE_DIALECTS: readonly DissolveDialectRow[];
/** Look one dialect up by name. */
export declare function dissolveDialect(dialect: DissolveDialect): DissolveDialectRow;
/**
 * The vaporize's measured constants, carried in ONE table.
 *
 * `channelRatio` traces to `IOS27-ARCHIVE.md` §4b: saturation, dim and blur reach 95% of
 * their released values at 184 / 250 / 317 ms — 1 : 1.36 : 1.72, monotone, ease-out, zero
 * overshoot on any channel, saturation always first and blur always last. The absolutes
 * are the archive's device; the ratio is the mechanism, and it is the ratio we keep.
 *
 * The other three are TR#30's amendments, stated there verbatim: the ink collapses by 40%
 * of the travel, its alpha floors at 0.30 on the way, and its blur peaks at half the
 * element's own height. `transform-free` and `the backdrop outlives the panel by two
 * frames` are the amendments that are structural rather than numeric — the first is an
 * absence the arms check, and the second is a FLOOR the ratio already clears (see
 * `backdropOutlivesPanel`).
 */
export declare const VAPORIZE_CONSTANTS: {
    /** §4b: sat : dim : blur = 1 : 1.36 : 1.72, saturation first, blur last. */
    readonly channelRatio: {
        readonly saturate: 1;
        readonly dim: 1.36;
        readonly blur: 1.72;
    };
    /** Amendment: the ink's collapse completes at 40% of the travel. */
    readonly inkCollapseFraction: 0.4;
    /** Amendment: the ink's alpha floors at 0.30 where the collapse completes. */
    readonly inkOpacityFloor: 0.3;
    /** Amendment: the ink's blur peaks at half the element's own block size. */
    readonly inkBlurHeightRatio: 0.5;
};
/**
 * The total travel is the BLUR channel's clock, because blur is always last. Every other
 * clock in the recipe is this one times a ratio, so the recipe carries exactly one
 * duration token and spends it.
 */
export declare function channelFraction(channel: keyof typeof VAPORIZE_CONSTANTS.channelRatio): number;
/**
 * Where the ink's blur peaks, as a fraction of the travel. The blur leads the fade by the
 * SAME ratio the saturation leads the blur — the mechanism's one ratio, spent twice,
 * rather than a second lead figure nobody measured.
 */
export declare function inkBlurFraction(): number;
/**
 * The panel — plate, rim and cast — is gone when the DIM channel lands; the backdrop's
 * blur runs on to the end. This is "the backdrop outlives the panel by two frames" stated
 * as what it is: a floor, in milliseconds, that a given travel either clears or does not.
 * At the shipped travel it clears it several times over, and the arm checks the arithmetic
 * rather than a remembered millisecond. The frame the floor is counted in is the shared
 * `FRAME_MS` (`motion/core/constants.ts`) — this table mints no second one.
 */
export declare function backdropOutlivesPanel(travelMs: number): number;
/**
 * The corner affordance's placement, from `IOS27-ARCHIVE.md` §3 as adjudicated by CWT O-10
 * (`:1293`): the disc's centre sits ON the element's corner point, nudged inward by ~6.5%
 * of its own diameter, so about 70% of it floats free and it visually rests on the corner
 * arc. `offset` is what both insets take, in units of the diameter — negative, because the
 * disc hangs outside the box. The diameter itself is 0.42 × a SQUARE host's edge; a
 * non-square host names its own, which is why `size` is a knob and not a derivation.
 */
export declare const CORNER_AFFORDANCE: {
    /** §3: diameter = 0.42 × the element's edge length (25.3pt on a 60pt icon). */
    readonly edgeRatio: 0.42;
    /** §3: the centre is nudged inward by ~6.5% of the disc's own diameter. */
    readonly inwardNudge: 0.065;
};
/** The inset both axes take, in units of the diameter. Negative: the disc hangs out. */
export declare function cornerAffordanceOffset(): number;
