import { type ComputedRef, type MaybeRefOrGetter } from "vue";
import type { DataTableColumn } from "../types.js";
export interface UseDataTableResponsiveOptions<T> {
    /** The column set being projected. */
    columns: MaybeRefOrGetter<DataTableColumn<T>[]>;
    /** Whether the responsive card projection is enabled. */
    responsive: MaybeRefOrGetter<boolean>;
    /** Container width (CSS px) below which the table collapses to cards. */
    cardBreakpoint: MaybeRefOrGetter<number>;
    /** The measured container width (0 before the first ResizeObserver frame). */
    containerWidth: MaybeRefOrGetter<number>;
}
export interface UseDataTableResponsiveReturn<T> {
    /** True when the table should render the stacked card-per-row projection. */
    isCard: ComputedRef<boolean>;
    /** The projection a container of `width` CSS px takes: the one rule `isCard` reads. */
    cardAt: (width: number) => boolean;
    /** The first column — the card's header line. */
    headerColumn: ComputedRef<DataTableColumn<T> | undefined>;
    /** Every column after the first — the card body's label/value pairs. */
    bodyColumns: ComputedRef<DataTableColumn<T>[]>;
}
/**
 * Derive the container-driven card-vs-table projection for a DataTable.
 *
 * `isCard` is true only once the container has measured (`width > 0`, guarding
 * the pre-measure frame) AND is narrower than `cardBreakpoint`. The header/body
 * column split is computed once so the template stays flat.
 */
export declare function useDataTableResponsive<T extends Record<string, any>>(options: UseDataTableResponsiveOptions<T>): UseDataTableResponsiveReturn<T>;
