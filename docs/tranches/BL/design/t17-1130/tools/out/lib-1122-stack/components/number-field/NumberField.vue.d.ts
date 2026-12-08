import { type HTMLAttributes } from "vue";
import type { ControlSize } from "../_shared/control.js";
import type { FormFieldProps, PrimitiveProps } from "../_shared/primitive.js";
export interface NumberFieldProps extends PrimitiveProps, FormFieldProps {
    modelValue?: number | null;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    formatOptions?: Intl.NumberFormatOptions;
    locale?: string;
    disabled?: boolean;
    readonly?: boolean;
    id?: string;
    /** App-driven invalid state; locale parsing and native form behavior stay Reka-owned. */
    invalid?: boolean;
    /** The one size rung. Threads to the spinbutton and to both steppers. */
    size?: ControlSize;
    class?: HTMLAttributes["class"];
}
declare var __VLS_8: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_8) => any;
};
declare const __VLS_base: import("vue").DefineComponent<NumberFieldProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: number) => any;
}, string, import("vue").PublicProps, Readonly<NumberFieldProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: number) => any) | undefined;
}>, {
    size: ControlSize;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
