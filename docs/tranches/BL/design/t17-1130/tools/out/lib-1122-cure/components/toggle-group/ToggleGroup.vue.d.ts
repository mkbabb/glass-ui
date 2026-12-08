import { type HTMLAttributes } from "vue";
import type { Orientation } from "../_shared/axes.js";
import { type ControlProps, type ControlSize } from "../_shared/control.js";
import type { SelectionMode, SelectionValue } from "../_shared/selection.js";
export interface ToggleGroupProps extends ControlProps {
    /** `single` — a one-of-N chooser. `multiple` — N independent toggles. */
    type: SelectionMode;
    orientation?: Orientation;
    size?: ControlSize;
    class?: HTMLAttributes["class"];
}
type __VLS_Props = ToggleGroupProps;
type __VLS_ModelProps = {
    modelValue?: SelectionValue | SelectionValue[];
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare var __VLS_1: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: SelectionValue | SelectionValue[] | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: SelectionValue | SelectionValue[] | undefined) => any) | undefined;
}>, {
    size: ControlSize;
    orientation: Orientation;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
