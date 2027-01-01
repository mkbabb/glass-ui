// The hand over a ground that moves on the page with no scroll.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { defineComponent, h, ref } from "vue";
import { useGroundHand } from "@glass/components/grounds/hand";

const told: (() => void)[] = [];
let seen: Element[] = [];
beforeEach(() => {
    seen = [];
    vi.stubGlobal("ResizeObserver", class {
        constructor(run: () => void) { told.push(run); }
        observe(el: Element) { seen.push(el); }
        unobserve() {}
        disconnect() {}
    });
});
afterEach(() => (vi.unstubAllGlobals(), vi.restoreAllMocks(), vi.useRealTimers(), (told.length = 0)));

it("reads the box and the colours at each arrival, and while it stays when the page's body changes size", () => {
    vi.useFakeTimers({ toFake: ["performance"] });
    let top = 0;
    const box = vi.fn(() => new DOMRect(0, top, 1000, 800));
    const colours = vi.fn();
    let hand!: ReturnType<typeof useGroundHand>;
    const w = mount(defineComponent({
        setup() {
            const el = ref<HTMLElement | null>(null);
            hand = useGroundHand(el, () => true, () => {}, colours);
            return () => h("div", { ref: el });
        },
    }), { attachTo: document.body });
    w.element.getBoundingClientRect = box;
    expect(seen).toContain(document.body);
    expect(seen).toContain(w.element);
    const move = (x: number, y: number) => document.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: y, pointerType: "mouse", bubbles: true }));
    const run = (ms: number, x?: number, y?: number) => {
        for (let t = 0; t < ms; t += 16) {
            if (x !== undefined) move(x + (t % 32) / 100, y!);
            vi.advanceTimersByTime(16);
            hand.step(performance.now(), 16);
        }
    };
    run(400, 600, 400);
    expect(Math.round(hand.hand.y)).toBe(400);
    expect(box).toHaveBeenCalledTimes(1);
    // The hand rests and is let go; 100 px are put in above, and nothing is told but the next move.
    run(1500);
    top = 100;
    run(400, 610, 400);
    expect(Math.round(hand.hand.y)).toBe(300);
    expect(box).toHaveBeenCalledTimes(2);
    expect(colours).toHaveBeenCalledTimes(2);
    // Again, with the hand still on the ground: the body's new size tells.
    top = 150;
    told.forEach((tell) => tell());
    run(400, 610, 400);
    expect(Math.round(hand.hand.y)).toBe(250);
    expect(box).toHaveBeenCalledTimes(3);
    w.unmount();
});
