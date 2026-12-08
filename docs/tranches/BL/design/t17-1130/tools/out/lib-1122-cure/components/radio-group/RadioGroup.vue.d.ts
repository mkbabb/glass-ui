import type { HTMLAttributes } from "vue";
import type { Orientation } from "../_shared/axes.js";
import type { ControlProps } from "../_shared/control.js";
import type { Direction, FormFieldProps, PrimitiveProps } from "../_shared/primitive.js";
import type { SelectionValue } from "../_shared/selection.js";
export interface RadioGroupProps extends PrimitiveProps, FormFieldProps, ControlProps {
    modelValue?: SelectionValue;
    defaultValue?: SelectionValue;
    orientation?: Orientation;
    dir?: Direction;
    loop?: boolean;
    class?: HTMLAttributes["class"];
}
export interface RadioGroupEmits {
    "update:modelValue": [value: SelectionValue];
}
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import("vue").DefineComponent<RadioGroupProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: SelectionValue) => any;
}, string, import("vue").PublicProps, Readonly<RadioGroupProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: SelectionValue) => any) | undefined;
}>, {
    orientation: Orientation;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default?: (props: {}) => any;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
