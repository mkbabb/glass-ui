/**
 * The sortable drag transaction — propose / commit / cancel, and the vacancy.
 *
 * THE VACANCY IS THE INDICATOR. There is no drawn insertion line, no caret, no bar:
 * the rows between the source and the proposed position translate by one row's block
 * size, which opens a gap exactly where the row would land, and the lifted row's own
 * (unpainted) slot travels into it. One spatial account, one copy of the row, nothing
 * to keep in sync — the 7.0.0 gold shimmer bar had a mass 9.4× the indicator rung and
 * still could not say where an EMPTY list would receive.
 *
 * THE TRANSACTION IS PRESERVED BYTE-FOR-BYTE. The four announcements, the focus
 * retention, the single `reorder` emit, the O(rows) midpoint scan and the cross-list
 * transfer are the good half of this component and are not redesigned here. What
 * changed around them: a gesture must EARN the transaction (8px or the hold) before
 * a single word is announced, and the ghost is now taken before the source is marked.
 *
 * THE ROWS CARRY THEIR OWN CLOCK. `.sortable-item` transitions `transform` on the
 * dock curve unconditionally, so opening the vacancy and closing it are the same
 * mechanism read in two directions — there is no "parting mode" to enter and leave,
 * and clearing a transform animates home instead of snapping.
 */
import type { InstanceHandle, SortableId } from "./types.js";
import { type ShallowRef } from "vue";
/** A viewport top-left — where a plate is, or where it is going. */
interface Origin {
    x: number;
    y: number;
}
export interface DragControllerDeps {
    getItems: () => readonly unknown[];
    getId: (item: unknown) => SortableId;
    getLabel: (item: unknown) => string;
    elements: Map<SortableId, Element | null>;
    handle: InstanceHandle;
    onReorder: (next: unknown[]) => void;
    announce: (message: string) => void;
    focusItem: (id: SortableId) => void;
}
export interface DragController {
    dragId: ShallowRef<SortableId | null>;
    dropIndex: ShallowRef<number | null>;
    beginPointer: (id: SortableId, event: PointerEvent) => void;
    onKeydown: (id: SortableId, event: KeyboardEvent) => void;
    /** A sibling instance parts THIS list's rows for an incoming subject. */
    partForExternal: (index: number | null, block: number | null) => void;
    /** Where a subject arriving at `index` comes to rest — the releasing list's ask. */
    vacancyOrigin: (index: number) => Origin | null;
    cancel: () => void;
    dispose: () => void;
}
export declare function createDragController(deps: DragControllerDeps): DragController;
export {};
