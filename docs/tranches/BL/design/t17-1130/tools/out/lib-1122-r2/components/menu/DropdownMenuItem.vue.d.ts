import { type HTMLAttributes } from "vue";
export interface DropdownMenuItemProps {
    disabled?: boolean;
    /** Text used by the menu's typeahead engine when slot text is not sufficient. */
    textValue?: string;
    inset?: boolean;
    class?: HTMLAttributes["class"];
}
export interface DropdownMenuItemEmits {
    /** Cancel this event to keep the menu open. */
    select: [event: Event];
}
type __VLS_Slots = {
    default?: () => unknown;
};
declare const __VLS_base: import("vue").DefineComponent<DropdownMenuItemProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (event: Event) => any;
}, string, import("vue").PublicProps, Readonly<DropdownMenuItemProps> & Readonly<{
    onSelect?: ((event: Event) => any) | undefined;
}>, {
    disabled: boolean;
    inset: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
