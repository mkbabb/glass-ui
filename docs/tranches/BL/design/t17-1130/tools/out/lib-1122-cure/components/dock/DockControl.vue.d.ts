import { type ButtonHTMLAttributes, type Component, type HTMLAttributes } from "vue";
/**
 * <DockControl> is the single dock control, with icon and tab geometry selected by
 * a `shape` discriminant:
 *
 *   • `shape="icon"` (default) — fixed-square icon control with glass hover,
 *     interruptible spring press, the selectable `active` glass-capsule seat.
 *   • `shape="tab"` — auto-sized text-tab control with
 *     the de-red'd glass hover register.
 *
 * ONE FACE, the folded safe-inset. Both shapes read the shared `.glass-capsule`
 * face (glass/glass-capsule.css): the painted plate insets via the dock-scoped
 * `--dock-control-safe-inset` fold, while the HIT CELL stays the full
 * `--dock-control-size` (≥44px on coarse via the density clamp) — hit box ≠ paint
 * box. `overflow: visible` keeps the painted inset unclipped.
 *
 * A DECLARED SEAT. The host carries `data-glass-dock-seat` (`DOCK_SEAT_ATTR`), so a
 * control seated directly in a dock run is roved by it (atlas G-4, b-ii).
 *
 * Role rides the consumer: an `active` control stamps `aria-pressed` (the
 * AT-selectable semantic) + `data-active` (the CSS hook reading the
 * `--dock-control-active-bg` "selected reads as glass" tier — never a saturated
 * brand hue). A dock built on `useSelectionGroup` threads the
 * role-per-mode (radio/tab/pressed) at the group level.
 */
type __VLS_Props = {
    /**
     * The control shape — `icon` (default, fixed-square) or `tab` (auto-sized
     * text tab). The fold's ONE axis.
     */
    shape?: "icon" | "tab";
    /** Compact icon variant: auto-sized instead of fixed square (icon shape). */
    compact?: boolean;
    /**
     * Toggle state — a THREE-state discriminant. Unset ⇒ nav mode (no
     * `aria-pressed`); `false` ⇒ off-state toggle (`aria-pressed="false"`);
     * `true` ⇒ on (`aria-pressed="true"` + `data-active` + the `.glass-capsule`
     * selected seat, both truthy-gated).
     */
    active?: boolean;
    /** Button type (default "button" to prevent form submission). */
    type?: ButtonHTMLAttributes["type"];
    /**
     * Disabled state (the four-state contract). A boundary nav control stays
     * PRESENT-but-disabled — FOCUSABLE via `aria-disabled` (never the native
     * `disabled` stamp that drops it from the tab order), with activation
     * suppressed — so the row geometry holds and AT can still discover it.
     */
    disabled?: boolean;
    /** Host tag/component (reka-ui Primitive `as`; default "button"). */
    as?: string | Component;
    /** Merge props onto a slotted child instead of rendering a host tag. */
    asChild?: boolean;
    class?: HTMLAttributes["class"];
};
declare var __VLS_18: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_18) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    type: "button" | "reset" | "submit";
    disabled: boolean;
    as: string | Component;
    asChild: boolean;
    shape: "icon" | "tab";
    compact: boolean;
    active: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
