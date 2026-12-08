import type { ComboboxValue } from "../_shared/selection.js";
import type { CommandProps } from "./types.js";
declare var __VLS_11: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_11) => any;
};
declare const __VLS_base: import("vue").DefineComponent<CommandProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: ComboboxValue) => any;
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<CommandProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: ComboboxValue) => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    disabled: boolean;
    open: boolean;
    defaultOpen: boolean;
    surface: import("../../index.js").Surface;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
