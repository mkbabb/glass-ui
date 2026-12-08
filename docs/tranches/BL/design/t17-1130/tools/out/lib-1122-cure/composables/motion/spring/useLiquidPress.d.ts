import { type CSSProperties, type ComputedRef, type MaybeRefOrGetter, type Ref } from "vue";
import { type UseSpringPressOptions } from "./useSpringPress.js";
export interface UseLiquidPressOptions extends UseSpringPressOptions {
    /**
     * The uniform press SHRINK depth — the contraction the press scale reaches at
     * `t=1` (the iOS uniform shrink the reciprocal squish deforms AROUND). The X axis
     * reads `shrink·stretch`, the Y axis `shrink/stretch` (the volume preserved on the
     * travel axis). Default 0.03 (the button `--scale-press-sm` 0.97 magnitude — the
     * JS path AGREES with the CSS `.tap-squish active:scale` floor). A calmer surface
     * (the dock control's no-overshoot tap register) passes a smaller depth.
     */
    shrinkDepth?: number;
    /**
     * The LOW reciprocal-squish cap handed to `useLiquidFlex` (the +N% elongation along
     * the travel axis). Default 1.04 (a button has no size span — the deform is a
     * lively settle, never a taffy-pull). Kept LOW by the liquid register.
     */
    maxStretch?: MaybeRefOrGetter<number>;
    /**
     * The custom-property NAME the live press value (0..1) is written under, for the
     * surface CSS to read for the coupled brightness/specular leg. Default
     * `"--press-t"`. Button passes `"--glass-btn-press-t"`, which only a surface
     * armed with `.glass-specular-track` reads (glass/material.css); the dock
     * control passes `"--dock-press-t"`.
     */
    pressVar?: string;
    /**
     * The press-tower collapse toggle. `true` (default) is the coupled
     * squishy register: `useLiquidFlex`'s volume-preserving X/Y reciprocal deform rides the
     * spring value (the Card `:pressable` register). `false` is the BARE mode — the press
     * drive (`pressVar`) + a UNIFORM shrink `scale`, no reciprocal deform, no `--flex-vel`
     * (the calmer no-overshoot register a dock control rides). ONE wrapper, two registers —
     * so `useSpringPress`-alone is no longer a second public press face for one behaviour.
     */
    squish?: boolean;
    /**
     * Below this travel threshold the inline `scale` is OMITTED from `pressStyle` so the
     * surface's at-rest CVA/utility transforms (a hover `scale`) win unimpeded; the JS
     * reciprocal scale wins ONLY while the press is engaged (the single-source press,
     * then yields back to the cascade as it settles). Default 0.001.
     */
    engageThreshold?: number;
    /**
     * The pressed element (the host the consumer binds
     * `pressStyle` on), so the press cap is derived SITE-LOCALLY off the live
     * `--motion-weight` read at THAT element (the spike-corrected mechanism): the
     * shipped `maxStretch` cap at rest weight 0.618 (byte-identical feel), 1.0 at
     * weight 0 (the observer/PRM fence). When omitted, the cap is the static
     * `maxStretch` (the no-element fallback — still correct at rest weight, the
     * universal coupling is just not weight-scaled for that surface). The press is
     * the GENTLE register — a button has no size span, so the weight-coupled cap is a
     * lively settle, never a taffy-pull. A press that begins at rest also reads the
     * scale the element is drawn at (a site's own `scale`, a hover's) and shrinks from
     * it, rather than writing over it.
     */
    el?: Ref<HTMLElement | null>;
    /** Disable every activation path. A held press is released when this becomes true. */
    disabled?: MaybeRefOrGetter<boolean | undefined>;
}
export interface UseLiquidPressReturn {
    /** The live spring press value (0 released → 1 pressed, with the spring overshoot). */
    value: Readonly<Ref<number>>;
    /** Drive the press to 1 (call on `pointerdown`). Interruptible — re-targets the live spring. */
    press: () => void;
    /** Release the press to 0 (call on `pointerup`/`cancel`/`leave`). */
    release: () => void;
    /** True after hydration, when JS exclusively owns the scale channel. */
    armed: Readonly<Ref<boolean>>;
    /** Pointer and keyboard handlers for the complete press lifecycle. */
    handlers: {
        onPointerdown: (event?: PointerEvent) => void;
        onPointerup: () => void;
        onPointercancel: () => void;
        onPointerleave: (event?: PointerEvent) => void;
        onPointerenter: (event: PointerEvent) => void;
        onKeydown: (event: KeyboardEvent) => void;
        onKeyup: (event: KeyboardEvent) => void;
        onBlur: () => void;
    };
    /**
     * The coupled press style — the ONE `:style` object a consumer binds. Carries the
     * reciprocal X/Y `scale` (engaged only past `engageThreshold`, and never under
     * reduced motion while the press respects it) AND the `pressVar`
     * 0..1 drive scalar the surface CSS reads for the brightness/specular leg.
     * Compositor-only (`scale` + a custom property — never a layout property).
     */
    pressStyle: ComputedRef<CSSProperties>;
}
/**
 * The ONE interruptible, coupled spring-press. Composes `useSpringPress` (the spring
 * driver, PRM-aware) + `useLiquidFlex` (the volume-preserving reciprocal squish) and
 * exposes a single `pressStyle` object + the pointer `handlers`.
 *
 * @example
 * ```vue
 * <script setup>
 * const press = useLiquidPress()
 * </script>
 * <template>
 *   <button v-bind="press.handlers" :style="press.pressStyle" />
 * </template>
 * ```
 */
export declare function useLiquidPress(options?: UseLiquidPressOptions): UseLiquidPressReturn;
