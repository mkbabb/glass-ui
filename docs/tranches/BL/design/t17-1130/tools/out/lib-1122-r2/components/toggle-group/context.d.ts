import type { ComputedRef } from "vue";
import type { SelectionValue } from "../_shared/selection.js";
/** What an item publishes to its group. The element is the roving/recenter target. */
export interface ToggleItemEntry {
    /** The item's stable identity — the library's ONE scalar (never narrowed here). */
    readonly value: SelectionValue;
    /** Read live: an item may become disabled after it registers. */
    readonly disabled: () => boolean;
    /** The item's host button, or `null` before mount / after unmount. */
    el: HTMLElement | null;
}
/** What the group publishes back — every per-item answer, none of it re-derived. */
export interface ToggleGroupContext {
    register: (entry: ToggleItemEntry) => void;
    unregister: (entry: ToggleItemEntry) => void;
    /** `true` when the item's value is in the model (one for `single`, N for `multiple`). */
    isSelected: (value: SelectionValue) => boolean;
    /** Role-per-mode ARIA from the engine — `radio`/`aria-checked` or `aria-pressed`. */
    itemAttrs: (value: SelectionValue) => Record<string, string>;
    /** The roving tabindex: exactly one `0` in the group, `-1` everywhere else. */
    tabindex: (entry: ToggleItemEntry) => number;
    /** Commit — the engine's ONE selection path (model write + recenter). */
    select: (entry: ToggleItemEntry) => void;
    /** The group's disabled axis, so an item need not read two sources. */
    disabled: ComputedRef<boolean>;
}
export declare function provideToggleGroupContext(context: ToggleGroupContext): void;
export declare const useOptionalToggleGroupContext: () => ToggleGroupContext | null;
