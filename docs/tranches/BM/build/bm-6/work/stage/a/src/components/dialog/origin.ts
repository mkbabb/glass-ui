import type { InjectionKey } from "vue";
import type { OriginSource } from "../_shared/overlay/origin";

/** Where a dialog grows from and returns to: the control that opened it, or a rect in
 *  viewport coordinates. `null` when nothing on the page opened it. The rule is the one
 *  every surface with an origin reads (`_shared/overlay/origin.ts`). */
export type DialogOrigin = OriginSource;

/** The root hands its `origin` to the content, which runs the motion. */
export const DIALOG_ORIGIN: InjectionKey<() => DialogOrigin | undefined> = Symbol("dialog-origin");
