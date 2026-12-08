import { type DockFaceDescriptor } from "./composables/dockCrossfadeContext.js";
/**
 * <DockCrossfade:active> is the thin controlled face-swap core.
 *
 * The content layer hosts ONE active face; a switch is a two-child OPACITY OVERLAP on
 * the per-face `--dock-t` scalar — driven by the ONE dock spring (`useDockSpring`,
 * velocity-continuous + interruptible), not a UA-eased View Transition. The reserved
 * box is sized to the peak face as a
 * MEASURE-ONCE `min-block-size` (a running max — NOT a per-swap FLIP). A dissolving
 * focus-holding face transfers focus to its successor, else the body
 * (un-inert-before-focus is load-bearing).
 *
 * Faces register through the crossfade context (`<DockLayer>` children). Where a switcher
 * exists, `useSelectionGroup` (the switcher run) drives `:active` — the composing
 * `<DockLayerGroup>` case. The controlled-no-switcher 5-pane case (a consumer) consumes this
 * DIRECTLY: a no-selection face-swap does NOT route through a selection engine (the
 * roving machine + indicator + selection model are all inert in that mode; don't
 * abstract them over a case that never selects).
 */
type __VLS_Props = {
    /** The active face id — the caller-owned model (the ONE registry, no shadow state). */
    active: string;
    /**
     * The reserve axis. `block` (default) reserves the peak face HEIGHT; `inline`
     * reserves the peak WIDTH (a horizontal control run). The opacity crossfade is
     * axis-agnostic — only the peak reserve axis differs.
     */
    reserve?: "block" | "inline";
};
declare var __VLS_1: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {
    faces: import("vue").ComputedRef<DockFaceDescriptor[]>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    reserve: "block" | "inline";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
