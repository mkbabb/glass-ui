import type { HTMLAttributes } from "vue";
export interface PagerDotsProps {
    /** Total dot count (the member count). */
    count: number;
    /** Rail layout axis. Default horizontal. */
    orientation?: "horizontal" | "vertical";
    /**
     * When set, window the rail to `fit` dots around the active dot. Off
     * (undefined) → show every dot.
     */
    windowFit?: number;
    /** Encapsulate the rail in the glass pager pill chassis. Default true. */
    ring?: boolean;
    /**
     * The ARIA register. `"group"` (default) is the presentation rail
     * (`role="group"` / `aria-current`); `"tabs"` is the panel-nav register
     * (`role="tablist"` / `role="tab"` / `aria-selected`) and is only correct when
     * the consumer owns real panels and passes `panelIds` — four tablists over
     * zero tabpanels is harm, not a default.
     */
    pattern?: "tabs" | "group";
    /**
     * The tab↔panel linkage — index-aligned panel element ids. `"tabs"` only.
     * A sparse or absent entry emits no `aria-controls`.
     */
    panelIds?: string[];
    /**
     * Name each member by what its dot opens. With it each dot is called
     * "Materials, 3 of 8" and shows that name in a glass tooltip on hover, on keyboard
     * focus and on a long press, and the rail announces "Slide 3 of 8: Materials";
     * without it a dot is "Go to slide 3" and the rail announces "Slide 3 of 8".
     */
    slideLabel?: (index: number) => string;
    /** Announce the step in an owned polite region. Default true. */
    announce?: boolean;
    /** Accessible name for the rail group. */
    ariaLabel?: string;
    /** Additional classes for the rail root. */
    class?: HTMLAttributes["class"];
}
type __VLS_Props = PagerDotsProps;
type __VLS_ModelProps = {
    /** v-model:active — the active 0-based index. */
    "active"?: number;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:active": (value: number) => any;
} & {
    select: (index: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onSelect?: ((index: number) => any) | undefined;
    "onUpdate:active"?: ((value: number) => any) | undefined;
}>, {
    orientation: "horizontal" | "vertical";
    pattern: "tabs" | "group";
    announce: boolean;
    ariaLabel: string;
    ring: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
