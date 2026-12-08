import type { TimelineProps, TimelineSegment } from "./types.js";
declare var __VLS_7: {
    segment: TimelineSegment | null;
    source: "idle" | "current" | "hovered";
    current: string | null;
    hovered: string | null;
    value: number;
    progress: string;
};
type __VLS_Slots = {} & {
    detail?: (props: typeof __VLS_7) => any;
};
declare const __VLS_base: import("vue").DefineComponent<TimelineProps, {
    value: import("vue").ComputedRef<number>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (payload: {
        key: string;
        segment: TimelineSegment;
    }) => any;
    hover: (payload: {
        key: string;
        segment: TimelineSegment;
    } | null) => any;
}, string, import("vue").PublicProps, Readonly<TimelineProps> & Readonly<{
    onSelect?: ((payload: {
        key: string;
        segment: TimelineSegment;
    }) => any) | undefined;
    onHover?: ((payload: {
        key: string;
        segment: TimelineSegment;
    } | null) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
