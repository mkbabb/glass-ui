import { type HTMLAttributes } from "vue";
import { type ControlProps } from "../_shared/control.js";
import type { FormFieldProps, PrimitiveProps } from "../_shared/primitive.js";
import type { SelectionValue } from "../_shared/selection.js";
export interface SwitchProps extends PrimitiveProps, FormFieldProps, ControlProps {
    modelValue?: boolean;
    defaultValue?: boolean;
    id?: string;
    value?: SelectionValue;
    class?: HTMLAttributes["class"];
}
declare const __VLS_export: import("vue").DefineComponent<SwitchProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<SwitchProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
