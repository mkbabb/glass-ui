import { onScopeDispose, watch } from "vue";
import type { OriginBox } from "./origin";

/** How long after a plate opens a press on the same spot is still the hand that opened it, ms. A
 *  double press is half a second at most on macOS and Windows, and under that by touch. */
const AGAIN = 500;
/** Whether `open` came that recently. */
function freshly(open: () => boolean): () => boolean {
    let since = Number.NEGATIVE_INFINITY;
    watch(open, (is) => is && (since = performance.now()), { immediate: true, flush: "sync" });
    return () => open() && performance.now() - since < AGAIN;
}
const on = (box: OriginBox | null | undefined, { clientX: x, clientY: y }: MouseEvent): boolean =>
    !!box && x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height;
const take = (event: Event): void => {
    event.stopPropagation();
    event.preventDefault();
};
const byKey = (event: MouseEvent): boolean => event.type === "click" && event.detail === 0;

/**
 * The presses on what a plate grew from, while the plate lies over it. The press that opened the
 * plate ends over it, and that release is not a pick. Nor is any part of a second press on that place
 * in flight, or in the first half second: it is the button's, and turns the plate round.
 *
 * A plate that rests beside its origin passes over it on the way, so such a press can go down on
 * one of the two and come up on the other, and then neither hears a click. The press is read on
 * the document while the plate is out (`listen` to `stop`): it turns the plate at its release,
 * wherever that lands, and the click after it is taken. `drop` is for the plate itself, in the
 * capture phase.
 */
export function useTurnPress(o: { open: () => boolean; box: () => OriginBox | null | undefined; moving: () => boolean; shut: () => void }) {
    /** The press now under way: on the place the plate grew from while it moved, that press once it
     *  has turned the plate, any other, or (null) one that began before the plate was open. */
    let press: "origin" | "turned" | "other" | null = null;
    const fresh = freshly(o.open);
    const onOrigin = (event: MouseEvent): boolean => on(o.box(), event);
    const turn = (): void => {
        if (press !== "origin") return;
        press = "turned";
        o.shut();
    };
    const down = (event: PointerEvent): void => {
        press = !o.open() ? null : (o.moving() || fresh()) && event.button === 0 && onOrigin(event) ? "origin" : "other";
    };
    const click = (event: MouseEvent): void => {
        if (byKey(event) || (press !== "origin" && press !== "turned")) return;
        take(event);
        turn();
    };
    const cancel = (): void => void (press = null);
    const hear = (way: "addEventListener" | "removeEventListener"): void => {
        document[way]("pointerdown", down as EventListener, true);
        document[way]("pointerup", turn, true);
        document[way]("pointercancel", cancel, true);
        document[way]("click", click as EventListener, true);
    };
    return {
        listen: (): void => hear("addEventListener"),
        stop: (): void => {
            press = null;
            hear("removeEventListener");
        },
        /** `first`: the press that opened the plate is taken too, where it ends on that place. */
        drop(event: MouseEvent, first = true): void {
            if (press === "other" || byKey(event) || (press === null && !(first && onOrigin(event)))) return;
            take(event);
        },
    };
}

/**
 * The same second press where what opens is no toggle: a Dialog or a Sheet that grew from `box`,
 * or a card enlarged from a press there, grown or not. It does nothing at all, on the plate or beside it.
 */
export function useSecondPress(o: { open: () => boolean; box: () => OriginBox | null | undefined }): void {
    const fresh = freshly(o.open);
    const PARTS = ["pointerdown", "mousedown", "pointerup", "mouseup", "click"] as const;
    let second = false;
    const hear = (event: MouseEvent): void => {
        if (byKey(event)) return;
        if (event.type === "pointerdown") second = fresh() && on(o.box(), event);
        if (second) take(event);
        // Pressed anywhere else, or later: the hand has moved on.
        else if (event.type === "pointerdown") stop();
    };
    const stop = (): void => PARTS.forEach((part) => document.removeEventListener(part, hear, true));
    watch(
        o.open,
        (open) => {
            if (typeof document === "undefined") return;
            second = false;
            if (open) PARTS.forEach((part) => document.addEventListener(part, hear, true));
            else stop();
        },
        { immediate: true, flush: "sync" },
    );
    onScopeDispose(() => typeof document !== "undefined" && stop());
}
