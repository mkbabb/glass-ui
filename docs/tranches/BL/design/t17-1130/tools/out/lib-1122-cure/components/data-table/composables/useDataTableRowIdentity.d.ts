import { type ComputedRef, type MaybeRefOrGetter, type Ref } from "vue";
export interface RowEntry<T> {
    row: T;
    key: PropertyKey;
}
export type RowIdResolver<T> = (row: T) => PropertyKey | null | undefined;
export interface UseDataTableRowIdentityOptions<T> {
    rows: MaybeRefOrGetter<readonly T[]>;
    rowKey: MaybeRefOrGetter<string>;
    getRowId?: RowIdResolver<T> | Readonly<Ref<RowIdResolver<T> | undefined>>;
}
/** Resolve the stable, unique identities required by keyed interactive rows. */
export declare function useDataTableRowIdentity<T extends Record<string, any>>(options: UseDataTableRowIdentityOptions<T>): {
    rowEntries: ComputedRef<RowEntry<T>[]>;
};
