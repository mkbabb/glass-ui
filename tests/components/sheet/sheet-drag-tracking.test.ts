// Once a press on a detented sheet is its drag, the sheet's edge moves with the pointer from
// the press, so the point pressed stays under it, from the move that crosses the slop on.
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

describe("a detented sheet's drag", () => {
    it("moves the sheet's edge with the pointer from the press", async () => {
        const open = ref(false);
        const scope = effectScope();
        const api = scope.run(() =>
            useSheetSlide({
                open,
                side: () => "bottom",
                ladder: () => [0.55, 1],
                detent: ref<number | null>(0.55),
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
        await wait(300);
        const t0 = api.t.value;
        const vh = window.innerHeight;
        const at = (type: string, y: number) =>
            handle.dispatchEvent(
                new PointerEvent(type, { pointerId: 1, button: 0, clientX: 100, clientY: y, bubbles: true }),
            );
        // How far the pointer is below the press, and how far the edge is below its rest, in px.
        const read: { pointer: number; edge: number }[] = [];
        at("pointerdown", 400);
        for (const y of [403, 409, 420, 440, 470]) {
            at("pointermove", y);
            await nextTick();
            read.push({ pointer: y - 400, edge: Math.round((t0 - api.t.value) * vh * 10) / 10 });
        }
        at("pointerup", 470);
        scope.stop();
        // Under the slop nothing moves; from the move that crosses it, the edge is where the
        // pointer is.
        expect(read[0]!.edge).toBe(0);
        for (const r of read.slice(1))
            expect(Math.abs(r.edge - r.pointer), JSON.stringify(r)).toBeLessThanOrEqual(0.5);
    });
});
