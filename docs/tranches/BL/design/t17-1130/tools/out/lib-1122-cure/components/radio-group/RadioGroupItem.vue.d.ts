import type { HTMLAttributes } from "vue";
import type { PrimitiveProps } from "../_shared/primitive.js";
import type { SelectionValue } from "../_shared/selection.js";
export interface RadioGroupItemProps extends PrimitiveProps {
    value: SelectionValue;
    id?: string;
    disabled?: boolean;
    class?: HTMLAttributes["class"];
}
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<RadioGroupItemProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<RadioGroupItemProps> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
