// The three bodies a hand throws, each through its own component's code: a hard throw at a
// rest close by lands on it and never passes it, and one let go on its rest or past it goes
// no further.
import { effectScope, nextTick, ref, watch } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { useSheetSlide } from "@glass/components/sheet/detents/use";
import { flyProgress } from "@glass/components/sortable-list/motion";
import { useDragMorph } from "@glass/composables/motion/morph/useDragMorph";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const pointer = (type: string, at: { x?: number; y?: number }, time: number) => {
    const event = new PointerEvent(type, {
        bubbles: true,
        button: 0,
        pointerId: 1,
        clientX: at.x ?? 0,
        clientY: at.y ?? 0,
    });
    Object.defineProperty(event, "timeStamp", { value: time });
    return event;
};

afterEach(() => {
    document.body.innerHTML = "";
});

/** Throws a sheet from its lower stop up to `last` of the way, the final 8 ms fast. */
async function throwSheet(last: number) {
    const open = ref(false);
    const scope = effectScope();
    const api = scope.run(() =>
        useSheetSlide({
            open,
            side: () => "bottom",
            ladder: () => [0.5, 1],
            detent: ref<number | null>(0.5),
            requestClose: () => {},
        }, null),
    )!;
    const host = document.createElement("div");
    const handle = document.createElement("div");
    handle.dataset.slot = "sheet-detent-handle";
    host.append(handle);
    document.body.append(host);
    host.addEventListener("pointerdown", api.onPointerdown);
    open.value = true;
    await wait(700);
    expect(api.t.value).toBeCloseTo(0.5, 3);

    const height = window.innerHeight;
    const end = height * (1.5 - last);
    handle.dispatchEvent(pointer("pointerdown", { y: height }, 1000));
    document.dispatchEvent(pointer("pointermove", { y: height * 0.85 }, 1016));
    document.dispatchEvent(pointer("pointermove", { y: end }, 1024));
    const from = api.t.value;
    const seen: number[] = [from];
    scope.run(() => watch(api.t, (t) => seen.push(t), { flush: "sync" }));
    document.dispatchEvent(pointer("pointerup", { y: end }, 1025));
    await wait(700);
    scope.stop();
    return { from, seen, rest: api.t.value };
}

/** Throws a plate from its centre at 50 toward the one at 150, let go at `end` or taken away
 *  there. Places are its travel, so the far centre is 100. `atOnce` is what it had chosen
 *  when the release returned. */
async function throwPlate(end: number, how: "pointerup" | "pointercancel" = "pointerup") {
    const el = document.createElement("div");
    document.body.append(el);
    el.getBoundingClientRect = () => new DOMRect(0, 0, 100, 34);
    const landed: string[] = [];
    const scope = effectScope();
    scope.run(() =>
        useDragMorph<string>({
            handle: ref(el),
            axis: "x",
            snapTargets: () => [
                { value: "a", center: 50 },
                { value: "b", center: 150 },
            ],
            onSnap: (value) => landed.push(value),
        }),
    );
    el.dispatchEvent(pointer("pointerdown", { x: 50, y: 17 }, 1000));
    el.dispatchEvent(pointer("pointermove", { x: 60, y: 17 }, 1016));
    el.dispatchEvent(pointer("pointermove", { x: end, y: 17 }, 1024));
    el.dispatchEvent(pointer(how, { x: end, y: 17 }, 1025));
    const atOnce = [...landed];
    const seen: number[] = [];
    for (let i = 0; i < 250 && !landed.length; i += 1) {
        await wait(6);
        const at = /translate\((-?[\d.]+)px/.exec(el.style.transform);
        if (at) seen.push(Number(at[1]));
    }
    await nextTick();
    scope.stop();
    return { atOnce, landed, seen };
}

describe("a hard throw at a rest close by", () => {
    it("lands a detented sheet on its rung", async () => {
        const { from, seen, rest } = await throwSheet(0.9);
        expect(from).toBeCloseTo(0.9, 2);
        expect(seen.length).toBeGreaterThan(3);
        expect(rest).toBeCloseTo(1, 3);
        expect(Math.max(...seen)).toBeLessThan(1.001);
    });

    it("lands a sortable row in its slot", async () => {
        const seen: number[] = [];
        await new Promise<void>((landed) => {
            // Twelve px to go, at 4800 px a second.
            flyProgress("dock", 12, 4800, (t) => seen.push(t), landed);
        });
        expect(seen.length).toBeGreaterThan(3);
        expect(seen.at(-1)).toBe(1);
        expect(Math.max(...seen)).toBeLessThan(1.001);
    });

    it("lands a dragged plate on its centre", async () => {
        const { landed, seen } = await throwPlate(140);
        expect(seen.length).toBeGreaterThan(3);
        expect(Math.max(...seen)).toBeLessThan(100.75);
        expect(landed).toEqual(["b"]);
    });
});

describe("a hard throw let go on its rest, or past it", () => {
    it.each([1, 1.1])("holds a sheet let go at %s on its top stop", async (last) => {
        const { from, seen, rest } = await throwSheet(last);
        expect(from).toBe(1);
        expect(Math.max(...seen)).toBeLessThan(1.001);
        expect(rest).toBeCloseTo(1, 3);
    });

    it("brings a row back that is thrown past its slot", async () => {
        const seen: number[] = [];
        await new Promise<void>((landed) => {
            flyProgress("dock", 12, -4800, (t) => seen.push(t), landed);
        });
        expect(Math.min(...seen)).toBeGreaterThan(-0.001);
        expect(seen.at(-1)).toBe(1);
    });

    it.each([150, 151, 160])("takes a plate let go at %s no further", async (end) => {
        const { landed, seen } = await throwPlate(end);
        expect(landed).toEqual(["b"]);
        expect(Math.max(...seen)).toBeLessThan(end - 50 + 0.75);
        // Nothing here moves it from its centre but the last frame.
        if (seen.length > 1) expect(Math.abs(seen.at(-1)! - 100)).toBeLessThan(1);
    });

    it.each([151, 160, 400])("tells of a plate let go at %s once it has landed", async (end) => {
        const { atOnce, landed } = await throwPlate(end);
        expect(atOnce).toEqual([]);
        expect(landed).toEqual(["b"]);
    });

    it.each([120, 140, 151])("chooses nothing new for a plate taken away at %s", async (end) => {
        const { atOnce, landed } = await throwPlate(end, "pointercancel");
        expect(atOnce).toEqual([]);
        expect(landed).toEqual(["a"]);
    });
});
