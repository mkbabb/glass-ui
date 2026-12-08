import { type HTMLAttributes } from "vue";
type __VLS_Props = {
    /**
     * Requires `.card-scroll-host` on the scrollable ancestor — an element INSIDE
     * the plate, NEVER the plate itself. The host wears `overflow-y` and the
     * trailing feather MASK, and a mask clips the element's whole rendering: put
     * it on the `<Card>` and the plate's own bottom edge dissolves and the cast it
     * casts is clipped away with it. The host is the viewport the header sticks
     * to; the plate stays crisp around it.
     */
    shrink?: boolean;
    class?: HTMLAttributes["class"];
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
