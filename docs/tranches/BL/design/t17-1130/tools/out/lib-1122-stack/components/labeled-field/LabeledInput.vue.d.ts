import type { LabeledInputProps } from "./types.js";
declare var __VLS_17: {};
type __VLS_Slots = {} & {
    error?: (props: typeof __VLS_17) => any;
};
declare const __VLS_base: import("vue").DefineComponent<LabeledInputProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string | number) => any;
}, string, import("vue").PublicProps, Readonly<LabeledInputProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
