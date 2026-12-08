import type { HTMLAttributes } from "vue";
import type { SelectionValue } from "../_shared/selection.js";
export interface SelectItemProps {
    value: SelectionValue;
    disabled?: boolean;
    textValue?: string;
    class?: HTMLAttributes["class"];
    hideIndicator?: boolean;
}
export type SelectItemSelectEvent = CustomEvent<{
    originalEvent: PointerEvent | KeyboardEvent;
    value: SelectionValue;
}>;
export interface SelectItemEmits {
    select: [event: SelectItemSelectEvent];
}
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import("vue").DefineComponent<SelectItemProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (event: SelectItemSelectEvent) => any;
}, string, import("vue").PublicProps, Readonly<SelectItemProps> & Readonly<{
    onSelect?: ((event: SelectItemSelectEvent) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default?: (props: {}) => any;
} & {
    description?: (props: {}) => any;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
