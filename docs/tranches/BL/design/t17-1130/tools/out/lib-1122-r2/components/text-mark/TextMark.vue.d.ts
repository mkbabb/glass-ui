export type TextMarkShape = "underline" | "highlight";
export type TextMarkSeat = "skip" | "clear";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import("vue").DefineComponent<{
    /** An underline on the type, or a band on its x-height. The highlight renders `<mark>`. */
    shape?: TextMarkShape;
    /**
     * Where an underline sits. `skip` sits close under the baseline and breaks around
     * descenders; `clear` is one unbroken rule set under them, for a phrase whose
     * descenders would cut it into dashes. Ignored by the highlight.
     */
    seat?: TextMarkSeat;
    /** Draw the mark in when it is first seen. Off, it stands drawn. */
    draw?: boolean;
    /** Undraw on leaving the viewport and draw again on each entry. */
    retrigger?: boolean;
}, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    drawn: () => any;
}, string, import("vue").PublicProps, Readonly<{
    /** An underline on the type, or a band on its x-height. The highlight renders `<mark>`. */
    shape?: TextMarkShape;
    /**
     * Where an underline sits. `skip` sits close under the baseline and breaks around
     * descenders; `clear` is one unbroken rule set under them, for a phrase whose
     * descenders would cut it into dashes. Ignored by the highlight.
     */
    seat?: TextMarkSeat;
    /** Draw the mark in when it is first seen. Off, it stands drawn. */
    draw?: boolean;
    /** Undraw on leaving the viewport and draw again on each entry. */
    retrigger?: boolean;
}> & Readonly<{
    onDrawn?: (() => any) | undefined;
}>, {
    shape: TextMarkShape;
    seat: TextMarkSeat;
    draw: boolean;
    retrigger: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default?: (props: {}) => any;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
