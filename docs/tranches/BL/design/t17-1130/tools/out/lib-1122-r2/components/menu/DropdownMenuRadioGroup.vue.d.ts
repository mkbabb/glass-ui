import { type HTMLAttributes } from "vue";
import type { SelectionValue } from "../_shared/selection.js";
export interface DropdownMenuRadioGroupProps {
    modelValue?: SelectionValue;
    class?: HTMLAttributes["class"];
}
export interface DropdownMenuRadioGroupEmits {
    "update:modelValue": [value: SelectionValue];
}
type __VLS_Slots = {
    default?: () => unknown;
};
declare const __VLS_base: import("vue").DefineComponent<DropdownMenuRadioGroupProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: SelectionValue) => any;
}, string, import("vue").PublicProps, Readonly<DropdownMenuRadioGroupProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: SelectionValue) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
