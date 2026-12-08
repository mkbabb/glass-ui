import type { Direction } from "../_shared/primitive.js";
export interface DropdownMenuProps {
    /** Logical reading direction for roving focus and submenu keys. */
    dir?: Direction;
    /** Whether opening the menu makes outside content inert (and locks page scroll
     *  through reka's lock). Default `false`: with a mouse the page stays operable and
     *  scrolls; on touch the open menu holds the page still. Either way, on touch a tap
     *  beside the menu closes it without pressing the page. */
    modal?: boolean;
    /** Controlled open state. */
    open?: boolean;
    /** Initial open state when the menu is uncontrolled. */
    defaultOpen?: boolean;
}
export interface DropdownMenuEmits {
    "update:open": [value: boolean];
}
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import("vue").DefineComponent<DropdownMenuProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<DropdownMenuProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    modal: boolean;
    open: boolean;
    defaultOpen: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default?: () => unknown;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
