type __VLS_Props = {
    /** Scroll axis. `"x"` is the horizontal strip, `"y"` the vertical column. Default `"x"`. */
    axis?: "x" | "y";
    /** Feather the start edge once scrolled past the start. Default `true`. */
    fadeStart?: boolean;
    /** Feather the end edge while trailing overflow remains. Default `true`. */
    fadeEnd?: boolean;
    /** Name the scroll port and expose it as a region. */
    ariaLabel?: string;
    /** Reference visible naming text and expose the scroll port as a region. */
    ariaLabelledby?: string;
};
declare var __VLS_1: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    axis: "x" | "y";
    fadeStart: boolean;
    fadeEnd: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
