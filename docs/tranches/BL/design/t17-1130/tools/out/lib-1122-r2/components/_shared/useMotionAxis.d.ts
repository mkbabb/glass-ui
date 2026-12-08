import { type MaybeRefOrGetter } from "vue";
import type { Motion } from "./axes.js";
/**
 * The resolved-motion state a carrier reads. `armed` gates the JS gesture
 * enrichment (drag/press/spring-mount/liquid-drag); `dataMotion`/`hostStyle` are the
 * `:data-motion`/`:style` binds the carrier spreads onto its root (both undefined at
 * the `full` default — the zero-delta no-op floor).
 */
export interface MotionAxis {
    /** The PRM-clamped resolved rung (`full`/`reduced`/`off`). */
    readonly resolved: Motion;
    /** True iff resolved `full` — the JS gesture enrichment is armed. */
    readonly armed: boolean;
    /** `undefined` at `full` (no attr); the rung string otherwise. */
    readonly dataMotion: "reduced" | "off" | undefined;
    /** `undefined` unless `off` (then `{ "--motion-weight": "0" }`). */
    readonly hostStyle: Record<string, string> | undefined;
}
/**
 * The reactive motion resolver — the ONE seam every carrier threads. Pass the
 * component's `motion` prop (a ref/getter/value); read `.armed` to gate JS
 * enrichments, bind `.dataMotion` to `:data-motion`, spread `.hostStyle` into the
 * root `:style`. All four derive from the ONE `resolveMotion` clamp so PRM
 * precedence + the zero-delta default are single-sourced.
 *
 *   const motion = useMotionAxis(() => props.motion)
 *   // <Root :data-motion="motion.dataMotion.value" :style="motion.hostStyle.value">
 *   // if (motion.armed.value) { …arm the drag/press/spring enrichment… }
 */
export declare function useMotionAxis(motion?: MaybeRefOrGetter<Motion | undefined>): {
    resolved: import("vue").ComputedRef<"off" | "full" | "reduced">;
    armed: import("vue").ComputedRef<boolean>;
    dataMotion: import("vue").ComputedRef<"off" | "reduced" | undefined>;
    hostStyle: import("vue").ComputedRef<Record<string, string> | undefined>;
    prefersReducedMotion: Readonly<import("vue").Ref<boolean, boolean>>;
};
