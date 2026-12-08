import { type HTMLAttributes } from "vue";
import type { SelectionMode } from "../_shared/selection.js";
export type AccordionValue<TMode extends SelectionMode = SelectionMode> = TMode extends "single" ? string | undefined : string[];
export interface AccordionProps<TMode extends SelectionMode = SelectionMode> {
    /** Whether the disclosure owns one open item or any number of open items. */
    type: TMode;
    /** Controlled open item value or values. */
    modelValue?: TMode extends "single" ? string : string[];
    /** Initial value for an uncontrolled accordion. */
    defaultValue?: TMode extends "single" ? string : string[];
    /** In single mode, allow the open item to close. */
    collapsible?: TMode extends "single" ? boolean : never;
    /** Disable interaction for the complete disclosure group. */
    disabled?: boolean;
    class?: HTMLAttributes["class"];
}
export interface AccordionEmits<TMode extends SelectionMode = SelectionMode> {
    "update:modelValue": [value: AccordionValue<TMode>];
}
export interface AccordionSlotProps<TMode extends SelectionMode = SelectionMode> {
    modelValue: AccordionValue<TMode>;
}
declare const __VLS_export: <TMode extends SelectionMode>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<AccordionProps<TMode> & {
        "onUpdate:modelValue"?: ((value: AccordionValue<TMode>) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        default?: (props: AccordionSlotProps<TMode>) => unknown;
    };
    emit: (evt: "update:modelValue", value: AccordionValue<TMode>) => void;
}>) => import("vue").VNode & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_PrettifyLocal<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};
