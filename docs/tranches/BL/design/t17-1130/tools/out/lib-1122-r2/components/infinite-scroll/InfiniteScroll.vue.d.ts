type __VLS_Props = {
    /** Whether more data is available */
    hasMore: boolean;
    /** Whether data is currently loading */
    isLoading: boolean;
    /** Distance from bottom to trigger (px) */
    threshold?: number;
};
declare var __VLS_1: {}, __VLS_9: {}, __VLS_22: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
} & {
    loading?: (props: typeof __VLS_9) => any;
} & {
    end?: (props: typeof __VLS_22) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {
    sentinelRef: import("vue").Ref<HTMLElement | null, HTMLElement | null>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "load-more": () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onLoad-more"?: (() => any) | undefined;
}>, {
    threshold: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
