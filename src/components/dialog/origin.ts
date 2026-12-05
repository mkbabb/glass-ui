import type { InjectionKey } from "vue";

/** Where a dialog grows from and returns to: the control that opened it, or a rect in
 *  viewport coordinates. `null` when nothing on the page opened it. */
export type DialogOrigin = Element | DOMRectReadOnly | null;

/** The root hands its `origin` to the content, which runs the motion. */
export const DIALOG_ORIGIN: InjectionKey<() => DialogOrigin | undefined> = Symbol("dialog-origin");
