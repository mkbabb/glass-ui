// A modal detented sheet whose host lowers its lowest rung while the sheet leaves, opened
// again before it has gone: it comes to rest at the new lowest rung with the dim at the law,
// and, brought to 0 while it stays open, at 0.28. Read through the sheet with its engine
// stood in by refs, its floor at 0 (the floor itself is read in sheet-travel.test.ts).
import { mount } from "@vue/test-utils";
import { computed, defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";

import * as detentsModule from "@glass/components/sheet/detents/use";
import { SheetContent } from "@glass/components/sheet";
import { Dialog, DialogDescription, DialogTitle } from "@glass/components/dialog";

const LAW = (t: number) => 0.28 + 0.44 * t;
const scrim = () => document.querySelector(".bg-overlay-scrim") as HTMLElement | null;

describe("a lowest rung lowered while the sheet leaves, then opened again mid-exit", () => {
    let done = () => {};
    afterEach(() => {
        done();
        done = () => {};
    });

    async function mountSheet(first: number, side: "bottom" | "right") {
        const t = ref(0);
        const stand = {
            t,
            size: computed(() => t.value),
            opacity: ref<number | null>(null),
            floor: ref(0),
            present: ref(true),
            dragging: ref(false),
            snapTo: () => {},
            onPointerdown: () => {},
            slides: () => false,
            drop: () => {},
        };
        const spy = vi.spyOn(detentsModule, "useSheetSlide").mockReturnValue(stand);
        const open = ref(false);
        const lowest = ref(first);
        const Host = defineComponent({
            setup() {
                return () =>
                    h(Dialog, { open: open.value }, () => [
                        h(SheetContent, { side, detents: [lowest.value, 1] }, () => [
                            h(DialogTitle, { class: "sr-only" }, () => "Sheet"),
                            h(DialogDescription, { class: "sr-only" }, () => "Floor fixture."),
                        ]),
                    ]);
            },
        });
        const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
        const at = async (next: number) => {
            t.value = next;
            await nextTick();
            await nextTick();
        };
        const dim = () => Number(scrim()?.style.opacity ?? NaN);
        done = () => {
            wrapper.unmount();
            spy.mockRestore();
        };
        return { open, at, dim, lowest };
    }

    for (const side of ["bottom", "right"] as const)
        it(`rests at the law at its new lowest rung (${side})`, async () => {
            const { open, at, dim, lowest } = await mountSheet(0.55, side);
            open.value = true;
            await at(0);
            await at(0.3);
            await at(0.55);
            // At rest at its lowest rung: the law.
            expect(dim()).toBeCloseTo(LAW(0.55), 6);
            // The close from rest, and the host lowers the ladder as it leaves.
            open.value = false;
            await nextTick();
            await at(0.45);
            lowest.value = 0.3;
            await nextTick();
            await nextTick();
            await at(0.4);
            // Opened again before it has gone; it comes to rest at the new lowest rung.
            open.value = true;
            await nextTick();
            await at(0.35);
            await at(0.3);
            // Let anything still moving run out.
            const end = performance.now() + 1500;
            while (performance.now() < end) await new Promise((r) => setTimeout(r, 16));
            await at(0.3);
            const rest = dim();
            // Then brought to 0 while it stays open (a release its host refuses).
            await at(0);
            expect(rest).toBeCloseTo(LAW(0.3), 3);
            expect(dim()).toBeCloseTo(0.28, 3);
        });
});
