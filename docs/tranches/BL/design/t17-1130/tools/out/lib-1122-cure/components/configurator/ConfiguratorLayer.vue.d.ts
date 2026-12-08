import { type HTMLAttributes } from "vue";
/**
 * <ConfiguratorLayer> — labeled section inside a <Configurator>'s controls
 * column. Provides a header trigger + chevron affordance + collapsible body.
 * Authors stack multiple layers to express the per-axis split (per R2 §C:
 * aurora has Medium / Palette / Flow / Texture / Comp / Nuclei; blob has
 * Mood / Body / Surface / Color / Motion / Pointer / Render).
 *
 * The layer is uncontrolled by default (`defaultOpen` opens at mount);
 * pass `:open` + `@update:open` for controlled mode (e.g., when a
 * SegmentedTabs / DockLayerGroup at the parent governs which layer is
 * active).
 *
 * Recursion-free reveal
 *
 * The reveal is the canonical CSS-only animated-reveal pattern
 * (`grid-template-rows: minmax(0, 0fr) ↔ minmax(0, 1fr)`, transitioned by the
 * scoped rule below)
 * which requires no JS watchers and produces no reactive graph. A
 * JS-watcher collapsible (a reka-ui `<Collapsible>` + `<CollapsibleContent>`
 * height transition) is deliberately NOT used: under Lighthouse's strict cold-
 * load discipline (CPU throttle + network throttle + headless Chrome
 * stable layout gating) reka-ui's `<Presence>` + `<CollapsibleContent>`
 * height-measurement watchers — `getComputedStyle(node).animationName` +
 * `getBoundingClientRect()` reads inside a `watch([isOpen,
 * presentRef.value?.present])` callback — form a non-convergent loop that
 * trips Vue's 100-iteration recursion cap on `<Configurator>`. The
 * a11y surface (`role="button"` + `aria-expanded` + `aria-controls`) is the
 * standard collapsible shape.
 */
type __VLS_Props = {
    /** Header label (large, semantic). */
    label: string;
    /** Optional sub-label / token reference (small, monospaced). */
    sub?: string;
    /** Optional id used by external state (e.g., a sibling tab row). */
    id?: string;
    /** Uncontrolled initial state. */
    defaultOpen?: boolean;
    /**
     * Opt-in inter-row hairline. When set, sibling rows inside the body
     * are separated by a `border-border/30` top rule (the first row stays
     * flush). Default `false` keeps the body gap-only.
     */
    dividers?: boolean;
    /**
     * When the `#actions` header slot shows. `"open"` (default) shows it only
     * while the layer is expanded; `"always"` keeps it in the collapsed header too.
     */
    actionsWhen?: "open" | "always";
    class?: HTMLAttributes["class"];
    /** Body wrapper class override. */
    bodyClass?: HTMLAttributes["class"];
};
type __VLS_ModelProps = {
    "open"?: boolean | undefined;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare var __VLS_6: {
    open: boolean | undefined;
}, __VLS_8: {};
type __VLS_Slots = {} & {
    actions?: (props: typeof __VLS_6) => any;
} & {
    default?: (props: typeof __VLS_8) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean | undefined) => any) | undefined;
}>, {
    defaultOpen: boolean;
    actionsWhen: "open" | "always";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
