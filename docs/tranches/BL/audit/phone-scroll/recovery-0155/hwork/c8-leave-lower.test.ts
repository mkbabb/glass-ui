// The round-8 critic's read: a modal detented sheet whose host lowers its lowest rung while the
// sheet leaves, and opens it again before it has gone, read through the sheet with its engine
// stood in by refs, as the patch's own floor tests are. Copied into a scratch copy of a tree's
// tests/ and run there; never part of the patch. On 11.1.1 the dim at rest is the law; the
// test asks the same of the cure once the sheet rests at its new lowest rung, and, brought to 0
// while it stays open, the law's 0.28 with no slide past the edge, as on 11.1.1.
import { mount } from "@vue/test-utils";
import { computed, defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";

import * as detentsModule from "@glass/components/sheet/detents/use";
import { SheetContent } from "@glass/components/sheet";
import { Dialog, DialogDescription, DialogTitle } from "@glass/components/dialog";

const LAW = (t: number) => 0.28 + 0.44 * t;
const scrim = () => document.querySelector(".bg-overlay-scrim") as HTMLElement | null;
const content = () => document.querySelector('[data-slot="sheet-content"]') as HTMLElement | null;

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
            present: ref(true),
            dragging: ref(false),
            snapTo: () => {},
            onPointerdown: () => {},
        };
        const spy = vi.spyOn(detentsModule, "useSheetDetents").mockReturnValue(stand);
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
        const past = () => content()?.hasAttribute("data-past-edge") ?? null;
        done = () => {
            wrapper.unmount();
            spy.mockRestore();
        };
        return { open, at, dim, past, lowest };
    }

    for (const side of ["bottom", "right"] as const)
        it(`rests at the law at its new lowest rung (${side})`, async () => {
            const { open, at, dim, past, lowest } = await mountSheet(0.55, side);
            open.value = true;
            await at(0);
            await at(0.3);
            await at(0.55);
            // At rest at its lowest rung: the law, and no slide past the edge.
            expect(dim()).toBeCloseTo(LAW(0.55), 6);
            expect(past()).toBe(false);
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
            // Let any travel of the floor run out.
            const end = performance.now() + 1500;
            while (performance.now() < end) await new Promise((r) => setTimeout(r, 16));
            await at(0.3);
            const rest = { dim: dim(), past: past() };
            // Then brought to 0 while it stays open (a release its host refuses): on 11.1.1
            // the law's 0.28 and, on a side sheet, its 42 px strip.
            await at(0);
            const down = { dim: dim(), past: past() };
            console.log(
                `[c8] ${side}: dim at rest ${rest.dim.toFixed(3)} (law ${LAW(0.3).toFixed(3)}), past-edge ${rest.past}; ` +
                    `brought to 0 while open: dim ${down.dim.toFixed(3)}, past-edge ${down.past}`,
            );
            expect(rest.dim).toBeCloseTo(LAW(0.3), 3);
            expect(rest.past).toBe(false);
            expect(down.dim).toBeCloseTo(0.28, 3);
            expect(down.past).toBe(false);
        });
});
