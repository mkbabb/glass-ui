/** The surfaces that announce the end of their leave, as `detail.kind` names them. */
export type LeaveKind = "dialog" | "sheet" | "popover" | "menu" | "select" | "tooltip" | "toast" | "hover-card";
export type LeaveFinishedDetail = {
    kind: LeaveKind;
};
/**
 * Announces that a surface's leave has finished: once per close, after the exit's last
 * frame, as a Vue emit (`leave-finished`) and as a DOM `CustomEvent` of the same name
 * from the content element, bubbling and composed (so a listener on a shadow host
 * hears it), with the surface's kind in `detail`. A close reversed by a reopen
 * announces nothing; an exit cut short by an unmount announces at the unmount.
 *
 * The content element carries `attrs` (a key this reads it back by). The end of the
 * leave is the moment reka's `Presence` lets the content go, which every surface here
 * mounts through: its exit animation (or the hold that keeps it through its exit
 * transitions, or the spring's mount hold) has ended, and the node is still in the
 * document, so the event bubbles to the page.
 */
export declare function useLeaveFinished(o: {
    kind: LeaveKind | (() => LeaveKind);
    open: () => boolean;
    emit: () => void;
}): {
    attrs: {
        "data-leave-key": string;
    };
};
