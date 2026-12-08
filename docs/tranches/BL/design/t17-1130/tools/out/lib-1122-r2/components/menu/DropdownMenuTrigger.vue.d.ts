import { type HTMLAttributes } from "vue";
import type { PrimitiveProps } from "../_shared/primitive.js";
export type DropdownMenuTriggerAction = "click" | "pointerdown";
export interface DropdownMenuTriggerProps {
    /** Merge trigger behavior into one interactive child. */
    asChild?: PrimitiveProps["asChild"];
    disabled?: boolean;
    /** Open on pointerdown for dock controls while preserving keyboard click. */
    action?: DropdownMenuTriggerAction;
    class?: HTMLAttributes["class"];
}
type __VLS_Slots = {
    default?: () => unknown;
};
declare const __VLS_base: import("vue").DefineComponent<DropdownMenuTriggerProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<DropdownMenuTriggerProps> & Readonly<{}>, {
    disabled: boolean;
    asChild: boolean;
    action: DropdownMenuTriggerAction;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
