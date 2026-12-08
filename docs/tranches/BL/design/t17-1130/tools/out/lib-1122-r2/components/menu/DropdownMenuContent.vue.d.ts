import { type HTMLAttributes } from "vue";
import type { FocusOutsideEvent, PointerDownOutsideEvent } from "../_shared/interaction.js";
import { type FloatingPlacementProps } from "../_shared/overlay/index.js";
export interface DropdownMenuContentProps extends FloatingPlacementProps {
    class?: HTMLAttributes["class"];
}
export interface DropdownMenuContentEmits {
    escapeKeyDown: [event: KeyboardEvent];
    pointerDownOutside: [event: PointerDownOutsideEvent];
    focusOutside: [event: FocusOutsideEvent];
    interactOutside: [event: PointerDownOutsideEvent | FocusOutsideEvent];
    closeAutoFocus: [event: Event];
    leaveFinished: [];
}
type __VLS_Slots = {
    default?: () => unknown;
};
declare const __VLS_base: import("vue").DefineComponent<DropdownMenuContentProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: PointerDownOutsideEvent) => any;
    focusOutside: (event: FocusOutsideEvent) => any;
    interactOutside: (event: PointerDownOutsideEvent | FocusOutsideEvent) => any;
    closeAutoFocus: (event: Event) => any;
    leaveFinished: () => any;
}, string, import("vue").PublicProps, Readonly<DropdownMenuContentProps> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: PointerDownOutsideEvent | FocusOutsideEvent) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
    onLeaveFinished?: (() => any) | undefined;
}>, {
    side: import("../_shared/overlay/index.js").FloatingSide;
    sideOffset: number;
    align: import("../_shared/overlay/index.js").FloatingAlign;
    alignOffset: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
