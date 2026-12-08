import type { CarouselProps, WithClassAsProps } from "./types.js";
type __VLS_Props = CarouselProps & WithClassAsProps;
type __VLS_ModelProps = {
    /** v-model:active — the active 0-based member. */
    "active"?: number;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare var __VLS_1: {
    deck: import("../deck/index.js").DeckCore;
    index: number;
    canNext: boolean;
    canPrev: boolean;
    orientation: import("../deck/index.js").DeckAxis;
};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {
    deck: import("../deck/index.js").DeckCore;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:active": (value: number) => any;
} & {
    change: (to: number, from: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onChange?: ((to: number, from: number) => any) | undefined;
    "onUpdate:active"?: ((value: number) => any) | undefined;
}>, {
    orientation: import("../deck/index.js").DeckAxis;
    pattern: "group" | "tabs";
    projection: import("./types.js").CarouselProjection;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
