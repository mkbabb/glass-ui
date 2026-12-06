// Critic, round 2: two edges of the dock-tap row (useDragMorph). The fixture is the row's own
// unit fixture: a tablist that is the drag handle, three tab buttons, and an indicator.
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
            onSnap: () => {},
        }),
    );
    return { list, tabs, stop: () => scope.stop() };
}

const pointer = (type: string, clientX: number) =>
    new PointerEvent(type, { bubbles: true, clientX, clientY: 15, pointerId: 1 });

afterEach(() => {
    document.body.innerHTML = "";
});

describe("critic: the dock tap's edges", () => {
    it("a release 60 px from the press, with no move between, is no tap", () => {
        const { list, tabs, stop } = fixture();
        const clicked = vi.fn();
        tabs[2]!.addEventListener("click", clicked);
        tabs[2]!.dispatchEvent(pointer("pointerdown", 75));
        list.dispatchEvent(pointer("pointerup", 15));
        list.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 15, clientY: 15 }));
        expect(clicked).not.toHaveBeenCalled();
        stop();
    });

    it("a tap whose click never reached the list leaves no redirect for the next tap", () => {
        const { list, tabs, stop } = fixture();
        const second = vi.fn();
        const third = vi.fn();
        tabs[1]!.addEventListener("click", second);
        tabs[2]!.addEventListener("click", third);
        // A tap on the second tab whose click an ancestor swallowed.
        tabs[1]!.dispatchEvent(pointer("pointerdown", 45));
        list.dispatchEvent(pointer("pointerup", 45));
        // A tap on the third tab, its click sent to the list as pointer capture sends it.
        tabs[2]!.dispatchEvent(pointer("pointerdown", 75));
        list.dispatchEvent(pointer("pointerup", 75));
        list.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 75, clientY: 15 }));
        expect(second).not.toHaveBeenCalled();
        expect(third).toHaveBeenCalledTimes(1);
        stop();
    });
});
