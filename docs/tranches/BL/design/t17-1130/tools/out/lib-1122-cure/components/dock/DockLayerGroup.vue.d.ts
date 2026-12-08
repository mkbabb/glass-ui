import type { Motion } from "../_shared/axes.js";
/**
 * <DockLayerGroup> — a stack of <DockLayer> faces with an optional Figma-style
 * switcher built from each face's metadata.
 *
 * the FLIP/registration engine is RETIRED. The face-swap is now
 * ONE crossfade slot: this component COMPOSES `<DockCrossfade:active>` (the thin
 * controlled core — two-child opacity overlap, peak reserve, focus-transfer) and reads
 * the registered face descriptors off it for the switcher.
 *
 * the switcher is driven by the library's ONE headless selection
 * engine `useSelectionGroup` (the dock IS SegmentedTabs/ToggleGroup wearing chrome). The
 * reka `ui/tabs` substrate + its `--reka-tabs-indicator-*` position path are DEFINITION-
 * ABSENT (retired); the switcher is a plain `role="tablist"` of `role="tab"` buttons whose
 * roving focus (Arrow/Home/End), role-per-mode ARIA, and the ONE traveling-indicator
 * writer (`useSelectionIndicator`, Safari-identical by construction) come from the engine.
 * Selecting a tab writes the SAME `activeLayer` the crossfade slot reads — one registry,
 * no second source of truth.
 *
 * Usage:
 *   <DockLayerGroup v-model:active="layer">
 *     <DockLayer id="assets" label="Assets":icon="AssetsIcon">...</DockLayer>
 *     <DockLayer id="layers" label="Layers":icon="LayersIcon">...</DockLayer>
 *   </DockLayerGroup>
 */
type __VLS_Props = {
    /** Layout axis; matches `GlassDock.orientation`. Drives the switcher + face axis. */
    orientation?: "horizontal" | "vertical";
    /** Render the embedded switcher. Hidden when there is 0 or 1 face. */
    showSwitcher?: boolean;
    /** Switcher placement relative to the face stack. */
    switcherPosition?: "start" | "end";
    /**
     * the ONE motion-weight axis. `full` (default) arms
     * pull-to-switch: the switcher indicator is draggable — pull along the switcher
     * axis to the next face chip, the fling-to-nearest on release writes `active`
     * (`useDragMorph`, consumer #2). `reduced`/`off` opt DOWN to click/keyboard-only
     * (the roving tabindex + Arrow keys stay). PRM forces `full → reduced`.
     */
    motion?: Motion;
};
type __VLS_ModelProps = {
    "active": string;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare var __VLS_14: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_14) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:active": (value: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:active"?: ((value: string) => any) | undefined;
}>, {
    showSwitcher: boolean;
    switcherPosition: "start" | "end";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
