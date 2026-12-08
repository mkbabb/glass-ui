import { type HTMLAttributes } from "vue";
import type { CheckedState } from "../_shared/selection.js";
export interface DropdownMenuCheckboxItemProps {
    modelValue?: CheckedState;
    disabled?: boolean;
    textValue?: string;
    class?: HTMLAttributes["class"];
}
export interface DropdownMenuCheckboxItemEmits {
    select: [event: Event];
    "update:modelValue": [value: boolean];
}
type __VLS_Slots = {
    default?: () => unknown;
};
declare const __VLS_base: import("vue").DefineComponent<DropdownMenuCheckboxItemProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (event: Event) => any;
    "update:modelValue": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<DropdownMenuCheckboxItemProps> & Readonly<{
    onSelect?: ((event: Event) => any) | undefined;
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
}>, {
    modelValue: CheckedState;
    disabled: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
