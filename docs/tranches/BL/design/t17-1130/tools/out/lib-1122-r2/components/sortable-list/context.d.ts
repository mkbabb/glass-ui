import type { ComputedRef } from "vue";
import type { SortableId, SortableRowBinding, UseSortableReturn } from "./types.js";
export declare const provideSortableContext: (ctx: UseSortableReturn) => void;
export declare const useSortableContext: () => UseSortableReturn;
export interface SortableItemContext {
    id: SortableId;
    label: ComputedRef<string>;
    binding: SortableRowBinding;
}
export declare const provideSortableItemContext: (ctx: SortableItemContext) => void;
export declare const useSortableItemContext: () => SortableItemContext;
