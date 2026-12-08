import { type HTMLAttributes } from "vue";
import type { Surface, Tone } from "../_shared/axes.js";
export type ToastSwipeEvent = CustomEvent<{
    originalEvent: PointerEvent;
    delta: {
        x: number;
        y: number;
    };
}> & {
    currentTarget: EventTarget & HTMLElement;
};
export interface ToastProps {
    type?: "foreground" | "background";
    open?: boolean;
    defaultOpen?: boolean;
    duration?: number;
    forceMount?: boolean;
    class?: HTMLAttributes["class"];
    tone?: Tone;
    surface?: Surface;
}
export interface ToastEmits {
    escapeKeyDown: [event: KeyboardEvent];
    "update:open": [value: boolean];
    pause: [];
    resume: [];
    swipeStart: [event: ToastSwipeEvent];
    swipeMove: [event: ToastSwipeEvent];
    swipeCancel: [event: ToastSwipeEvent];
    swipeEnd: [event: ToastSwipeEvent];
    leaveFinished: [];
}
declare var __VLS_10: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_10) => any;
};
declare const __VLS_base: import("vue").DefineComponent<ToastProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    pause: () => any;
    "update:open": (value: boolean) => any;
    escapeKeyDown: (event: KeyboardEvent) => any;
    leaveFinished: () => any;
    resume: () => any;
    swipeStart: (event: ToastSwipeEvent) => any;
    swipeMove: (event: ToastSwipeEvent) => any;
    swipeCancel: (event: ToastSwipeEvent) => any;
    swipeEnd: (event: ToastSwipeEvent) => any;
}, string, import("vue").PublicProps, Readonly<ToastProps> & Readonly<{
    onPause?: (() => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onLeaveFinished?: (() => any) | undefined;
    onResume?: (() => any) | undefined;
    onSwipeStart?: ((event: ToastSwipeEvent) => any) | undefined;
    onSwipeMove?: ((event: ToastSwipeEvent) => any) | undefined;
    onSwipeCancel?: ((event: ToastSwipeEvent) => any) | undefined;
    onSwipeEnd?: ((event: ToastSwipeEvent) => any) | undefined;
}>, {
    open: boolean;
    defaultOpen: boolean;
    tone: Tone;
    surface: Surface;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
