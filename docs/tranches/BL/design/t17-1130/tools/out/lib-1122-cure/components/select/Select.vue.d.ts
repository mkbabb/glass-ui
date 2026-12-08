import type { Direction, FormFieldProps } from "../_shared/primitive.js";
import type { SelectionValue } from "../_shared/selection.js";
export interface SelectProps extends FormFieldProps {
    modelValue?: SelectionValue;
    defaultValue?: SelectionValue;
    open?: boolean;
    defaultOpen?: boolean;
    nullableValue?: string;
    dir?: Direction;
    autocomplete?: string;
    disabled?: boolean;
}
export interface SelectEmits {
    "update:modelValue": [value: SelectionValue];
    "update:open": [value: boolean];
}
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import("vue").DefineComponent<SelectProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: SelectionValue) => any;
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<SelectProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: SelectionValue) => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default?: (props: {}) => any;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
