import { type HTMLAttributes } from "vue";
import type { Motion, Surface } from "../_shared/axes.js";
import { type SidePlacement } from "./motion.js";
export interface SheetContentProps {
    forceMount?: boolean;
    disableOutsidePointerEvents?: boolean;
    class?: HTMLAttributes["class"];
    surface?: Surface;
    /** The anchored edge. A sheet always slides; a centred surface is `DialogContent`. */
    side?: SidePlacement;
    /**
     * The detent ladder — ascending fractions of the anchored axis the sheet may rest
     * at. Supplying it makes the sheet DETENTED: it takes its size from the live rung
     * instead of sliding whole, it grows a grip that carries the ladder, and it can be
     * dragged and flung between rungs or off the edge entirely.
     *
     * A detent is a size, so `left`/`right` ladders are as legal as `bottom`/`top` ones
     * — the geometry is axis-agnostic and there is no side to fence off.
     */
    detents?: number[];
    /** The active rung (`v-model:detent`). Defaults to the ladder's fullest. */
    detent?: number | null;
    motion?: Motion;
    scroll?: boolean;
}
declare var __VLS_31: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_31) => any;
};
declare const __VLS_base: import("vue").DefineComponent<SheetContentProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: import("../_shared/interaction.js").PointerDownOutsideEvent) => any;
    focusOutside: (event: import("../_shared/interaction.js").FocusOutsideEvent) => any;
    interactOutside: (event: import("../_shared/interaction.js").PointerDownOutsideEvent | import("../_shared/interaction.js").FocusOutsideEvent) => any;
    openAutoFocus: (event: Event) => any;
    closeAutoFocus: (event: Event) => any;
    leaveFinished: () => any;
    "update:detent": (value: number | null) => any;
}, string, import("vue").PublicProps, Readonly<SheetContentProps> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: import("../_shared/interaction.js").PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: import("../_shared/interaction.js").FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: import("../_shared/interaction.js").PointerDownOutsideEvent | import("../_shared/interaction.js").FocusOutsideEvent) => any) | undefined;
    onOpenAutoFocus?: ((event: Event) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
    onLeaveFinished?: (() => any) | undefined;
    "onUpdate:detent"?: ((value: number | null) => any) | undefined;
}>, {
    scroll: boolean;
    surface: Surface;
    side: SidePlacement;
    detent: number | null;
    detents: number[];
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
