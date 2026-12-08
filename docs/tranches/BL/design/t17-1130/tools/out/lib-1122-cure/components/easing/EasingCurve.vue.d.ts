import type { HTMLAttributes } from "vue";
/** `ink` is the subject; `ghost` is the same plot's other reading, held back. */
export type EasingStrokeTone = "ink" | "ghost";
/**
 * One plotted curve.
 *
 * `d` is a PATH, not a callable, and that is deliberate: a staircase's shape is its
 * exact riser positions, and a display unit handed a callable can only sample — which
 * is precisely how the previous plot spent 241 commands failing to draw a crisp
 * riser. The owner of the curve knows whether it is smooth or stepped and hands over
 * the exact path; `usePicker` publishes both.
 *
 * There is no `css` field, and its absence is load-bearing: a stroke that renders its
 * own literal is a SECOND print of the thing the editor prints exactly once. The plot
 * takes a `label`; the literal has one home.
 */
export interface EasingStroke {
    /** The path `d`, in the plot's SVG space (x rightwards, y downwards). */
    d: string;
    tone?: EasingStrokeTone;
}
type __VLS_Props = {
    /** The plotted curves, drawn in order. */
    strokes: EasingStroke[];
    /** Normalized travel position; the dot rides the FIRST `ink` stroke's curve. */
    progress?: number;
    /** The travelling dot's value at `progress`, in curve space (0 bottom). */
    travel?: number | null;
    /** Marks the plot as leaving the frame — the crossed edges take the accent. */
    clipped?: boolean;
    /**
     * Whether the ink stroke is DRAWN. Flip it to `false` and back a frame later
     * and the ink wipes itself on. Owned by the caller — this unit keeps no state
     * — and it defaults to `true`, so a plot that is merely shown is shown
     * finished.
     */
    drawn?: boolean;
    /** The plot's accessible name. */
    label?: string;
    class?: HTMLAttributes["class"];
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    class: string | false | Record<string, any> | import("vue").ClassValue[] | null;
    label: string;
    progress: number;
    travel: number | null;
    clipped: boolean;
    drawn: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
