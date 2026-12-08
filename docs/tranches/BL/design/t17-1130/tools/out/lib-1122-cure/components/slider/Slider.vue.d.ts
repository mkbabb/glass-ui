import type { SliderProps, SliderSize, SliderVariant } from "./types.js";
declare const __VLS_export: import("vue").DefineComponent<SliderProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: number[] | undefined) => any;
    grab: () => any;
    valueCommit: (value: number[]) => any;
    release: (value: number[]) => any;
}, string, import("vue").PublicProps, Readonly<SliderProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: number[] | undefined) => any) | undefined;
    onGrab?: (() => any) | undefined;
    onValueCommit?: ((value: number[]) => any) | undefined;
    onRelease?: ((value: number[]) => any) | undefined;
}>, {
    size: SliderSize;
    variant: SliderVariant;
    invalid: boolean;
    loupe: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
