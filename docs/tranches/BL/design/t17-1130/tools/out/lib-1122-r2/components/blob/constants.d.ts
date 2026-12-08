import type { BlobMood, MoodParams } from "./types.js";
/** Compile-time satellite cap — mirrors `uSat*[N]` in metaball.frag.ts. */
export declare const MAX_SATS = 4;
/** Compile-time trail length — mirrors the `uTrail*[N]` arrays in metaball.frag.ts. */
export declare const TRAIL_N = 15;
/** Compile-time palette cap — mirrors `#define MAX_BLOB_STOPS` in metaball-uniforms.glsl.ts. */
export declare const MAX_BLOB_STOPS = 4;
/**
 * Canvas is CSS-sized 1.6x its layout wrapper (see GooBlob.vue). Positions are in
 * [-0.5, 0.5] normalized space mapped to canvas UVs. To make the layout footprint
 * represent the "visible blob region" and have the extra 60% of canvas serve as
 * overflow margin for satellite orbits, scale all length-like uniforms by
 * 1/1.6 = 0.625.
 */
export declare const POS_SCALE: number;
/**
 * The layout wrapper's half-width in body space, `0.5 * POS_SCALE` (0.3125) in canvas
 * UV. The body's painted reach (its radius, the breath amplitude and the edge noise)
 * stays inside it, so a stacked pulse never fills the canvas box.
 */
export declare const BODY_BOX_HALF = 0.5;
/** The full ordered scalar/vector uniform-name list the program builder caches a location per. */
/** A point in the 2-axis circumplex affect space. */
export interface AffectPoint {
    /** Pleasantness, -1 (unpleasant) .. +1 (pleasant). */
    valence: number;
    /** Activation, 0 (calm/sleepy) .. 1 (energized/excited). */
    arousal: number;
}
/**
 * Derive the full MoodParams from a {valence, arousal} point. Arousal drives the
 * motion energy (orbit speed, wobble, pulse rate/amp, noise, the iridescence/SSS
 * sheen); valence warms the palette (hue range, chroma, brightness) and the
 * pointer lean. ONE principled surface — the five named moods are samples of it.
 */
export declare function paramsFor({ valence, arousal }: AffectPoint): MoodParams;
/** The resolved per-mood target params (samples of the `paramsFor` surface). */
export declare const MOOD_TARGETS: Record<BlobMood, MoodParams>;
/** The per-mood cross-fade duration (ms). */
export declare const TRANSITION_MS: Record<BlobMood, number>;
/** Idle timeout (ms of no pointer) after which the blob drifts to `sleepy`. */
export declare const IDLE_SLEEP_MS = 6000;
/**
 * The palette's ease, in ms: each frame closes 1 - exp(-dt / PALETTE_EASE_MS) of the gap
 * between the colour it paints and the colour it was given, so a new colour settles in
 * about three of these. A frame's dt is held to one 30 Hz frame, so no frame moves it
 * more than a fifth of the way.
 */
export declare const PALETTE_EASE_MS = 160;
/** Click-impulse spring ring frequency (rad/s). */
export declare const PULSE_OMEGA = 18;
/** Click-impulse spring damping (< 1 = underdamped, overshoot-then-settle). */
export declare const PULSE_ZETA = 0.35;
/** The at-rest epsilon — velocity/position below this is "settled" (the park gate). */
export declare const REST_EPS = 0.001;
export declare const ORBIT_RANDOM_BASE = 0.85;
export declare const ORBIT_RANDOM_SPAN = 0.2;
export declare const SAT_WOBBLE1_BASE = 0.015;
export declare const SAT_WOBBLE1_SPAN = 0.02;
export declare const SAT_WOBBLE2_BASE = 0.01;
export declare const SAT_WOBBLE2_SPAN = 0.015;
export declare const BASE_OPACITY = 0.75;
/** Duration (ms) to blend from emerge endpoint into live orbit — eliminates snap. */
export declare const ORBIT_BLEND_MS = 2000;
/** Minimum spacing (ms) between satellite merge events. */
export declare const MERGE_STAGGER_MS = 3000;
/**
 * The bounded fission APEX (config-UV) — the orbit radius the fissioning satellite
 * breathes OUT to at its excursion peak. Beyond the body skin (0.22) by a clean gap that
 * exceeds the smin reach so the neck SNAPS; bounded so the single fissioner + apex rule
 * re-prevents the "two unrelated discs" failure WITHOUT the blanket never-leaves-reach
 * clamp. Paints at `FISSION_REACH_MAX · POS_SCALE` uv.
 */
export declare const FISSION_REACH_MAX = 0.4;
/** The fission PERIAPSIS (config-UV) — the merged-in radius the satellite gathers to before the snap (well inside the body skin, fully bonded). */
export declare const FISSION_REACH_MIN = 0.18;
/**
 * The full fission BEAT duration (ms) — the SLOW gather + FAST snap + re-merge window the
 * `fissioning` phase runs for. Long enough that the colony reads as a steady-state
 * merge↔split breath (perpetually mid-merge on one satellite while mid-split on another),
 * NOT a rare twitch. The `fissionSnap` curve maps the beat's `t in [0,1]` to the reach.
 */
export declare const FISSION_BEAT_MS = 5200;
/**
 * The fission INTENSITY → cadence map. `fissionAmp` (0..1, config × mood) scales how
 * OFTEN a satellite enters the fissioning beat vs the calm bonded breath: at amp 0 the
 * fission probability is 0 (the calm default never splits); at amp 1 a satellite reaching
 * its orbit-phase boundary enters `fissioning` with this probability instead of a plain
 * merge. Mood-coupled (excited raises the effective amp, sleepy lowers it).
 */
export declare const FISSION_PROB_AT_FULL = 0.75;
export declare const UNIFORM_NAMES: readonly ["uResolution", "uTime", "uBaseColor", "uPointer", "uPointerActive", "uPointerAttraction", "uPointerStrength", "uBodyRadius", "uPulsePhase", "uPulseAmp", "uNoiseAmp", "uNoiseFreq", "uNoiseSpeed", "uWarpAmp", "uSmoothK", "uMerge", "uStage", "uMorphT", "uMaxReach", "uLit", "uRimColor", "uLightDir", "uSpecStrength", "uSpecShininess", "uRimPower", "uRimStrength", "uShadow", "uShadowSoftness", "uIridescence", "uIridHue", "uIridSpeed", "uSssScale", "uSssPower", "uCoreGlow", "uHueRange", "uSatShift", "uBrightnessShift", "uColorNoiseFreq", "uColorNoiseSpeed", "uStopCount", "uSatCount", "uSatColorActive", "uTrailCount", "uVelocity", "uStretch"];
export type UniformName = (typeof UNIFORM_NAMES)[number];
