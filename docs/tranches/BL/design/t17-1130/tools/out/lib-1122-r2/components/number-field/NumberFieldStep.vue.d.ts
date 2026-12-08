import { type HTMLAttributes } from "vue";
/**
 * ONE public stepper, parameterised by direction.
 *
 * `NumberFieldIncrement` and `NumberFieldDecrement` were byte-twins modulo four
 * tokens (the Reka primitive, the glyph, the slot name, the modifier class), and
 * keeping both public names over one implementation costs either two wrapper SFCs
 * — at which point the fold saves nothing — or an `h()` factory, which is
 * indirection bought with nothing. Six-repo census: zero external consumers.
 *
 * The public name therefore diverges from Reka's pair; the SFC still wraps the
 * Reka primitives internally, switched on `direction`.
 */
export interface NumberFieldStepProps {
    class?: HTMLAttributes["class"];
    direction: "decrement" | "increment";
    disabled?: boolean;
}
declare var __VLS_14: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_14) => any;
};
declare const __VLS_base: import("vue").DefineComponent<NumberFieldStepProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<NumberFieldStepProps> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
