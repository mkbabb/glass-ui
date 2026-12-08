import type { Trigger } from "../_shared/axes.js";
export type PopoverTriggerMode = Extract<Trigger, "click" | "hover">;
export interface PopoverProps {
    /** Controlled visibility. */
    open?: boolean;
    /** Initial visibility for an uncontrolled popover. */
    defaultOpen?: boolean;
    /** Click command or pointer-adaptive hover preview. */
    trigger?: PopoverTriggerMode;
    /** Delay before a fine-pointer hover preview opens, in milliseconds. */
    openDelay?: number;
    /** Delay before a fine-pointer hover preview closes, in milliseconds. */
    closeDelay?: number;
    /** Hold an ancestor GlassDock open while this surface is visible. */
    keepDockOpen?: boolean;
    /**
     * THE A11Y AXIS — one fact, and the consequences that actually derive from
     * it.
     *
     * `false` (default): non-modal. Focus is never trapped and, with a mouse, the
     * page behind stays operable. On touch an open click popover holds the page still
     * (`useOverlayOutside`). `true`: modal while open — focus held in the plate, outside
     * pointers taken, the page behind inert — and the content stamps `aria-modal`
     * exactly then, because that is the one attribute this axis can enforce. The hold
     * lifts at the close, so the page is live while it leaves. Either way, on touch a
     * tap beside the popover closes it without pressing the page, as beside an iPhone's
     * popover.
     *
     * THE ROLE IS NOT ON THIS AXIS. The click arm keeps reka's `role="dialog"`
     * whether or not it is modal (`PopoverContent` writes it in its own
     * template, after `$attrs`, so nothing here could override it), and
     * `role="group"` belongs to the hover arm alone. A hover preview is never
     * modal by construction and ignores this prop.
     *
     * There used to be NO way to reach the modal state at all: `modal` never
     * reached `PopoverRoot`, and the content stripped `role`/`aria-modal` off
     * `$attrs` on the way past.
     */
    modal?: boolean;
}
export interface PopoverEmits {
    "update:open": [value: boolean];
}
type __VLS_Slots = {
    default?: () => unknown;
};
declare const __VLS_base: import("vue").DefineComponent<PopoverProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<PopoverProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    modal: boolean;
    open: boolean;
    defaultOpen: boolean;
    trigger: PopoverTriggerMode;
    openDelay: number;
    closeDelay: number;
    keepDockOpen: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
