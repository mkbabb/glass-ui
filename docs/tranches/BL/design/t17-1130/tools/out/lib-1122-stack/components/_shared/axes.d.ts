/** The surface-decoration axis. */
export declare const SURFACES: readonly ["glass", "veil", "opaque"];
export type Surface = (typeof SURFACES)[number];
/** The backdrop-sampling axis. `live` samples and filters what is painted behind the
 * plate on every frame; `static` samples nothing, so no backdrop-filter surface is
 * allocated. A plate in the page flow over a still field is the `static` case: nothing
 * moves behind it but the field, so the lens costs a full re-filter per scroll frame and
 * shows nothing the fill does not. Floating chrome that content scrolls under stays `live`. */
export declare const BACKDROP_MODES: readonly ["live", "static"];
export type BackdropMode = (typeof BACKDROP_MODES)[number];
/** The five-rung glass ladder. */
export declare const SURFACE_TIERS: readonly ["wash", "quiet", "resting", "floating", "overlay"];
export type SurfaceTier = (typeof SURFACE_TIERS)[number];
/** The scale axis — one honest ordinal; rung names ≡ the `--control-h-*` token cohort. */
export declare const SIZES: readonly ["xs", "sm", "md", "lg", "xl"];
export type Size = (typeof SIZES)[number];
/** The layout axis — the inline `"horizontal" | "vertical"` copies factor onto this, zero value change. */
export declare const ORIENTATIONS: readonly ["horizontal", "vertical"];
export type Orientation = (typeof ORIENTATIONS)[number];
/** The motion-weight axis — opt-DOWN, not opt-in (liquid-weight universal). */
export declare const MOTIONS: readonly ["full", "reduced", "off"];
export type Motion = (typeof MOTIONS)[number];
/** The tone axis — the semantic status register (`--<tone>` token cohort); NEVER a `variant` member. */
export declare const TONES: readonly ["neutral", "success", "warning", "info", "destructive"];
export type Tone = (typeof TONES)[number];
/** The overlay-placement axis — ONE union for every surface that sites itself against an
 * edge or the centre. `center` is the Dialog's rest and is excluded by the two consumers
 * that only ever anchor: `SidePlacement` (sheet/motion.ts) and `FloatingSide`
 * (_shared/overlay/placement.ts). */
export declare const PLACEMENTS: readonly ["center", "top", "right", "bottom", "left"];
export type Placement = (typeof PLACEMENTS)[number];
/** The overlay-trigger axis — click | hover | context (the sealed Popover Kronecker fold). */
export declare const TRIGGERS: readonly ["click", "hover", "context"];
export type Trigger = (typeof TRIGGERS)[number];
/** The overlay-backdrop axis — the flat scrim vs the graded box-following halo. */
export declare const BACKDROPS: readonly ["scrim", "graded"];
export type Backdrop = (typeof BACKDROPS)[number];
