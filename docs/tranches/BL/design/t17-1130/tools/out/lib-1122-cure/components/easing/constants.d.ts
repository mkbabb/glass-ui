/** The bezier-mode catalogue key used for the live-edited custom curve. */
export declare const CUSTOM_PRESET: "custom";
/** The default bezier-mode preset (a back-overshoot curve reads expressive). */
export declare const DEFAULT_BEZIER_PRESET: "ease-out-back";
/** The default steps-mode jump count + term. */
export declare const DEFAULT_STEP_COUNT = 4;
export declare const DEFAULT_STEP_TERM: "jump-end";
/** The steps-mode bounds. */
export declare const STEP_COUNT_MIN = 1;
export declare const STEP_COUNT_MAX = 12;
/** bezier-Y (0 bottom, 1 top) → SVG-Y (0 top, grows down). Its own inverse. */
export declare const SVG_FLIP: (y: number) => number;
/** The frame edges in both axes, in curve space AND in SVG space (the frame is
 *  square and the flip is an involution, so one pair serves both). */
export declare const FRAME_MIN: number;
export declare const FRAME_MAX: number;
/** THE constant viewBox — square, both modes, every preset, every frame of a drag. */
export declare const VIEW_BOX: `${number} ${number} ${number} ${number}`;
/** How far a control point may be authored past the unit box. Handles beyond the
 *  frame PIN to its edge along their own leader; the authored value keeps going. */
export declare const MAX_OVERSHOOT = 0.6;
/** Pointer hit radii in CSS PIXELS, never user units — a user-unit radius is a
 *  function of the frame and shrank to a 40.7px target at the small clamp, under
 *  the 44px coarse floor. 22px radius = the 44px diameter floor exactly. */
export declare const HANDLE_HIT_RADIUS_PX = 22;
export declare const HANDLE_HIT_RADIUS_TOUCH_PX = 28;
/** The one-shot rAF travel clock (ms) for the playback dot. */
export declare const TRAVEL_DURATION_MS = 1200;
/** The copy-feedback dwell (ms). */
export declare const COPY_FEEDBACK_MS = 1400;
/** Maximum wait for a Clipboard write before offering manual selection (ms). */
export declare const COPY_ATTEMPT_TIMEOUT_MS = 2000;
