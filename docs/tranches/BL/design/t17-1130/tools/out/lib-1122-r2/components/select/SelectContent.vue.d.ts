import type { HTMLAttributes } from "vue";
import type { PointerDownOutsideEvent } from "../_shared/interaction.js";
import type { FloatingPlacementProps } from "../_shared/overlay/index.js";
export interface SelectContentProps extends FloatingPlacementProps {
    class?: HTMLAttributes["class"];
}
export interface SelectContentEmits {
    closeAutoFocus: [event: Event];
    escapeKeyDown: [event: KeyboardEvent];
    pointerDownOutside: [event: PointerDownOutsideEvent];
    leaveFinished: [];
}
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import("vue").DefineComponent<SelectContentProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: PointerDownOutsideEvent) => any;
    closeAutoFocus: (event: Event) => any;
    leaveFinished: () => any;
}, string, import("vue").PublicProps, Readonly<SelectContentProps> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: PointerDownOutsideEvent) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
    onLeaveFinished?: (() => any) | undefined;
}>, {
    side: import("../_shared/overlay/index.js").FloatingSide;
    sideOffset: number;
    align: import("../_shared/overlay/index.js").FloatingAlign;
    alignOffset: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default?: (props: {}) => any;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
