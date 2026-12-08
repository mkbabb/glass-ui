import { type ComputedRef, type Ref } from "vue";
import { jumpTerms } from "@mkbabb/value.js/easing";
/** The two curve-authoring modes — the two donor arms unified. */
export type EasingPickerMode = "bezier" | "steps";
/** A `(t: number) => number` easing callable — the value.js family shape. */
export type EasingFn = (t: number) => number;
/** The bezier control-point quad `[x1, y1, x2, y2]`. */
export type BezierPoints = [number, number, number, number];
/** A canonical CSS step jump term. */
export type JumpTerm = (typeof jumpTerms)[number];
/** A point in the plot's SVG space (x rightwards, y downwards). */
export interface CurvePoint {
    readonly x: number;
    readonly y: number;
}
/** The picker's v-model payload — the live curve callable + its re-parseable
 *  CSS literal + the mode, so a consumer can read back the authored curve. */
export interface EasingPickerValue {
    readonly mode: EasingPickerMode;
    /** The complete re-parseable CSS literal (`cubic-bezier(…)` / `steps(…)`). */
    readonly css: string;
    /** The live value.js easing callable the literal evaluates to. */
    readonly fn: EasingFn;
    /** The bezier control points (bezier mode). */
    readonly points: BezierPoints;
    /** The step jump count (steps mode). */
    readonly steps: number;
    /** The step jump term (steps mode). */
    readonly term: JumpTerm;
}
export interface UseEasingPickerOptions {
    /** The initial authored curve. Any subset; the rest takes the family default. */
    initial?: Partial<EasingPickerValue>;
}
export interface UseEasingPickerReturn {
    mode: Ref<EasingPickerMode>;
    preset: Ref<string>;
    points: Ref<BezierPoints>;
    presetNames: readonly string[];
    selectPreset: (name: string) => void;
    setHandle: (index: 0 | 1, x: number, y: number) => void;
    steps: Ref<number>;
    term: Ref<JumpTerm>;
    terms: readonly JumpTerm[];
    /** The bezier callable, live in both modes (the ghost stroke reads it). */
    bezierFn: ComputedRef<EasingFn>;
    /** The staircase callable, live in both modes. */
    stepFn: ComputedRef<EasingFn>;
    /** The callable for the ACTIVE mode — the one the readout and the dot follow. */
    easingFn: ComputedRef<EasingFn>;
    /** The complete re-parseable readout literal for the active mode. */
    readout: ComputedRef<string>;
    /** Whether the authored readout round-trips through Value's CSS parser. */
    reparseOk: ComputedRef<boolean>;
    /** The full v-model payload (mode + css + fn + raw params). */
    value: ComputedRef<EasingPickerValue>;
    /** The AUTHORED handle coords in SVG space — may sit outside the frame. */
    handlesSvg: ComputedRef<CurvePoint[]>;
    /** Where the handles PAINT: on their own leader, clamped to the frame edge. */
    handlePins: ComputedRef<CurvePoint[]>;
    /** The two leader anchors, `(0,1)` and `(1,0)` in SVG space. */
    leaderAnchors: readonly CurvePoint[];
    /** The bezier path `d` (`M 0 1 C …`) — the authored control points, unclamped. */
    bezierPathD: ComputedRef<string>;
    /** The staircase path `d` — constructed from the callable, never sampled. */
    stepPathD: ComputedRef<string>;
    /** The active curve's exact extrema and whether it leaves the constant frame. */
    excursion: ComputedRef<{
        min: number;
        max: number;
        clipped: boolean;
    }>;
    progress: Ref<number>;
    playing: Ref<boolean>;
    playbackState: ComputedRef<"idle" | "playing" | "complete">;
    reducedMotion: Readonly<Ref<boolean>>;
    playTravel: () => void;
    cancelTravel: () => void;
    stopTravel: () => void;
}
/**
 * The `<EasingPicker>` editor state. Composes the value.js math; owns the chassis
 * (control points, the literal, the constant-frame geometry, the rAF travel).
 */
export declare function useEasingPicker(options?: UseEasingPickerOptions): UseEasingPickerReturn;
