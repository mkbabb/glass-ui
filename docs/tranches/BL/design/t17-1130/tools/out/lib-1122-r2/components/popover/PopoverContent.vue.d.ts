import { type HTMLAttributes } from "vue";
import type { DismissableContentEmits, PointerDownOutsideEvent } from "../_shared/interaction.js";
import { type FloatingPlacementProps } from "../_shared/overlay/index.js";
/**
 * A point or box on the page that is not an element: a map coordinate, a chart datum, a
 * text range. It reports its rect in viewport pixels; `contextElement` (the map's
 * canvas, say) tells the popover which scroll containers to watch.
 */
export interface PopoverVirtualElement {
    getBoundingClientRect(): {
        x: number;
        y: number;
        width: number;
        height: number;
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
    contextElement?: Element;
}
export interface PopoverContentProps extends FloatingPlacementProps {
    class?: HTMLAttributes["class"];
    /**
     * Anchor the content to this instead of the trigger: an element, or a virtual
     * element whose `getBoundingClientRect()` gives the anchor's rect. Side, align,
     * collision flipping and dismissal work exactly as they do on a trigger. To move
     * the anchor, pass a new object (a `computed` over your coordinates does this); the
     * content is re-placed once per new reference, with no layout read beyond its own
     * placement. Open it with `v-model:open` on `<Popover>`; no `PopoverTrigger` is
     * needed.
     */
    reference?: Element | PopoverVirtualElement;
    /** Teleport content to the document body. */
    portal?: boolean;
    /**
     * Accessible name. REQUIRED on the HOVER arm — that is the one arm this
     * component gives `role="group"`, and a group with no name is a landmark
     * screen readers cannot announce. The click arm is reka's `role="dialog"`
     * either way, modal or not, and may take its name from a heading inside
     * instead.
     */
    ariaLabel?: string;
}
export interface PopoverContentEmits extends DismissableContentEmits {
    leaveFinished: [];
}
type __VLS_Slots = {
    default?: () => unknown;
};
declare const __VLS_base: import("vue").DefineComponent<PopoverContentProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: PointerDownOutsideEvent) => any;
    focusOutside: (event: import("../_shared/interaction.js").FocusOutsideEvent) => any;
    interactOutside: (event: PointerDownOutsideEvent | import("../_shared/interaction.js").FocusOutsideEvent) => any;
    openAutoFocus: (event: Event) => any;
    closeAutoFocus: (event: Event) => any;
    leaveFinished: () => any;
}, string, import("vue").PublicProps, Readonly<PopoverContentProps> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: import("../_shared/interaction.js").FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: PointerDownOutsideEvent | import("../_shared/interaction.js").FocusOutsideEvent) => any) | undefined;
    onOpenAutoFocus?: ((event: Event) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
    onLeaveFinished?: (() => any) | undefined;
}>, {
    side: import("../_shared/overlay/index.js").FloatingSide;
    sideOffset: number;
    align: import("../_shared/overlay/index.js").FloatingAlign;
    alignOffset: number;
    portal: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
