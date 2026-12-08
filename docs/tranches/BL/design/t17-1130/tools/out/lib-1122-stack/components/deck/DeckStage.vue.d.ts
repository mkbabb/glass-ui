import type { HTMLAttributes } from "vue";
import type { DeckCore } from "./composables/useDeck.js";
type __VLS_Props = {
    /** The sequence core (`useDeck`). */
    deck: DeckCore;
    /** Which motion register the stage runs. Default `"turn"`. */
    register?: "turn" | "snap";
    /** The letterbox aspect ratio. Default 16 / 9. Set `null` to fill the host. */
    ratio?: number | null;
    /** Cover the viewport (a presentation) rather than the parent box. */
    fullscreen?: boolean;
    /** Accessible name for the sequence region. */
    ariaLabel?: string;
    class?: HTMLAttributes["class"];
};
declare var __VLS_1: {}, __VLS_3: {}, __VLS_5: {};
type __VLS_Slots = {} & {
    ground?: (props: typeof __VLS_1) => any;
} & {
    default?: (props: typeof __VLS_3) => any;
} & {
    chrome?: (props: typeof __VLS_5) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    register: "turn" | "snap";
    ratio: number | null;
    fullscreen: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
