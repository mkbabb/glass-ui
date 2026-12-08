import type { ComboboxItemProps } from "../_shared/selection.js";
declare var __VLS_10: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_10) => any;
};
declare const __VLS_base: import("vue").DefineComponent<ComboboxItemProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (event: import("../_shared/interaction.js").ListboxItemSelectEvent<import("../_shared/selection.js").SelectionValue>) => any;
}, string, import("vue").PublicProps, Readonly<ComboboxItemProps> & Readonly<{
    onSelect?: ((event: import("../_shared/interaction.js").ListboxItemSelectEvent<import("../_shared/selection.js").SelectionValue>) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
