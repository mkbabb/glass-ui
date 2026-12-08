import { type ComputedRef, type CSSProperties, type MaybeRefOrGetter, type Ref } from "vue";
import type { DataTableColumn } from "../types.js";
export interface UseDataTableFitOptions<T> {
    /** Whether the table folds the columns that do not fit. */
    enabled: MaybeRefOrGetter<boolean>;
    /** Every column, in order, shown or folded. */
    columns: MaybeRefOrGetter<DataTableColumn<T>[]>;
    /**
     * The ruler: out of flow inside the viewport, so its own inline size is the
     * viewport's. Each child with `data-column` carries one column's width; a child with
     * `data-actions` carries the row-actions column.
     */
    ruler: Readonly<Ref<HTMLElement | null>>;
    /** The viewport: the table whose moving columns' cells take each frame. */
    viewport: Readonly<Ref<HTMLElement | null>>;
}
/** Which row a cell sits in: the header's or a body row. */
export type DataTableFoldPart = "head" | "body";
export interface UseDataTableFitReturn<T> {
    /** The columns the table renders: the leading ones that fit, and any column on its way out or in. */
    shown: ComputedRef<DataTableColumn<T>[]>;
    /** The columns that do not fit, in order, reported as their fold starts. */
    folded: ComputedRef<DataTableColumn<T>[]>;
    /** The cell style of a column folding or returning; undefined for a column at rest. */
    foldStyle: (col: DataTableColumn<T>, part: DataTableFoldPart) => CSSProperties | undefined;
    /** The inline size a moving column's content keeps, so it never rewraps; undefined at rest. */
    foldContent: (col: DataTableColumn<T>, part: DataTableFoldPart) => string | undefined;
    /** The `data-fold` a moving column's cells carry, which marks the cells each frame is
     *  written on; undefined at rest. */
    foldSlot: (col: DataTableColumn<T>) => number | undefined;
}
/**
 * The ruler measures every column whether or not the table shows it, so hiding a column
 * never changes the measure that hid it. The observer takes sizes from its entries only,
 * and the fold resizes nothing it observes: the ruler is out of flow and as wide as the
 * viewport, whose inline size the fold leaves alone.
 *
 * THE FOLD. A column that stops fitting does not leave in one frame: its width goes to 0
 * and its cells fade on the `dock` spring while the columns before it take the freed
 * width in the same motion, and a column that fits again opens the same way. Its width
 * is at most the room the columns before it leave, so the table never overflows the
 * viewport on the way. Only the change of count moves on the spring; a viewport that
 * resizes moves every width with it, frame for frame. Under reduced motion the same
 * change eases over `--duration-control`, the width with the fade, so nothing cuts.
 * Each frame writes the moving column's width, scaled insets and opacity onto that column's
 * own cells, which carry `data-fold`, as properties no descendant inherits. So a frame
 * renders nothing and restyles only those cells; the rest of the table keeps its style and
 * is laid out again.
 *
 * A shown column whose declared `width` changes eases to the new width on the same clock,
 * and a column that folds as it changes folds from the width it had, so a host that
 * re-declares its widths moves the table as a fold does. The column holds its width from
 * the flush that re-declares it, before that render paints; the ruler's report then gives
 * only the width it eases to and the count, whenever the browser delivers it.
 *
 * While a column moves the viewport carries `data-folding`.
 */
export declare function useDataTableFit<T>(options: UseDataTableFitOptions<T>): UseDataTableFitReturn<T>;
