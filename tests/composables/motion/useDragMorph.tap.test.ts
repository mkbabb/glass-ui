// A tap on a control inside a drag handle. DockLayerGroup's whole switcher list is the
// handle, so pointer capture sends the click a tap on a tab ends in to the list; the
// click goes on to the tab. A drag past the tap's travel sends no click on.
import { effectScope, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useDragMorph } from "@glass/composables/motion/morph/useDragMorph";

function fixture() {
    const list = document.createElement("div");
    list.setAttribute("role", "tablist");
    const tabs = [0, 1, 2].map(() => {
        const tab = document.createElement("button");
        tab.setAttribute("role", "tab");
        list.appendChild(tab);
        return tab;
    });
    const indicator = document.createElement("div");
    list.appendChild(indicator);
    document.body.appendChild(list);
    indicator.getBoundingClientRect = () =>
        ({ left: 0, top: 0, width: 30, height: 30, right: 30, bottom: 30, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    const onSnap = vi.fn();
    const scope = effectScope();
    scope.run(() =>
        useDragMorph<string>({
            handle: ref(list),
            surface: ref(indicator),
            axis: "x",
            snapTargets: () => [
                { value: "one", center: 15 },
                { value: "two", center: 45 },
                { value: "three", center: 75 },
            ],
            onSnap,
        }),
    );
    return { list, tabs, onSnap, stop: () => scope.stop() };
}

const pointer = (type: string, clientX: number) =>
    new PointerEvent(type, { bubbles: true, clientX, clientY: 15, pointerId: 1 });

afterEach(() => {
    document.body.innerHTML = "";
});

describe("useDragMorph: a tap on a control inside the handle", () => {
    it("sends the click the list receives on to the tab it pressed", () => {
        const { list, tabs, stop } = fixture();
        const clicked = vi.fn();
        tabs[2]!.addEventListener("click", clicked);
        tabs[2]!.dispatchEvent(pointer("pointerdown", 75));
        list.dispatchEvent(pointer("pointerup", 75));
        list.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 75, clientY: 15 }));
        expect(clicked).toHaveBeenCalledTimes(1);
        stop();
    });

    it("sends no click on after a drag", () => {
        const { list, tabs, stop } = fixture();
        const clicked = vi.fn();
        tabs[2]!.addEventListener("click", clicked);
        tabs[2]!.dispatchEvent(pointer("pointerdown", 75));
        window.dispatchEvent(pointer("pointermove", 60));
        list.dispatchEvent(pointer("pointerup", 60));
        list.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 60, clientY: 15 }));
        expect(clicked).not.toHaveBeenCalled();
        stop();
    });

    it("sends no click on after a release 60 px from the press with no move between", () => {
        const { list, tabs, stop } = fixture();
        const clicked = vi.fn();
        tabs[2]!.addEventListener("click", clicked);
        tabs[2]!.dispatchEvent(pointer("pointerdown", 75));
        list.dispatchEvent(pointer("pointerup", 15));
        list.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 15, clientY: 15 }));
        expect(clicked).not.toHaveBeenCalled();
        stop();
    });

    it("sends nothing on for a tap whose click an ancestor swallowed", () => {
        const { list, tabs, stop } = fixture();
        const second = vi.fn();
        const third = vi.fn();
        tabs[1]!.addEventListener("click", second);
        tabs[2]!.addEventListener("click", third);
        tabs[1]!.dispatchEvent(pointer("pointerdown", 45));
        list.dispatchEvent(pointer("pointerup", 45));
        tabs[2]!.dispatchEvent(pointer("pointerdown", 75));
        list.dispatchEvent(pointer("pointerup", 75));
        list.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 75, clientY: 15 }));
        expect(second).not.toHaveBeenCalled();
        expect(third).toHaveBeenCalledTimes(1);
        stop();
    });
});
