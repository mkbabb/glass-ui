import { type HTMLAttributes } from "vue";
type __VLS_Props = {
    /** Which overlay this trigger opens. */
    for?: "select" | "dropdown" | "popover";
    class?: HTMLAttributes["class"];
};
declare var __VLS_17: {}, __VLS_25: {}, __VLS_45: {}, __VLS_60: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_17) => any;
} & {
    icon?: (props: typeof __VLS_25) => any;
} & {
    default?: (props: typeof __VLS_45) => any;
} & {
    default?: (props: typeof __VLS_60) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    for: "select" | "dropdown" | "popover";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
