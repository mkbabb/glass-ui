import { type HTMLAttributes } from "vue";
import type { Motion, Surface } from "../_shared/axes.js";
/**
 * The DISMISSAL GRAMMAR — one axis, three rungs, and every "confirm dialog" and "gate"
 * the library used to duplicate falls out of it:
 *
 *   free (default)  ✕ · Esc · outside   — a dialog
 *   deliberate      Esc · outside       — a confirm
 *   locked          rebuffs Esc AND outside — a gate
 *
 * The old boolean close knob folds into it, and no `Confirm*`/`Gate*` symbol is minted:
 * destructive tone stays `<Button tone="destructive">` — named presets live in consumers.
 */
export type DialogDismiss = "free" | "deliberate" | "locked";
export interface DialogContentProps {
    forceMount?: boolean;
    disableOutsidePointerEvents?: boolean;
    class?: HTMLAttributes["class"];
    surface?: Surface;
    motion?: Motion;
    scroll?: boolean;
    dismiss?: DialogDismiss;
}
declare var __VLS_31: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_31) => any;
};
declare const __VLS_base: import("vue").DefineComponent<DialogContentProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: import("../_shared/interaction.js").PointerDownOutsideEvent) => any;
    focusOutside: (event: import("../_shared/interaction.js").FocusOutsideEvent) => any;
    interactOutside: (event: import("../_shared/interaction.js").PointerDownOutsideEvent | import("../_shared/interaction.js").FocusOutsideEvent) => any;
    openAutoFocus: (event: Event) => any;
    closeAutoFocus: (event: Event) => any;
    leaveFinished: () => any;
}, string, import("vue").PublicProps, Readonly<DialogContentProps> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: import("../_shared/interaction.js").PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: import("../_shared/interaction.js").FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: import("../_shared/interaction.js").PointerDownOutsideEvent | import("../_shared/interaction.js").FocusOutsideEvent) => any) | undefined;
    onOpenAutoFocus?: ((event: Event) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
    onLeaveFinished?: (() => any) | undefined;
}>, {
    scroll: boolean;
    surface: Surface;
    dismiss: DialogDismiss;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
