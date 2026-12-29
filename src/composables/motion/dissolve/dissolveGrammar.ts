// The vaporize: the one dismissal the library builds. The backdrop filter releases in three
// channels on three clocks while the ink drops first.
//
// It mints no clock: the recipe reads `--exit-overlay-duration` (derived from the `panel`
// row's own settle) and spends it in the measured ratio, so a dismissal never outlasts the
// arrival it reverses.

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
export const VAPORIZE_CONSTANTS = {
    /** §4b: sat : dim : blur = 1 : 1.36 : 1.72, saturation first, blur last. */
    channelRatio: { saturate: 1, dim: 1.36, blur: 1.72 },
    /** Amendment: the ink's collapse completes at 40% of the travel. */
    inkCollapseFraction: 0.4,
    /** Amendment: the ink's alpha floors at 0.30 where the collapse completes. */
    inkOpacityFloor: 0.3,
    /** Amendment: the ink's blur peaks at half the element's own block size. */
    inkBlurHeightRatio: 0.5,
} as const;

/**
 * The total travel is the BLUR channel's clock, because blur is always last. Every other
 * clock in the recipe is this one times a ratio, so the recipe carries exactly one
 * duration token and spends it.
 */
export function channelFraction(channel: keyof typeof VAPORIZE_CONSTANTS.channelRatio): number {
    const { channelRatio } = VAPORIZE_CONSTANTS;
    return channelRatio[channel] / channelRatio.blur;
}

/**
 * Where the ink's blur peaks, as a fraction of the travel. The blur leads the fade by the
 * SAME ratio the saturation leads the blur — the mechanism's one ratio, spent twice,
 * rather than a second lead figure nobody measured.
 */
export function inkBlurFraction(): number {
    return VAPORIZE_CONSTANTS.inkCollapseFraction / VAPORIZE_CONSTANTS.channelRatio.blur;
}

/**
 * The panel — plate, rim and cast — is gone when the DIM channel lands; the backdrop's
 * blur runs on to the end. This is "the backdrop outlives the panel by two frames" stated
 * as what it is: a floor, in milliseconds, that a given travel either clears or does not.
 * At the shipped travel it clears it several times over, and the arm checks the arithmetic
 * rather than a remembered millisecond. The frame the floor is counted in is the shared
 * `FRAME_MS` (`motion/core/constants.ts`) — this table mints no second one.
 */
export function backdropOutlivesPanel(travelMs: number): number {
    return travelMs * (1 - channelFraction("dim"));
}

/**
 * The corner affordance's placement, from `IOS27-ARCHIVE.md` §3 as adjudicated by CWT O-10
 * (`:1293`): the disc's centre sits ON the element's corner point, nudged inward by ~6.5%
 * of its own diameter, so about 70% of it floats free and it visually rests on the corner
 * arc. `offset` is what both insets take, in units of the diameter — negative, because the
 * disc hangs outside the box. The diameter itself is 0.42 × a SQUARE host's edge; a
 * non-square host names its own, which is why `size` is a knob and not a derivation.
 */
export const CORNER_AFFORDANCE = {
    /** §3: diameter = 0.42 × the element's edge length (25.3pt on a 60pt icon). */
    edgeRatio: 0.42,
    /** §3: the centre is nudged inward by ~6.5% of the disc's own diameter. */
    inwardNudge: 0.065,
} as const;

/** The inset both axes take, in units of the diameter. Negative: the disc hangs out. */
export function cornerAffordanceOffset(): number {
    return CORNER_AFFORDANCE.inwardNudge - 0.5;
}
