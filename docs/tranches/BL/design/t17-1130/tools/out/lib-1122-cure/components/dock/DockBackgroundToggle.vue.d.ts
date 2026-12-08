/**
 * <DockBackgroundToggle> — the WCAG 2.2.2 (Pause, Stop, Hide), Level A pause/play
 * control for a continuously-running AV background (Aurora / Blob).
 *
 * WCAG 2.2.2 is OBLIGATORY for any auto-starting, >5s, non-essential motion and
 * the control must be available to ALL users — it is NOT gated behind
 * `prefers-reduced-motion` (which the substrate handles separately via the G1
 * freeze). This is the USER-driven stop control any user can reach.
 *
 * Binding contract (KISS — it binds an EXISTING renderer seam, adds no parallel
 * pause path): the consumer holds the paused state and wires it to the renderer's
 * `pause()`/`resume()`. The toggle is a thin `v-model:paused` control over a
 * `<DockControl>` host (the dock is the natural home for a background control):
 *
 * ```vue
 * <script setup>
 * const blob = ref<InstanceType<typeof Blob>>();
 * const paused = ref(false);
 * watch(paused, (p) => (p ? blob.value?.pause() : blob.value?.resume()));
 * <\/script>
 * <DockBackgroundToggle v-model:paused="paused" />
 * ```
 *
 * The control reflects state via `aria-pressed` (pressed ⇒ paused) and swaps the
 * Pause↔Play glyph + the accessible label, so a screen reader announces both the
 * action and the current state.
 */
type __VLS_Props = {
    /** Whether the background is currently paused (the controlled state). */
    paused?: boolean;
    /** Accessible label when RUNNING (the action: pause). */
    pauseLabel?: string;
    /** Accessible label when PAUSED (the action: play/resume). */
    playLabel?: string;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:paused": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:paused"?: ((value: boolean) => any) | undefined;
}>, {
    paused: boolean;
    pauseLabel: string;
    playLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
