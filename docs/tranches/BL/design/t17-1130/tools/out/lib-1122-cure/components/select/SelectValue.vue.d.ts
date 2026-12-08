import type { HTMLAttributes } from "vue";
export interface SelectValueProps {
    placeholder?: string;
    class?: HTMLAttributes["class"];
}
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import("vue").DefineComponent<SelectValueProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<SelectValueProps> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default?: (props: {
        selectedLabel: string[];
        modelValue: import("reka-ui").AcceptableValue | import("reka-ui").AcceptableValue[] | undefined;
    }) => any;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
