/**
 * The scrim element under `ModalOverlay`'s presence. It is reka's `DialogOverlayImpl`
 * without its body lock: reka's overlay takes `useBodyScrollLock`, which writes
 * `overflow: hidden` (and a padding compensation) onto `body`. Under a consumer root
 * whose overflow is not `visible`, that turns `body` into the page's scroller while a
 * modal is open, so sticky elements drop out of place and the page can jump when it
 * lets go (U/B7b: the atlas homepage finder, 4 of 4 cells per engine). This scrim holds
 * the page still through the one root lock instead (`_shared/overlay`), for exactly as
 * long as reka's lock held it: while the scrim is present. It takes presses only while
 * the dialog is open: through the exit a press reaches the page, or the trigger that
 * reopens the dialog.
 *
 * A tap on it closes the dialog in WebKit too. reka closes on the click that ends a
 * touch (a mouse or a pen closes it on its `pointerdown`). reka's overlay prevents every
 * `pointerdown`, and Playwright WebKit sends no click for a tap whose `pointerdown` was
 * prevented. This scrim prevents its `mousedown` instead, which keeps focus where it was
 * (a field in the dialog keeps it) and leaves the tap's click, and it listens for that
 * click (`answerTap`).
 */
type __VLS_Props = {
    present: boolean;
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
