import { type ComponentPublicInstance, type Ref } from "vue";
import { type ElementMorphPreset } from "../morph/useElementMorph.js";
/** The reveal spring register — `bloom` (the room-sized growth, the default: a surface
 *  expanding to fill a sheet or a screen IS this row's one job) or `panel` (the emphatic
 *  fired deploy, the one row that rebounds). */
export type LiquidRevealPreset = Extract<ElementMorphPreset, "bloom" | "panel">;
export interface UseLiquidRevealOptions {
    /**
     * The trigger element the surface blooms FROM — the source rect (the button, the
     * collapsed dock pill). A templateRef to the trigger ELEMENT or to a COMPONENT (e.g.
     * `<Button>`), whose root element is resolved via `.$el` (the binding-verification
     * cure). When null at reveal time, the explicit-endpoint episode completes
     * immediately; no invented geometry substitutes for a missing trigger.
     */
    trigger?: Ref<HTMLElement | ComponentPublicInstance | null>;
    /** The spring register (default `bloom`). */
    preset?: LiquidRevealPreset;
    /** The starting filter-blur radius in px (the decongest start). Default 4. */
    blur?: number;
    /** Honor `prefers-reduced-motion: reduce` (snap to settled, fade only). Default true. */
    respectReducedMotion?: boolean;
}
export interface UseLiquidRevealReturn {
    /** Bloom the surface open from the trigger's rect (drives the FLIP inversion). A no-op
     *  if the surface element is not yet mounted. */
    reveal: () => void;
    /** Clear the bloom transform/blur — the CSS recipe's `--ease-out` exit owns the close. */
    conceal: () => void;
}
/**
 * The iOS-27 source-rect bloom. A ≤20-line adapter over `useElementMorph` — declares the
 * reveal as an explicit trigger→surface episode, with opacity + blur
 * coupled. See `useElementMorph` for managed playback, PRM, and compositor writes.
 *
 * @example
 * ```ts
 * const { reveal, conceal } = useLiquidReveal(surfaceRef, { trigger: triggerRef, preset: "panel" })
 * watch(open, (o) => (o ? reveal() : conceal()))
 * ```
 */
export declare function useLiquidReveal(surface: Ref<HTMLElement | ComponentPublicInstance | null>, options?: UseLiquidRevealOptions): UseLiquidRevealReturn;
