import { type HTMLAttributes } from "vue";
import type { SelectionValue } from "../_shared/selection.js";
export interface ToggleGroupItemProps {
    /** Stable identity within the group. The library's ONE scalar. */
    value: SelectionValue;
    disabled?: boolean;
    class?: HTMLAttributes["class"];
}
type __VLS_Slots = {
    default?: () => unknown;
    indicator?: (props: {
        selected: boolean;
    }) => unknown;
};
declare const __VLS_base: import("vue").DefineComponent<ToggleGroupItemProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<ToggleGroupItemProps> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
