export interface TooltipProps {
    /** Controlled visibility. */
    open?: boolean;
    /** Initial visibility for an uncontrolled tooltip. */
    defaultOpen?: boolean;
    /** Per-tooltip override of the provider's opening delay. */
    delayDuration?: number;
    disabled?: boolean;
}
export interface TooltipEmits {
    "update:open": [value: boolean];
}
type __VLS_Slots = {
    default?: () => unknown;
};
declare const __VLS_base: import("vue").DefineComponent<TooltipProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<TooltipProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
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
