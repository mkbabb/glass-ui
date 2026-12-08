import { type ButtonHTMLAttributes, type HTMLAttributes } from "vue";
import type { Size, Tone } from "../_shared/axes.js";
import type { PrimitiveProps } from "../_shared/primitive.js";
export type ButtonEmphasis = "primary" | "secondary" | "quiet" | "text";
export type ButtonSize = Extract<Size, "xs" | "sm" | "md" | "lg">;
/**
 * The command's intent axis, a RESTRICTION of the one `Tone` union (the sub-range
 * law). A command is neutral or it is destructive; `success`/`warning`/`info` are
 * message tones and live on Alert/Toast, where a surface reports rather than acts.
 */
export type ButtonTone = Extract<Tone, "neutral" | "destructive">;
export interface ButtonProps extends PrimitiveProps {
    /** Visual priority. It does not change the command's semantics. */
    emphasis?: ButtonEmphasis;
    /** Semantic intent, orthogonal to emphasis. Tone tints; it never replaces. */
    tone?: ButtonTone;
    size?: ButtonSize;
    /** Square geometry for an accessibly named icon command. */
    iconOnly?: boolean;
    /** Marks an in-flight command and suppresses activation until it settles. */
    loading?: boolean;
    type?: ButtonHTMLAttributes["type"];
    disabled?: ButtonHTMLAttributes["disabled"];
    class?: HTMLAttributes["class"];
}
declare var __VLS_29: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_29) => any;
};
declare const __VLS_base: import("vue").DefineComponent<ButtonProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<ButtonProps> & Readonly<{}>, {
    size: ButtonSize;
    as: import("../_shared/primitive.js").AsTag | import("vue").Component;
    tone: ButtonTone;
    emphasis: ButtonEmphasis;
    iconOnly: boolean;
    loading: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
