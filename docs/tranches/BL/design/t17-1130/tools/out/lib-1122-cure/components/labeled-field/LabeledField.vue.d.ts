import type { LabeledFieldProps, LabeledFieldSlotProps } from "./types.js";
type __VLS_Slots = {
    default(props: LabeledFieldSlotProps): unknown;
    error?(): unknown;
};
declare const __VLS_base: import("vue").DefineComponent<LabeledFieldProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<LabeledFieldProps> & Readonly<{}>, {
    disabled: boolean;
    invalid: boolean;
    layout: import("./types.js").LabeledFieldLayout;
    controlLabelable: boolean;
    errorLive: import("./types.js").LabeledFieldErrorLive;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
