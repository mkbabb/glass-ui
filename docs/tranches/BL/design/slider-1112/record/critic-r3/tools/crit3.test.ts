// Critic r3 probes, run on the round-3 cures only (copied into the tree, removed after).
// Each case reads one edge of round 3's 149 (the pointers left to the page, the hold's
// arm line, the glide) that the lane's own cases do not.
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";

const RECT = { x: 0, y: 0, left: 0, top: 0, right: 200, bottom: 20, width: 200, height: 20 };
const frame = async () => {
    for (let i = 0; i < 2; i++) await new Promise((r) => requestAnimationFrame(r));
    await nextTick();
};
let base = 5000;
function pointer(el: EventTarget, type: string, x: number, y: number, id: number, pointerType = "touch"): void {
    const event = new PointerEvent(type, {
        bubbles: true, cancelable: true, pointerId: id, pointerType,
        clientX: x, clientY: y, button: 0, buttons: type === "pointerup" ? 0 : 1,
    });
    Object.defineProperty(event, "isTrusted", { value: true });
    el.dispatchEvent(event);
}
const touchstart = (el: EventTarget) => el.dispatchEvent(new Event("touchstart", { bubbles: true }));
async function mountSlider(props: Record<string, unknown> = {}) {
    const log = { update: [] as number[][], commit: [] as number[][], grab: 0, release: 0 };
    const value = ref([50]);
    const Host = defineComponent({
        setup: () => () =>
            h(Slider, {
                modelValue: value.value, "aria-label": "Volume", ...props,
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
const held = async (root: HTMLElement) => { await nextTick(); return root.hasAttribute("data-held"); };

describe("critic r3: round 3's 149 at its edges", () => {
    beforeEach(() => { base += 100; vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(RECT as DOMRect); });
    afterEach(() => { vi.restoreAllMocks(); document.body.innerHTML = ""; });

    it("a slide under way keeps its hold when a second finger lands, and the hold ends at its own lift", async () => {
        const { wrapper, root, log } = await mountSlider();
        const A = base + 1, B = base + 2, C = base + 3;
        pointer(root, "pointerdown", 150, 10, A);
        touchstart(root);
        pointer(window, "pointermove", 162, 11, A);
        await frame();
        expect(log.grab).toBe(1);
        expect(await held(root)).toBe(true);
        pointer(root, "pointerdown", 40, 10, B);
        touchstart(root);
        root.setPointerCapture(B);
        pointer(root, "pointermove", 70, 10, B);
        await frame();
        expect(await held(root), "the slide under way keeps its hold").toBe(true);
        const mid = log.update.length;
        pointer(root, "pointerup", 162, 11, A); // A lifts: its release reaches the window
        await frame();
        expect(await held(root), "the hold ends with the sliding finger's lift").toBe(false);
        expect([log.commit.length, log.release]).toEqual([1, 1]);
        pointer(root, "pointermove", 90, 10, B);
        pointer(root, "pointerup", 90, 10, B);
        pointer(root, "lostpointercapture", 90, 10, B);
        await frame();
        expect(log.update.length, "B's moves after A's lift change nothing").toBe(mid);
        // a later lone tap is the slider's, and leaves no hold
        pointer(root, "pointerdown", 30, 10, C);
        touchstart(root);
        pointer(root, "pointerup", 30, 10, C);
        await frame();
        expect(log.update.at(-1)).toEqual([15]);
        expect(await held(root)).toBe(false);
        wrapper.unmount();
    });

    it("after a two-finger rest, a third finger's tap is read on its own and leaves no hold", async () => {
        const { wrapper, root, log } = await mountSlider();
        const A = base + 1, B = base + 2, C = base + 3;
        pointer(root, "pointerdown", 150, 10, A); touchstart(root);
        pointer(root, "pointerdown", 40, 10, B); touchstart(root);
        pointer(root, "pointerup", 150, 10, A); // A lifts, B still rests
        pointer(root, "pointerdown", 30, 10, C); touchstart(root);
        pointer(root, "pointerup", 30, 10, C);
        await frame();
        expect([log.update, log.commit]).toEqual([[[15]], [[15]]]);
        expect(await held(root)).toBe(false);
        pointer(root, "pointerup", 40, 10, B);
        await frame();
        expect(await held(root)).toBe(false);
        wrapper.unmount();
    });

    it("a mouse press after a two-finger gesture takes the hold again", async () => {
        const { wrapper, root } = await mountSlider();
        const A = base + 1, B = base + 2;
        pointer(root, "pointerdown", 150, 10, A); touchstart(root);
        pointer(root, "pointerdown", 40, 10, B); touchstart(root);
        pointer(root, "pointerup", 150, 10, A);
        pointer(root, "pointerup", 40, 10, B);
        await frame();
        pointer(root, "pointerdown", 100, 10, 1, "mouse");
        expect(await held(root)).toBe(true);
        pointer(root, "pointerup", 100, 10, 1, "mouse");
        expect(await held(root)).toBe(false);
        wrapper.unmount();
    });

    it("a pen whose id is reused after a stopped stroke with no capture loss slides on its next stroke", async () => {
        const { wrapper, root, log } = await mountSlider();
        const PEN = base + 7, B = base + 8;
        pointer(root, "pointerdown", 150, 10, PEN, "pen");
        pointer(root, "pointerdown", 40, 10, B);
        pointer(root, "pointerup", 150, 10, PEN, "pen"); // no lostpointercapture follows
        pointer(root, "pointerup", 40, 10, B);
        await frame();
        expect(log.update).toEqual([]);
        pointer(root, "pointerdown", 100, 10, PEN, "pen");
        pointer(window, "pointermove", 120, 10, PEN, "pen");
        await frame();
        pointer(root, "pointerup", 120, 10, PEN, "pen");
        await frame();
        expect(log.grab).toBe(1);
        expect(log.commit.length).toBe(1);
        wrapper.unmount();
    });

    it("unmounting a slider mid-glide throws nothing and moves nothing after", async () => {
        const { wrapper, root, log } = await mountSlider();
        const thumb = root.querySelector(".slider-thumb") as HTMLElement;
        Object.defineProperty(thumb, "clientWidth", { value: 20, configurable: true });
        vi.restoreAllMocks();
        vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
            return (this === thumb ? { ...RECT, x: 90, left: 90, right: 110, width: 20 } : RECT) as DOMRect;
        });
        root.style.setProperty("--duration-fast", "0.2s");
        const errors: unknown[] = [];
        const onErr = (e: ErrorEvent) => errors.push(e.error);
        window.addEventListener("error", onErr);
        pointer(thumb, "pointerdown", 100, 10, base + 1);
        pointer(thumb, "pointermove", 112, 10, base + 1);
        await frame();
        const n = log.update.length;
        wrapper.unmount();
        for (let i = 0; i < 6; i++) await frame();
        window.removeEventListener("error", onErr);
        expect(errors).toEqual([]);
        expect(log.update.length).toBe(n);
    });

    it("a second finger during the glide leaves the glide on its own finger", async () => {
        const { wrapper, root, log } = await mountSlider();
        const thumb = root.querySelector(".slider-thumb") as HTMLElement;
        Object.defineProperty(thumb, "clientWidth", { value: 20, configurable: true });
        vi.restoreAllMocks();
        vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
            return (this === thumb ? { ...RECT, x: 90, left: 90, right: 110, width: 20 } : RECT) as DOMRect;
        });
        root.style.setProperty("--duration-fast", "0.2s");
        const A = base + 1, B = base + 2;
        pointer(thumb, "pointerdown", 100, 10, A);
        pointer(thumb, "pointermove", 112, 10, A);
        pointer(root, "pointerdown", 20, 10, B);
        root.setPointerCapture(B);
        pointer(root, "pointermove", 10, 10, B);
        pointer(root, "pointermove", 0, 10, B);
        const end = performance.now() + 400;
        while (performance.now() < end) await frame();
        const values = log.update.map(([v]) => v!);
        expect(Math.min(...values), "B's moves toward 0 took nothing").toBeGreaterThanOrEqual(50);
        expect(values.at(-1)).toBe(57);
        pointer(thumb, "pointerup", 112, 10, A);
        await frame();
        expect([log.commit, log.release]).toEqual([[[57]], 1]);
        wrapper.unmount();
    });
});
