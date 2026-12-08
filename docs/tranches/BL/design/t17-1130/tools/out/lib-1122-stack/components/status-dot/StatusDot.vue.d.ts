import type { HTMLAttributes } from "vue";
import type { StatusDotSize, StatusDotState } from "./states.js";
type __VLS_Props = {
    state?: StatusDotState;
    size?: StatusDotSize;
    /**
     * Liveness axis. `"full"` runs the breathing pulse ring on the live
     * `active` state (liquid-weight universal — the default); `"off"` opts
     * down to a static mark. Reduced-motion always wins regardless.
     */
    motion?: "full" | "off";
    /** Accessible identity. Omit when adjacent text already names the state. */
    label?: string;
    class?: HTMLAttributes["class"];
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    size: StatusDotSize;
    state: StatusDotState;
    motion: "full" | "off";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
