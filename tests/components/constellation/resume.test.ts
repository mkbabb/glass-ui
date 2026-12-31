// The page's pointer pressed where it rests. The page's switch held and let go: the field eases to a stop, and runs on afterwards at its own rate.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import { Constellation, type ConstellationField } from "@glass/components/constellation";
import { useGrounds } from "@glass/components/grounds";

let draws = 0;
beforeEach(() => {
    draws = 0;
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "requestAnimationFrame", "cancelAnimationFrame", "performance"] });
    vi.stubGlobal("ResizeObserver", undefined);
    vi.stubGlobal("IntersectionObserver", undefined);
    const ctx = new Proxy({}, { get: (_, k) => () => void (k === "clearRect" && draws++), set: () => true });
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(ctx as never);
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 900, 600));
});
afterEach(() => {
    useGrounds().paused.value = false;
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

it("stops inside half a second, and draws 30 times a second a while after it is let go", async () => {
    const w = mount(Constellation, { props: { seed: "s" }, attachTo: document.body });
    await nextTick();
    vi.advanceTimersByTime(3000);
    const { field } = w.vm as unknown as { field: ConstellationField };
    const over = (ms: number): number => {
        const from = draws;
        vi.advanceTimersByTime(ms);
        return draws - from;
    };
    expect(over(1000)).toBeGreaterThan(25);
    const { paused } = useGrounds();
    paused.value = true;
    await nextTick();
    vi.advanceTimersByTime(500);
    expect(over(1000)).toBe(0);
    const node = field.nodes.find((n) => n.x > 100 && n.y > 100)!;
    const at = node.x;
    paused.value = false;
    await nextTick();
    vi.advanceTimersByTime(500);
    expect(node.x).not.toBe(at);
    for (let i = 0; i < 4; i++) expect(over(1000)).toBeGreaterThan(25);
    w.unmount();
});

it("a mouse that has rested, pressed without moving, is answered", async () => {
    const w = mount(Constellation, { props: { seed: "s" }, attachTo: document.body });
    await nextTick();
    vi.advanceTimersByTime(3000);
    const { field } = w.vm as unknown as { field: ConstellationField };
    const send = (type: string): void =>
        void document.dispatchEvent(new PointerEvent(type, { clientX: 450, clientY: 300, pointerType: "mouse", bubbles: true }));
    // Under a hand the field draws at the display's rate, and at rest half as often.
    const over = (ms: number): number => {
        const from = draws;
        vi.advanceTimersByTime(ms);
        return draws - from;
    };
    send("pointermove");
    expect(over(500)).toBeGreaterThan(25);
    vi.advanceTimersByTime(1500);
    expect(over(500)).toBeLessThan(20);
    send("pointerdown");
    expect(over(500)).toBeGreaterThan(25);
    expect(field.nodes.length).toBeGreaterThan(0);
    w.unmount();
});
