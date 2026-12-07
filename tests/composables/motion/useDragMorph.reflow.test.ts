// A fling whose strip reflows (the base and every snap target move together by 2 px, and
// no one chose anything) still commits the fling's own choice.
import { effectScope, nextTick, ref } from "vue";
import { describe, expect, it, vi } from "vitest";
import { useDragMorph } from "@glass/composables/motion/morph/useDragMorph";

const REST_LEFT = 541;
const WIDTH = 190;
const CENTERS = { a: 636, b: 826, c: 1016 };

describe("useDragMorph: a reflow during a fling", () => {
    it("is not taken for the owner's choice", async () => {
        const shift = { by: 0 };
        const el = document.createElement("div");
        document.body.appendChild(el);
        el.getBoundingClientRect = () => {
            const left = REST_LEFT + shift.by;
            return {
                left,
                top: 0,
                width: WIDTH,
                height: 34,
                right: left + WIDTH,
                bottom: 34,
                x: left,
                y: 0,
                toJSON: () => ({}),
            } as DOMRect;
        };
        const onSnap = vi.fn();
        const scope = effectScope();
        scope.run(() =>
            useDragMorph<string>({
                handle: ref(el),
                axis: "x",
                // Live targets, as both glass consumers measure them: a reflow moves them too.
                snapTargets: () =>
                    (["a", "b", "c"] as const).map((v) => ({
                        value: v,
                        center: CENTERS[v] + shift.by,
                    })),
                onSnap,
            }),
        );
        const ev = (type: string, clientX: number) =>
            new PointerEvent(type, { bubbles: true, clientX, clientY: 17, pointerId: 1 });
        el.dispatchEvent(ev("pointerdown", CENTERS.a));
        el.dispatchEvent(ev("pointermove", CENTERS.a + 120));
        el.dispatchEvent(ev("pointerup", CENTERS.a + 120));
        await new Promise((r) => setTimeout(r, 40));
        shift.by = 2;
        await new Promise((r) => setTimeout(r, 1500));
        await nextTick();
        expect(onSnap).toHaveBeenCalledTimes(1);
        scope.stop();
        el.remove();
    });
});
