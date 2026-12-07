import { onBeforeUnmount, useId, watch } from "vue";
import type { LeaveFinishedDetail, LeaveKind } from "./leave-finished";

/**
 * The end of a leave a spring carries (a Dialog, a Sheet), which reka's `Presence` does not
 * know (reka-ui 2.11 reports the close): when the content stops being present, in the frame
 * the exit ends or at the close with motion off. An unmount mid-exit announces it too.
 */
export function useHeldLeaveFinished(o: {
    kind: LeaveKind;
    open: () => boolean;
    /** True while the content is mounted: open, or held by the spring through its exit. */
    present: () => boolean;
    element: () => Element | null;
    emit: () => void;
}): { attrs: { "data-leave-key": string } } {
    const finish = () => {
        const el = o.element();
        if (!el) return;
        o.emit();
        el.dispatchEvent(
            new CustomEvent<LeaveFinishedDetail>("leave-finished", {
                bubbles: true,
                composed: true,
                detail: { kind: o.kind },
            }),
        );
    };
    watch(o.present, (present) => present || finish(), { flush: "sync" });
    onBeforeUnmount(() => !o.open() && o.present() && finish());
    return { attrs: { "data-leave-key": useId() } };
}
