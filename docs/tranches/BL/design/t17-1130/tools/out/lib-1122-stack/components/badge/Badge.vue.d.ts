import { type HTMLAttributes } from 'vue';
import { type BadgeVariants } from './index.js';
type __VLS_Props = {
    variant?: BadgeVariants['variant'];
    /**
     * the semantic status register (the shared `tone` axis:
     * neutral/destructive/success/warning/info). Orthogonal to the `variant` STYLE
     * plate; a set tone overrides the plate colour. Replaces the former
     * `variant="destructive|success|warning|info"` (a tone is not a style).
     */
    tone?: BadgeVariants['tone'];
    size?: BadgeVariants['size'];
    class?: HTMLAttributes['class'];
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
