import { type HTMLAttributes } from "vue";
import { type ControlProps } from "../_shared/control.js";
import type { FormFieldProps, PrimitiveProps } from "../_shared/primitive.js";
import type { CheckedState, SelectionValue } from "../_shared/selection.js";
export interface CheckboxProps extends PrimitiveProps, FormFieldProps, ControlProps {
    modelValue?: CheckedState;
    defaultValue?: CheckedState;
    value?: SelectionValue;
    id?: string;
    class?: HTMLAttributes["class"];
}
declare var __VLS_14: {
    state: import("reka-ui").CheckboxCheckedState;
};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_14) => any;
};
declare const __VLS_base: import("vue").DefineComponent<CheckboxProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: CheckedState) => any;
}, string, import("vue").PublicProps, Readonly<CheckboxProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: CheckedState) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
