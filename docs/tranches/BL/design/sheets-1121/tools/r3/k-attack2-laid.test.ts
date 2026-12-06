// The critic's round-2 cells (critic/r2/k-attack2.test.ts), unchanged but for one stand-in:
// happy-dom lays nothing out, so the host reports the size the engine sets on it, under the
// size its cap would hold it to in a browser (95% and calc(55% + 0px) of the viewport). Round
// 3's units (tools/r3/units.sh) run it beside the critic's file as is.
import { afterEach, describe, expect, it, vi } from "vitest";
import { effectScope, nextTick, ref } from "vue";

vi.mock("@glass/composables/motion/spring/exitClock", async (importOriginal) => {
    const real = await importOriginal<typeof import("@glass/composables/motion/spring/exitClock")>();
    return { ...real, readExitClock: () => ({ ms: 80, ease: (k: number) => k }) };
});

import { useSheetSlide } from "@glass/components/sheet/detents/use";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
afterEach(() => {
    document.body.innerHTML = "";
});

async function mount(rest: number, cap?: string, ladder: number[] = [0.55, 1]) {
    const open = ref(false);
    const scope = effectScope();
    const api = scope.run(() =>
        useSheetSlide(
            { open, side: () => "bottom", ladder: () => ladder, detent: ref<number | null>(rest), requestClose: () => {} },
            null,
        ),
    )!;
    const host = document.createElement("div");
    if (cap) host.style.maxHeight = cap;
    const used: Record<string, number> = { "95%": 0.95 * innerHeight, "calc(55% + 0px)": 0.55 * innerHeight };
    host.getBoundingClientRect = () => {
        const height = Math.min(parseFloat(host.style.height) || 0, cap ? used[cap]! : Infinity);
        return { height, width: height } as DOMRect;
    };
    const body = document.createElement("div");
    host.append(body);
    document.body.append(host);
    host.addEventListener("pointerdown", api.onPointerdown);
    const engine = api as { onTouchmove?: (event: TouchEvent) => void };
    host.addEventListener("touchmove", (event) => engine.onTouchmove?.(event as TouchEvent));
    open.value = true;
    await wait(700);
    const point = (type: string, x: number, y: number, pointerType = "mouse") =>
        body.dispatchEvent(new PointerEvent(type, { pointerId: 1, button: 0, pointerType, clientX: x, clientY: y, bubbles: true }));
    const touch = () => {
        const event = new Event("touchmove", { bubbles: true, cancelable: true });
        body.dispatchEvent(event);
        return event.defaultPrevented;
    };
    return { api, scope, host, point, touch };
}

describe("the hand-over's cap read (critic r2, laid out)", () => {
    it("reads a percentage cap that leaves room: rising at 0.55 under max-height 95% is the sheet's", async () => {
        const { api, scope, host, point } = await mount(0.55, "95%");
        const t0 = api.t.value;
        // The box at 0.55 is 55% of the viewport, under a 95% cap: it can still grow.
        expect(getComputedStyle(host).maxHeight).toBe("95%");
        point("pointerdown", 100, 500);
        for (const y of [490, 470, 440]) point("pointermove", 100, y);
        await nextTick();
        expect([api.dragging.value, api.t.value > t0]).toEqual([true, true]);
        point("pointerup", 100, 440);
        scope.stop();
    });

    it("reads a calc() cap at the rung as a cap: rising at 0.55 under calc(55% + 0px) is the list's", async () => {
        const { api, scope, point, touch } = await mount(0.55, "calc(55% + 0px)");
        point("pointerdown", 100, 500);
        point("pointermove", 100, 490);
        // The site's cap holds the box where it stands; the list should take the swipe.
        expect(touch()).toBe(false);
        for (const y of [470, 440]) point("pointermove", 100, y);
        expect(api.dragging.value).toBe(false);
        scope.stop();
    });
});

describe("a mouse on the body (critic r2, laid out)", () => {
    it("at the top rung, a press moved 10 px up and then 80 px down drags the sheet down", async () => {
        const { api, scope, point } = await mount(1);
        point("pointerdown", 100, 300);
        for (const y of [295, 290, 300, 330, 370]) point("pointermove", 100, y);
        await nextTick();
        expect([api.dragging.value, api.t.value < 1]).toEqual([true, true]);
        point("pointerup", 100, 370);
        scope.stop();
    });

    it("at 0.55, a press first moved 8 px across and 4 px up, then 60 px up, drags the sheet up", async () => {
        const { api, scope, point } = await mount(0.55);
        const t0 = api.t.value;
        point("pointerdown", 100, 500);
        for (const [x, y] of [[108, 496], [108, 480], [108, 460], [108, 440]]) point("pointermove", x, y);
        await nextTick();
        expect([api.dragging.value, api.t.value > t0]).toEqual([true, true]);
        point("pointerup", 108, 440);
        scope.stop();
    });
});
