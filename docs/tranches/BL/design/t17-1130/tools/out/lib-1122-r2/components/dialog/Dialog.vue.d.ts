import { type DialogOrigin } from "./origin.js";
export interface DialogProps {
    open?: boolean;
    defaultOpen?: boolean;
    modal?: boolean;
    unmountOnHide?: boolean;
    /**
     * Where the content grows from and returns to: the control that opened it (the
     * button the reader pressed, taken from its click), or a rect in viewport
     * coordinates. Pass `null` when no control opened it (a link loaded with the dialog
     * open, a history step), and the plate blooms in place. A control is read as the
     * dialog opens and again as it closes, so the plate lands where the control is then;
     * one that has left the page keeps the rect read at the open.
     */
    origin?: DialogOrigin;
}
declare var __VLS_8: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_8) => any;
};
declare const __VLS_base: import("vue").DefineComponent<DialogProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<DialogProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
