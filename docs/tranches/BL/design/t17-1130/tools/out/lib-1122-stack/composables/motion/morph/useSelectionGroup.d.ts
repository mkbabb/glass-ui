import { type ComputedRef, type Ref } from "vue";
import { type SelectionOption } from "./useSelectionIndicator.js";
import type { SelectionValue } from "../../../components/_shared/selection.js";
import { type TabActivation } from "../../../components/tabs/composables/useTabRovingFocus.js";
/**
 * useSelectionGroup is the library's single headless selection engine. The dock
 * control run and `<SegmentedTabs>` are the SAME thing — a roving-focus selection
 * strip with a traveling indicator — and both compose it (BK #19 W-SELECTION-ONE
 * made SegmentedTabs the second; the arm at `tests/gates/overfit-structure.test.ts`
 * forbids a third assembly). `<ToggleGroup>` is the THIRD consumer, adopted at
 * **BK #84 W-TOGGLE-ROW**: reka retired from that component entirely and it now
 * feeds this engine from an item registry, taking the role-per-mode ARIA, the
 * roving machine and the recenter while DECLINING the indicator — `indicatorRef`
 * omitted, which is the "plain toggle row" the param below already named as a
 * first-class caller. The C-1 `SelectionOption["value"]` widening landed with it
 * (`string` → `SelectionValue`), so the engine's consumer set is THREE, and this
 * doc says three. The assembly, reka-free and engine-free so it ships on
 * `/motion-core`:
 *
 *   • the SELECTION MODEL — `single` (one scalar) | `multiple` (an array of them),
 *     at the OPTION TYPE's own value (`O["value"]`), driven off a caller-owned
 *     `model` ref (no shadow registry — the ONE registry discipline);
 *   • the ROVING MACHINE — `useTabRovingFocus` composed VERBATIM (exactly-one-
 *     tabstop, axis-derived arrows, Home/End, wrap, disabled-skip);
 *   • the ONE TRAVELING-INDICATOR WRITER — `useSelectionIndicator` (the
 *     center-anchored ResizeObserver measure), so the
 *     dock and tabs indicator is Safari-identical by construction;
 *   • the RECENTER CALL — on every select, and on every focus move of the roving
 *     machine, the item's nearest scroll container scrolls it into view
 *     (`revealInScroller`): the strip's own run when it has one, or else the pane or
 *     the page it sits in. No scroller past that container moves.
 *
 * ROLE-PER-MODE rides the engine (the WAI-ARIA contract):
 *   • `radiogroup` — a single-select CHOOSER: `role="radio"` + `aria-checked`;
 *   • `tablist` — panel navigation: `role="tab"` + `aria-selected`;
 *   • `group` — N independent toggles: `aria-pressed` (no item `role`).
 */
export type SelectionMode = "single" | "multiple";
export type SelectionRole = "radiogroup" | "tablist" | "group";
export interface UseSelectionGroupParams<O extends SelectionOption> {
    /** The selectable options (index-aligned to `buttonRefs`). */
    options: ComputedRef<O[]>;
    /**
     * The caller-owned selection model — the ONE registry (no shadow state). A
     * `single`-mode group reads/writes one option value; a `multiple`-mode group an
     * array of them. Keyed to `O["value"]` rather than fixed at `string` (BK #84
     * C-1), so a caller whose options carry `SelectionValue` keeps its own scalar
     * end to end and a caller whose options carry `string` sees exactly what it saw
     * before — the widening is by DERIVATION, so it breaks nothing.
     */
    model: Ref<O["value"] | O["value"][] | undefined>;
    /** `single` (default) | `multiple`. */
    mode?: ComputedRef<SelectionMode> | SelectionMode;
    /**
     * The ARIA role register — `radiogroup` (single chooser), `tablist` (panel
     * navigation), or `group` (N toggles). Defaults to `radiogroup` for `single`
     * and `group` for `multiple`.
     */
    role?: ComputedRef<SelectionRole> | SelectionRole;
    /** True for the vertical (block-axis) orientation. */
    vertical?: ComputedRef<boolean>;
    /** Whether roving focus selects immediately. Defaults to automatic. */
    activation?: ComputedRef<TabActivation> | TabActivation;
    /** The container scroller root (observed by the indicator's ResizeObserver). */
    containerRef: Ref<HTMLElement | null>;
    /**
     * The traveling-indicator element (the measured node). Omit (or leave null) for
     * a group with no glide indicator at all (a plain toggle row). ~~The MEASURE does not no-op, and BK #84's rewording asserted
     * that it did: `useSelectionIndicator` attaches its `ResizeObserver`
     * unconditionally — that is the Safari-identical guarantee — and
     * `updateSingleSlider` keeps writing a `singleSliderStyle` such a caller never
     * reads. Economizing it is the indicator writer's own change to make.~~
     * [2026-08-08 · BK #71, RT-84O: the change was made, in the file this
     * text routed it to. `updateSingleSlider` now returns before its first rect read
     * when `indicatorRef` is null, so such a caller runs ZERO layout. What #84 wrote
     * was true of #84's HEAD and is false of this one — the `ResizeObserver` still
     * attaches unconditionally (that guarantee is untouched), and a strip that
     * appears late is measured on arrival because the indicator is a CHILD of the
     * container, so the container watcher already covers it.]
     */
    indicatorRef?: Ref<HTMLElement | null>;
    /** Per-option item refs, index-aligned to `options`. */
    buttonRefs: Ref<HTMLElement[]>;
}
export interface UseSelectionGroupReturn<V extends SelectionValue = string> {
    /** The active option values (one for `single`, N for `multiple`). */
    activeValues: ComputedRef<V[]>;
    /** True when `value` is currently selected. */
    isSelected: (value: V) => boolean;
    /**
     * Commit a selection at `idx` — writes the model (toggle in `multiple`),
     * and recenters the item in its nearest scroll container.
     */
    select: (value: V, idx: number) => void;
    /** The roving tabindex for option `idx` (`0` for the tabstop, `-1` else). */
    rovingTabindex: (idx: number) => number;
    /** The strip-root keydown handler (axis-derived arrows + Home/End). */
    onKeydown: (e: KeyboardEvent) => void;
    /** Inline style for the single-select traveling indicator (the ONE writer). */
    singleSliderStyle: Ref<Record<string, string>>;
    /** The resolved group `role` (`radiogroup` | `tablist` | `group`). */
    groupRole: ComputedRef<SelectionRole>;
    /** The per-item ARIA attributes for `value`, role-per-mode. */
    itemAttrs: (value: V) => Record<string, string>;
}
export declare function useSelectionGroup<O extends SelectionOption>(params: UseSelectionGroupParams<O>): UseSelectionGroupReturn<O["value"]>;
