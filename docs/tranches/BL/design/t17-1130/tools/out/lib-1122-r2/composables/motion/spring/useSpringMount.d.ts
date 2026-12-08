import { type MaybeRefOrGetter, type Ref } from "vue";
import { type SpringRef } from "./useSpring.js";
import { type SpringPresetName } from "./springPresets.js";
/** The registers a mount ENTER may ride — DERIVED from the one table, never re-typed.
 *  A centred plate presents, a fired sheet deploys, a full-screen surface blooms;
 *  travel and touch are not mount enters. */
export type SpringPreset = Extract<SpringPresetName, "present" | "panel" | "bloom">;
export interface UseSpringMountOptions {
    /**
     * Reactive open-state mirror from the host's DialogContext. Accepts
     * both `Ref<boolean>` and `Readonly<Ref<boolean>>` — reka-ui's
     * DialogContext exposes the readonly variant; our internal use of
     * `.value` is read-only here, so the Readonly satisfies the contract.
     */
    open: Readonly<Ref<boolean>>;
    /** The row the entrance rides, or a getter read at each open (default `panel`). */
    preset?: MaybeRefOrGetter<SpringPreset>;
    /**
     * While true, an open waits at the dismissed end and its entrance starts from there
     * once this turns false: a surface that has no box to grow into yet. A hold that comes
     * back while open (the box has gone) sends the surface back to the dismissed end.
     * Meanwhile `lead` comes in on its own. Default false.
     */
    hold?: MaybeRefOrGetter<boolean>;
    /** Honor `prefers-reduced-motion`. Default true. */
    respectReducedMotion?: boolean;
    /**
     * Dismiss-position threshold as a fraction of full travel. When pointer
     * release crosses this, the target snaps to 1 and on-settle fires
     * `onDismiss`. Default 0.3 (iOS sheet convention).
     */
    dismissThreshold?: number;
    /** Called once the dismiss-spring has settled. Wire to `onOpenChange(false)`. */
    onDismiss?: () => void;
}
export interface SpringMountRef {
    /** Position 0 (mounted) → 1 (dismissed). Bind to `transform: translateY` or scale. */
    position: SpringRef["value"];
    /**
     * The position of what comes in with the surface and needs no box (its scrim): the
     * surface's own, except from a held open until the surface passes it, when it comes in
     * by itself on the row's exit clock. It leaves on the surface's exit clock, so the two
     * land together.
     */
    lead: SpringRef["value"];
    /**
     * Mount-hold: true while the surface must stay rendered — logically open, OR
     * exiting (the spring still riding toward the dismissed endpoint). Bind to
     * `forceMount` so the spring, not a keyframe, owns unmount timing. Clears once
     * the dismiss-spring settles while `open` is false.
     */
    present: Readonly<Ref<boolean>>;
    /** True while pointer is actively dragging. */
    isDragging: Readonly<Ref<boolean>>;
    /**
     * Pointer handlers for the Sheet drag-dismiss gesture. Spread onto the
     * sheet content (`v-bind="dragHandlers"`). Pass a getter for the sheet
     * height so the threshold is computed against real pixels.
     */
    dragHandlers: {
        onPointerdown: (e: PointerEvent) => void;
        onPointermove: (e: PointerEvent) => void;
        onPointerup: (e: PointerEvent) => void;
        onPointercancel: (e: PointerEvent) => void;
    };
}
export declare function useSpringMount(options: UseSpringMountOptions): SpringMountRef;
