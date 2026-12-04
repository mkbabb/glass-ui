// Critic probe (round 2): a second finger that lands on a slider while the first is held.
// The cure holds the first press; the second press is stopped at the root and never
// reaches reka, but its moves are not stopped. A touch's target holds its pointer from
// the press on, so reka's move handler (which reads only the capture) slides on them.
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";

const RECT = { x: 0, y: 0, left: 0, top: 0, right: 200, bottom: 20, width: 200, height: 20 };
const frame = async () => {
    for (let i = 0; i < 2; i++) await new Promise((r) => requestAnimationFrame(r));
    await nextTick();
};
function pointer(el: EventTarget, type: string, x: number, y: number, id: number): void {
    const event = new PointerEvent(type, {
        bubbles: true, cancelable: true, pointerId: id, pointerType: "touch",
        clientX: x, clientY: y, button: 0, buttons: type === "pointerup" ? 0 : 1,
    });
    Object.defineProperty(event, "isTrusted", { value: true });
    el.dispatchEvent(event);
}
async function mountSlider() {
    const log = { update: [] as number[][], commit: [] as number[][], grab: 0, release: 0 };
    const value = ref([50]);
    const Host = defineComponent({
        setup: () => () =>
            h(Slider, {
                modelValue: value.value, "aria-label": "Volume",
                "onUpdate:modelValue": (v: number[] | undefined) => { if (v) { value.value = v; log.update.push([...v]); } },
                onValueCommit: (v: number[]) => log.commit.push([...v]),
                onGrab: () => log.grab++, onRelease: () => log.release++,
            }),
    });
    const wrapper = mount(Host, { attachTo: document.body });
    const root = (wrapper.element.matches?.('[data-slot="slider"]') ? wrapper.element
        : wrapper.element.querySelector('[data-slot="slider"]')) as HTMLElement;
    await frame();
    return { wrapper, root, log };
}
describe("critic r2: a second finger while the first is held", () => {
    beforeEach(() => { vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(RECT as DOMRect); });
    afterEach(() => { vi.restoreAllMocks(); document.body.innerHTML = ""; });
    it("takes no value from a second finger's moves while the first press is held", async () => {
        const { wrapper, root, log } = await mountSlider();
        const track = (root.querySelector(".slider-track") as HTMLElement) ?? root;
        pointer(track, "pointerdown", 150, 10, 901); // finger A lands and is held
        pointer(track, "pointerdown", 40, 10, 902); // finger B lands
        track.setPointerCapture(902); // a touch's target holds its pointer
        pointer(track, "pointermove", 60, 10, 902);
        pointer(track, "pointermove", 90, 10, 902);
        await frame();
        pointer(track, "pointerup", 90, 10, 902);
        await frame();
        expect({ update: log.update, commit: log.commit, grab: log.grab }).toEqual({ update: [], commit: [], grab: 0 });
        wrapper.unmount();
    });
});
