// The round-7 critic's read: a modal detented sheet whose host changes its lowest rung
// while the sheet rises, as Home Assistant's phone sheet does when its body's height is
// measured (`fit`), read through the sheet with its engine stood in by refs. Copied into a
// scratch tree's tests/ and run there; never part of the patch.
import { mount } from "@vue/test-utils";
import { computed, defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { writeFileSync } from "node:fs";

import * as detentsModule from "@glass/components/sheet/detents/use";
import { SheetContent } from "@glass/components/sheet";
import { Dialog, DialogDescription, DialogTitle } from "@glass/components/dialog";

const scrim = () => document.querySelector(".bg-overlay-scrim") as HTMLElement | null;

describe("a lowest rung that moves while the sheet rises", () => {
    let done = () => {};
    afterEach(() => {
        done();
        done = () => {};
    });

    async function mountRefit(first: number) {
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
                    h(Dialog, { open: open.value, modal: true }, () => [
                        h(
                            SheetContent,
                            { class: "test-sheet", side: "bottom", detents: [lowest.value, 1] },
                            () => [
                                h(DialogTitle, { class: "sr-only" }, () => "Sheet"),
                                h(DialogDescription, { class: "sr-only" }, () => "Refit fixture."),
                            ],
                        ),
                    ]);
            },
        });
        const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
        const settle = async () => {
            await nextTick();
            await nextTick();
        };
        done = () => {
            wrapper.unmount();
            spy.mockRestore();
        };
        return { open, t, lowest, settle, dim: () => Number(scrim()!.style.opacity) };
    }

    it("reads the dim before and after the rung moves at the same scalar", async () => {
        const rows: string[] = [];
        for (const [from, to, at] of [
            [0.55, 0.3, 0.3],
            [0.55, 0.3, 0.2],
            [0.55, 0.35, 0.34],
            [0.35, 0.45, 0.3],
        ] as const) {
            const { open, t, lowest, settle, dim } = await mountRefit(from);
            open.value = true;
            t.value = 0;
            await settle();
            t.value = at;
            await settle();
            const before = dim();
            lowest.value = to;
            await settle();
            const after = dim();
            rows.push(`lowest ${from} -> ${to} at t=${at}: ${before.toFixed(3)} -> ${after.toFixed(3)} (step ${(after - before).toFixed(3)})`);
            done();
            done = () => {};
        }
        if (process.env.Q7_OUT) writeFileSync(process.env.Q7_OUT, rows.join("\n") + "\n");
        expect(rows).toHaveLength(4);
    });
});
