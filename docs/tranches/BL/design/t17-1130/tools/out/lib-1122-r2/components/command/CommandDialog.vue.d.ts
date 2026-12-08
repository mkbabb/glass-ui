import type { CommandDialogProps } from "./types.js";
declare var __VLS_25: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_25) => any;
};
declare const __VLS_base: import("vue").DefineComponent<CommandDialogProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: import("./index.js").ComboboxValue) => any;
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<CommandDialogProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: import("./index.js").ComboboxValue) => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    modal: boolean;
    unmountOnHide: boolean;
    open: boolean;
    defaultOpen: boolean;
    surface: import("../_shared/axes.js").Surface;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
