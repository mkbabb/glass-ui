import type { Component } from "vue";
/**
 * DockLayer is a named content pane (a face) inside DockCrossfade or DockLayerGroup.
 *
 * the FLIP/registration engine is RETIRED. A face now does one
 * thing: it registers its id + label + icon + host element with the crossfade slot on
 * mount, renders its content in a `.dock-face` host, and reads its active/leaving state
 * off the context. The crossfade slot (`<DockCrossfade>`) owns the two-child opacity
 * overlap, the peak reserve, and the focus-transfer-on-dissolve — this component holds
 * no spring, no measure, no orphan-focus watch (all folded to the ONE crossfade slot).
 */
type __VLS_Props = {
    /** Stable identifier — referenced by the crossfade's `active` id. */
    id: string;
    /** Human-readable label; used for tooltip + the switcher glyph. */
    label?: string;
    /** Optional icon: a Vue component, or a raw string (rendered as text). */
    icon?: Component | string;
};
declare var __VLS_1: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
