import { type UseSpringOptions, type SpringRef } from "./useSpring.js";
export interface UseSpringPressOptions extends UseSpringOptions {
    /**
     * Spring `response` — defaults to the `press` row's own, the tap-press window:
     * faster than the generic `useSpring` bare default so the feedback lands with a
     * hair of inertial carry.
     */
    response?: number;
    /**
     * Spring `dampingFraction` — defaults to the `press` row's own ζ, which lands the
     * press dead rather than ringing.
     */
    dampingFraction?: number;
}
export interface SpringPressRef extends SpringRef {
    /** Call on `pointerdown`. Drives target to 1. */
    press: () => void;
    /** Call on `pointerup` / `pointercancel` / `pointerleave`. Drives target to 0. */
    release: () => void;
    /** Convenience: handlers ready to spread onto an element. */
    handlers: {
        onPointerdown: () => void;
        onPointerup: () => void;
        onPointercancel: () => void;
        onPointerleave: () => void;
    };
}
/**
 * Spring-physics press feedback. Returns a `value` ref animating between
 * 0 (released) and 1 (pressed) with iOS-style overshoot, plus handlers
 * to wire into an element's pointer events.
 *
 * @example
 * ```vue
 * <script setup>
 * const { value, handlers } = useSpringPress()
 * </script>
 * <template>
 *   <button
 *     v-bind="handlers"
 *     :style="{ transform: `scale(${1 - value * 0.05})` }"
 *   />
 * </template>
 * ```
 */
export declare function useSpringPress(options?: UseSpringPressOptions): SpringPressRef;
