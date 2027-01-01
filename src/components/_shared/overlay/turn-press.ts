import type { OriginBox } from "./origin";

/**
 * The presses on what a plate grew from, while the plate lies over it. The press that opened the
 * plate ends over it, and that release is not a pick. Nor is any part of a press on that place in
 * flight: it turns the plate round.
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
    const onOrigin = ({ clientX: x, clientY: y }: MouseEvent): boolean => {
        const box = o.box();
        return !!box && x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height;
    };
    const take = (event: Event): void => {
        event.stopPropagation();
        event.preventDefault();
    };
    const byKey = (event: MouseEvent): boolean => event.type === "click" && event.detail === 0;
    const turn = (): void => {
        if (press !== "origin") return;
        press = "turned";
        o.shut();
    };
    const down = (event: PointerEvent): void => {
        press = !o.open() ? null : o.moving() && event.button === 0 && onOrigin(event) ? "origin" : "other";
    };
    const click = (event: MouseEvent): void => {
        if (byKey(event) || (press !== "origin" && press !== "turned")) return;
        take(event);
        turn();
    };
    const cancel = (): void => void (press = null);
    const on = (way: "addEventListener" | "removeEventListener"): void => {
        document[way]("pointerdown", down as EventListener, true);
        document[way]("pointerup", turn, true);
        document[way]("pointercancel", cancel, true);
        document[way]("click", click as EventListener, true);
    };
    return {
        listen: (): void => on("addEventListener"),
        stop: (): void => {
            press = null;
            on("removeEventListener");
        },
        drop(event: MouseEvent): void {
            if (press === "other" || byKey(event) || (press === null && !onOrigin(event))) return;
            take(event);
        },
    };
}
