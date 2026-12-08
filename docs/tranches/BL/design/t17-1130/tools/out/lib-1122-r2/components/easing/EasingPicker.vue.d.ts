import { type HTMLAttributes } from "vue";
import { type EasingPickerValue } from "./usePicker.js";
/** `card` seats the editor on the resting rung; `bare` renders no plate at all —
 *  the escape a consumer used to buy with `backdrop-filter: none` and `!important`. */
export type EasingSurface = "card" | "bare";
type __VLS_Props = {
    /** The initial authored curve. Any subset; the rest takes the family default. */
    initial?: Partial<EasingPickerValue>;
    /** Show the playback transport and its travelling dot (default true). */
    playback?: boolean;
    /** A11y label for the plot. */
    label?: string;
    /** The material the editor sits on. */
    surface?: EasingSurface;
    class?: HTMLAttributes["class"];
};
type __VLS_ModelProps = {
    modelValue?: EasingPickerValue;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: EasingPickerValue | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: EasingPickerValue | undefined) => any) | undefined;
}>, {
    class: string | false | Record<string, any> | import("vue").ClassValue[] | null;
    label: string;
    initial: Partial<EasingPickerValue>;
    surface: EasingSurface;
    playback: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
