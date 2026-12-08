import type { MetricProps } from "./types.js";
declare var __VLS_1: {}, __VLS_3: {}, __VLS_5: {}, __VLS_7: {}, __VLS_9: {};
type __VLS_Slots = {} & {
    label?: (props: typeof __VLS_1) => any;
} & {
    value?: (props: typeof __VLS_3) => any;
} & {
    unit?: (props: typeof __VLS_5) => any;
} & {
    delta?: (props: typeof __VLS_7) => any;
} & {
    context?: (props: typeof __VLS_9) => any;
};
declare const __VLS_base: import("vue").DefineComponent<MetricProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<MetricProps> & Readonly<{}>, {
    size: import("./types.js").MetricSize;
    loading: boolean;
    posture: import("./types.js").MetricPosture;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
