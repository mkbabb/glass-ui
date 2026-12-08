import { type HTMLAttributes } from "vue";
export interface CollapsibleProps {
    /** Controlled disclosure state. */
    open?: boolean;
    /** Initial state for an uncontrolled disclosure. */
    defaultOpen?: boolean;
    disabled?: boolean;
    class?: HTMLAttributes["class"];
}
export interface CollapsibleEmits {
    "update:open": [value: boolean];
}
type __VLS_Slots = {
    default?: (props: {
        open: boolean;
    }) => unknown;
};
declare const __VLS_base: import("vue").DefineComponent<CollapsibleProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<CollapsibleProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    disabled: boolean;
    open: boolean;
    defaultOpen: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
