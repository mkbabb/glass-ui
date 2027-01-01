// A fling to 0 that the host refuses: the sheet goes back to the rung it left. Under Reduce
// Motion it never moves while it shows: it fades out where the finger let it go, takes its
// rung while it shows nothing, and fades back in there.
import { afterEach, describe, expect, it, vi } from "vitest";
import { effectScope, nextTick, ref, watch } from "vue";

vi.mock("@glass/composables/motion/spring/exitClock", async (importOriginal) => {
    const real = await importOriginal<typeof import("@glass/composables/motion/spring/exitClock")>();
    return { ...real, readExitClock: () => ({ ms: 80, ease: (k: number) => k }) };
});

import { useSheetSlide } from "@glass/components/sheet/detents/use";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
});

function reduce() {
    vi.stubGlobal("matchMedia", (query: string) => ({
        matches: query.includes("reduce"),
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
    }));
}

async function flingRefused() {
    const open = ref(false);
    const detent = ref<number | null>(0.55);
    const asks: boolean[] = [];
    const scope = effectScope();
    const api = scope.run(() =>
        useSheetSlide({
            open,
            side: () => "bottom",
            ladder: () => [0.55, 1],
            detent,
            requestClose: () => asks.push(false),
        }, null),
    )!;
    const host = document.createElement("div");
    const handle = document.createElement("div");
    handle.dataset.slot = "sheet-detent-handle";
    host.append(handle);
    document.body.append(host);
    host.addEventListener("pointerdown", api.onPointerdown);
    const seen: { t: number; o: number }[] = [];
    scope.run(() =>
        watch([api.t, api.opacity], ([t, o]) => seen.push({ t, o: o ?? 1 }), { flush: "sync" }),
    );
    open.value = true;
    await wait(250);
    const rested = api.t.value;
    seen.length = 0;
    const at = (type: string, y: number) =>
        handle.dispatchEvent(new PointerEvent(type, { pointerId: 1, button: 0, clientX: 100, clientY: y, bubbles: true }));
    at("pointerdown", 400);
    for (let y = 420; y <= 1000; y += 60) at("pointermove", y);
    at("pointerup", 1000);
    await nextTick();
    await wait(400);
    const end = { t: api.t.value, o: api.opacity.value ?? 1, open: open.value, present: api.present.value };
    scope.stop();
    return { rested, seen, end, asks };
}

describe("a refused fling to 0", () => {
    it("under Reduce Motion, fades out where it was let go and in on its rung, never moving while it shows", async () => {
        reduce();
        const { rested, seen, end, asks } = await flingRefused();
        expect(rested).toBeCloseTo(0.55, 3);
        expect(asks, "the host was asked once").toEqual([false]);
        expect(end, "open, back on its rung, shown").toEqual({ t: 0.55, o: 1, open: true, present: true });
        // The drag moves the box while it shows; after the release, any move is made unseen.
        const release = seen.findIndex((s, i) => i > 0 && s.o < 1);
        expect(release, "it fades").toBeGreaterThan(0);
        for (let i = release + 1; i < seen.length; i++)
            if (Math.abs(seen[i]!.t - seen[i - 1]!.t) > 1e-3)
                expect(seen[i]!.o, `moved ${JSON.stringify(seen.slice(i - 1, i + 1))} while it showed`).toBeLessThanOrEqual(0.001);
        expect(Math.min(...seen.slice(release).map((s) => s.o)), "wholly out before it moves").toBeLessThanOrEqual(0.001);
    });
});
