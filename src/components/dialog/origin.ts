import { inject, type InjectionKey } from "vue";
import type { OriginSource } from "../_shared/overlay/origin";

/** Where a dialog grows from: the row, the card or the control that opened it, a rect in
 *  viewport coordinates, or a function that finds either. `null` when nothing on the page
 *  opened it. The rule is the one every surface with an origin reads
 *  (`_shared/overlay/origin.ts`). */
export type DialogOrigin = OriginSource;

/** The root hands both to the content, which runs the motion. */
export const DIALOG_ORIGIN: InjectionKey<{
    origin: () => DialogOrigin | undefined;
    grow: () => boolean | undefined;
}> = Symbol("dialog-origin");

/** What a Dialog's content or a Sheet's grows from, read as it opens: its root's `origin`, or
 *  under `grow` its trigger. `undefined` when it does not grow. */
export function useDialogOrigin(trigger: () => HTMLElement | null | undefined): () => DialogOrigin | undefined {
    const root = inject(DIALOG_ORIGIN, null);
    return () => {
        const origin = root?.origin();
        return origin === undefined && root?.grow() ? (trigger() ?? null) : origin;
    };
}
