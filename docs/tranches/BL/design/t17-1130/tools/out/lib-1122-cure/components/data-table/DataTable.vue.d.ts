import type { DataTableColumn, DataTableProps, DataTableSort } from "./types.js";
declare const __VLS_export: <T extends Record<string, any>>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<DataTableProps<T> & {
        onSelect?: ((row: T) => any) | undefined;
        onFold?: ((columns: DataTableColumn<T>[]) => any) | undefined;
        "onUpdate:sort"?: ((sort: DataTableSort) => any) | undefined;
        "onUpdate:selectedRowId"?: ((id: PropertyKey) => any) | undefined;
        "onUpdate:tabbableRowId"?: ((id: PropertyKey) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        error?: (props: {}) => any;
    } & {
        caption?: (props: {}) => any;
    } & {
        'row-actions'?: (props: {
            row: T;
        }) => any;
    } & {
        'filtered-empty'?: (props: {}) => any;
    } & {
        empty?: (props: {}) => any;
    } & {
        sentinel?: (props: {}) => any;
    } & {
        caption?: (props: {}) => any;
    } & {
        error?: (props: {}) => any;
    } & {
        'row-actions'?: (props: {
            row: T;
        }) => any;
    } & {
        'filtered-empty'?: (props: {}) => any;
    } & {
        empty?: (props: {}) => any;
    } & {
        sentinel?: (props: {}) => any;
    };
    emit: ((evt: "select", row: T) => void) & ((evt: "fold", columns: DataTableColumn<T>[]) => void) & ((evt: "update:sort", sort: DataTableSort) => void) & ((evt: "update:selectedRowId", id: PropertyKey) => void) & ((evt: "update:tabbableRowId", id: PropertyKey) => void);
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
