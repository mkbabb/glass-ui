import type { Surface } from "../_shared/axes.js";
import { type OriginSource } from "../_shared/overlay/origin.js";
type __VLS_Props = {
    buttonPosition?: "left" | "right";
    expandLabel?: string;
    collapseLabel?: string;
    surface?: Surface;
    /** Where the panel grows from and returns to: an element (read at the open and
     *  again at the close) or a rect in viewport coordinates, by the rule and frame a
     *  Dialog's origin uses, its opacity `1 − p` on the frame's `p`. Default `null`: the
     *  panel grows in place. */
    origin?: OriginSource;
    /** Called once the content has moved into the layer, before the panel comes in.
     *  When it returns a promise, the panel holds unseen where it starts (on its origin,
     *  when it has one) until that settles and one frame has been shown, so content that
     *  redraws at its new size (a canvas, a map) enters drawn. The scrim comes in
     *  meanwhile. */
    moved?: () => unknown;
};
declare function expand(): void;
declare function collapse(): void;
type __VLS_ModelProps = {
    "open"?: boolean;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare var __VLS_17: {
    expand: typeof expand;
    label: string;
}, __VLS_24: {
    collapse: typeof collapse;
    label: string;
    fullscreen: boolean;
}, __VLS_31: {
    fullscreen: boolean;
};
type __VLS_Slots = {} & {
    'expand-trigger'?: (props: typeof __VLS_17) => any;
} & {
    'fullscreen-chrome'?: (props: typeof __VLS_24) => any;
} & {
    default?: (props: typeof __VLS_31) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
    settle: (state: "open" | "closed") => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    onSettle?: ((state: "open" | "closed") => any) | undefined;
}>, {
    origin: OriginSource;
    surface: Surface;
    moved: () => unknown;
    buttonPosition: "left" | "right";
    expandLabel: string;
    collapseLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
