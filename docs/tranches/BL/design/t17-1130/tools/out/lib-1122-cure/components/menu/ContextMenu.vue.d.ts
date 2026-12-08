import type { Direction } from "../_shared/primitive.js";
export interface ContextMenuProps {
    /** Logical reading direction for roving focus and submenu keys. */
    dir?: Direction;
    /** Whether opening the menu makes outside content inert (and locks page scroll
     *  through reka's lock). Default `false`: with a mouse the page stays operable and
     *  scrolls; on touch the open menu holds the page still. Either way, on touch a tap
     *  beside the menu closes it without pressing the page. */
    modal?: boolean;
}
export interface ContextMenuEmits {
    "update:open": [value: boolean];
}
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import("vue").DefineComponent<ContextMenuProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<ContextMenuProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    modal: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default?: () => unknown;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
