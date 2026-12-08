import { type HTMLAttributes } from "vue";
import type { Orientation } from "../_shared/axes.js";
export interface SeparatorProps {
    orientation?: Orientation;
    decorative?: boolean;
    class?: HTMLAttributes["class"];
    label?: string;
}
declare const __VLS_export: import("vue").DefineComponent<SeparatorProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<SeparatorProps> & Readonly<{}>, {
    orientation: Orientation;
    decorative: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
