import type { Component, ComputedRef, VNode } from "vue";
import type { Surface, Tone } from "../_shared/axes.js";
export interface ToastOptions {
    title?: string;
    description?: string;
    action?: Component | VNode;
    tone?: Tone;
    /**
     * the shared {glass·veil·opaque} surface-decoration
     * axis on a queued toast (default `glass`). Forwarded through `Toaster.vue`'s
     * per-toast `v-bind` exactly like `variant`; orthogonal to the tone arm.
     */
    surface?: Surface;
    /**
     * Auto-dismiss delay in ms, forwarded to reka-ui's `ToastRoot`. Omit to
     * inherit the `ToastProvider` default; `Number.POSITIVE_INFINITY` keeps the
     * toast open until dismissed.
     */
    duration?: number;
}
interface QueuedToast extends ToastOptions {
    id: string;
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
}
export interface ToastHandle {
    readonly id: string;
    dismiss: () => void;
    update: (props: ToastOptions) => void;
}
declare function toast(props: ToastOptions): ToastHandle;
interface UseToastReturn {
    readonly toast: typeof toast;
    readonly dismiss: (toastId?: string) => void;
}
declare function useToast(): UseToastReturn;
/** Renderer-only queue access; intentionally absent from the public barrel. */
declare function useToastQueue(): ComputedRef<readonly QueuedToast[]>;
/**
 * Release a dismissed toast's queue slot. Called by `Toaster.vue` when the
 * `.glass-vaporize` exit animation completes (the `animationend` presence
 * resolution) — the frame the surface stops painting is the frame the slot frees.
 * Renderer-only; intentionally absent from the public barrel.
 */
declare function removeToast(toastId: string): void;
export { toast, useToast, useToastQueue, removeToast };
