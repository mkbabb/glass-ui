import type { SortableId } from "./types.js";
declare const __VLS_export: <T>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        /** The reactive list being reordered. */
        items: readonly T[];
        getId: (item: T) => SortableId;
        getLabel?: (item: T) => string;
        label?: string;
        group?: string;
        handleSelector?: string | null;
    } & {
        onInsert?: ((index: number, item: unknown) => any) | undefined;
        onReorder?: ((next: T[]) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: import("vue").ShallowUnwrapRef<{
        isDragging: import("vue").ComputedRef<boolean>;
        dragId: import("vue").ComputedRef<SortableId | null>;
    }>) => void;
    attrs: any;
    slots: {
        default?: (props: {
            isDragging: boolean;
            dragId: SortableId | null;
        }) => any;
    };
    emit: ((evt: "insert", index: number, item: unknown) => void) & ((evt: "reorder", next: T[]) => void);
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
