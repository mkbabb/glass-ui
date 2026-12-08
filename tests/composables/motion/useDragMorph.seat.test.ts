// The release seat. A dragged surface stays where it lands until its owner's model moves
// its base there, whether the owner writes at once or late; an owner that declines gets
// the surface back on the spring. The surface keeps the opacity its owner writes.
import { effectScope, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useDragMorph } from "@glass/composables/motion/morph/useDragMorph";

const REST_LEFT = 541;
const WIDTH = 190;
const CENTERS = { a: 636, b: 826, c: 1016 };

function fixture(answer: (value: string, base: { by: number }) => void) {
    const base = { by: 0 };
    const el = document.createElement("div");
    document.body.appendChild(el);
    // The owner's own paint, as the selection indicator writes it.
    el.style.opacity = "1";
    el.getBoundingClientRect = () => {
        const left = REST_LEFT + base.by;
        return { left, top: 0, width: WIDTH, height: 34, right: left + WIDTH, bottom: 34, x: left, y: 0, toJSON: () => ({}) } as DOMRect;
    };
    const onSnap = vi.fn((value: string) => answer(value, base));
    const scope = effectScope();
    scope.run(() =>
        useDragMorph<string>({
            handle: ref(el),
            axis: "x",
            snapTargets: () => [
                { value: "a", center: CENTERS.a },
                { value: "b", center: CENTERS.b },
                { value: "c", center: CENTERS.c },
            ],
            onSnap,
        }),
    );
    return { el, base, onSnap, stop: () => scope.stop() };
}

const event = (type: string, clientX: number) =>
    new PointerEvent(type, { bubbles: true, clientX, clientY: 17, pointerId: 1 });

const wait = async (ms: number) => {
    await new Promise((r) => setTimeout(r, ms));
    await nextTick();
};

const translateX = (el: HTMLElement) => {
    const m = /translate\((-?[\d.]+)px/.exec(el.style.transform);
    return m ? Number(m[1]) : 0;
};

// A drag from the first centre to the second, let go at rest there.
async function dragToB(el: HTMLElement) {
    el.dispatchEvent(event("pointerdown", CENTERS.a));
    el.dispatchEvent(event("pointermove", CENTERS.b));
    await wait(400);
    el.dispatchEvent(event("pointerup", CENTERS.b));
    await wait(100);
}

afterEach(() => {
    document.body.innerHTML = "";
});

describe("useDragMorph: the release seat", () => {
    it("seats the surface on an owner that writes at once, and keeps its opacity", async () => {
        const { el, onSnap, stop } = fixture((_, base) => (base.by = CENTERS.b - CENTERS.a));
        await dragToB(el);
        await wait(100);
        expect(onSnap.mock.calls).toEqual([["b"]]);
        expect(el.style.transform).toBe("");
        expect(el.style.opacity).toBe("1");
        stop();
    });

    it("holds the surface where it landed until a late owner moves its base there", async () => {
        const { el, base, onSnap, stop } = fixture(() => {});
        await dragToB(el);
        expect(onSnap.mock.calls).toEqual([["b"]]);
        // The owner has not answered: the surface stays on the second centre.
        expect(translateX(el)).toBeCloseTo(CENTERS.b - CENTERS.a, 0);
        await wait(150);
        expect(translateX(el)).toBeCloseTo(CENTERS.b - CENTERS.a, 0);
        base.by = CENTERS.b - CENTERS.a;
        await wait(100);
        expect(el.style.transform).toBe("");
        expect(el.style.opacity).toBe("1");
        stop();
    });

    it("takes the surface back on the spring when the owner declines", async () => {
        const { el, onSnap, stop } = fixture(() => {});
        await dragToB(el);
        expect(onSnap.mock.calls).toEqual([["b"]]);
        await wait(200);
        expect(translateX(el)).toBeCloseTo(CENTERS.b - CENTERS.a, 0);
        await wait(1200);
        expect(el.style.transform).toBe("");
        expect(onSnap.mock.calls).toEqual([["b"]]);
        stop();
    });

    it("lets an owner's choice made while the surface still travels win over the drag's", async () => {
        const { el, base, onSnap, stop } = fixture(() => {});
        el.dispatchEvent(event("pointerdown", CENTERS.a));
        el.dispatchEvent(event("pointermove", CENTERS.a + 120));
        el.dispatchEvent(event("pointerup", CENTERS.a + 120));
        await wait(40);
        // A click on the third option: the owner's model moves the base there.
        base.by = CENTERS.c - CENTERS.a;
        await wait(1500);
        expect(onSnap).not.toHaveBeenCalled();
        expect(el.style.transform).toBe("");
        stop();
    });
});
