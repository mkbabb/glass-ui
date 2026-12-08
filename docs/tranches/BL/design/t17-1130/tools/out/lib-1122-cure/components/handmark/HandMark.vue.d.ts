import { type HandShape } from "./stroke.js";
type __VLS_Props = {
    shape?: HandShape;
    color?: string;
    weight?: number;
    seed?: number;
    draw?: boolean;
    /**
     * When the mark draws in. `"mount"` draws as soon as it is measured; `"in-view"`
     * holds the mark undrawn until at least half of it is in the viewport, then
     * draws it, so a heading below the fold draws when the reader reaches it.
     */
    trigger?: "mount" | "in-view";
    /** With `trigger="in-view"`: undraw on leaving the viewport and draw again on each entry. */
    retrigger?: boolean;
};
declare function play(): void;
declare var __VLS_1: {}, __VLS_3: {}, __VLS_5: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
} & {
    default?: (props: typeof __VLS_3) => any;
} & {
    default?: (props: typeof __VLS_5) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {
    play: typeof play;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    drawn: () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onDrawn?: (() => any) | undefined;
}>, {
    shape: HandShape;
    weight: number;
    trigger: "mount" | "in-view";
    draw: boolean;
    retrigger: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
