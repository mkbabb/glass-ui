// The critic's attack cells, round 1. Run on each branch of the critic's tree; not a patch.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, effectScope, nextTick, ref } from "vue";

vi.mock("@glass/composables/motion/spring/exitClock", async (importOriginal) => {
    const real = await importOriginal<typeof import("@glass/composables/motion/spring/exitClock")>();
    return { ...real, readExitClock: () => ({ ms: 80, ease: (k: number) => k }) };
});

import { useSheetDetents } from "@glass/components/sheet/detents/use";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
afterEach(() => {
    document.body.innerHTML = "";
});

async function engine(rest: number) {
    const open = ref(false);
    const scope = effectScope();
    const api = scope.run(() =>
        useSheetDetents({
            open,
            side: () => "bottom",
            ladder: () => [0.55, 1],
            detent: ref<number | null>(rest),
            requestClose: () => {},
        }),
    )!;
    const host = document.createElement("div");
    const body = document.createElement("div");
    host.append(body);
    document.body.append(host);
    host.addEventListener("pointerdown", api.onPointerdown);
    open.value = true;
    await wait(700);
    const point = (type: string, x: number, y: number, buttons = 1) =>
        body.dispatchEvent(
            new PointerEvent(type, { pointerId: 1, button: 0, buttons, clientX: x, clientY: y, bubbles: true }),
        );
    return { api, scope, point };
}

describe("D15 edge: a body drag whose first sample leans across", () => {
    for (const [name, first] of [
        ["one pixel across, none along", [101, 500]],
        ["one pixel across, one along (a tie)", [101, 499]],
        ["two across, one along", [102, 499]],
    ] as const) {
        it(`rising below the top rung, first move ${name}, then 60 px straight up, drags the sheet`, async () => {
            const { api, scope, point } = await engine(0.55);
            const t0 = api.t.value;
            point("pointerdown", 100, 500);
            point("pointermove", first[0], first[1]);
            for (const y of [490, 470, 440]) point("pointermove", first[0], y);
            await nextTick();
            const read = [api.dragging.value, api.t.value > t0];
            point("pointerup", first[0], 440, 0);
            scope.stop();
            expect(read).toEqual([true, true]);
        });
        it(`falling at the top rung, first move ${name} (mirrored), then 60 px straight down, drags the sheet`, async () => {
            const { api, scope, point } = await engine(1);
            point("pointerdown", 100, 300);
            point("pointermove", first[0], 300 + (500 - first[1]));
            for (const y of [310, 330, 360]) point("pointermove", first[0], y);
            await nextTick();
            const read = [api.dragging.value, api.t.value < 1];
            point("pointerup", first[0], 360, 0);
            scope.stop();
            expect(read).toEqual([true, true]);
        });
    }
});

describe("off-scrim edge: a Dialog with motion off", () => {
    it("shows its scrim whole with no fade, as the sheet's does on the cure", async () => {
        const open = ref(false);
        const Harness = defineComponent({
            components: { Dialog, DialogContent, DialogTitle },
            setup: () => ({ open }),
            template: `<Dialog :open="open"><DialogContent motion="off"><DialogTitle>T</DialogTitle></DialogContent></Dialog>`,
        });
        const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
        open.value = true;
        await nextTick();
        await nextTick();
        const scrim = document.querySelector<HTMLElement>('[data-slot="modal-scrim"]');
        expect(scrim).not.toBeNull();
        const read = [scrim!.classList.contains("sheet-animate"), scrim!.style.opacity];
        wrapper.unmount();
        expect(read).toEqual([false, "1"]);
    });
});
