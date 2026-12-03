import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref, type Ref } from "vue";

import { useHeldLeaveFinished } from "@glass/components/_shared/overlay/held-leave";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

// A surface whose leave a spring carries announces the end of its leave when the content
// stops being present, not when reka's Presence reports one: from reka-ui 2.11 Presence
// reports it at the logical close, with the plate still at full light.
function mountSurface(open: Ref<boolean>, held: Ref<boolean>) {
    const heard: string[] = [];
    const shown = ref(true);
    const Surface = defineComponent({
        setup() {
            const plate = ref<HTMLElement | null>(null);
            useHeldLeaveFinished({
                kind: "sheet",
                open: () => open.value,
                present: () => open.value || held.value,
                element: () => plate.value,
                emit: () => heard.push("emit"),
            });
            return () => h("div", { ref: plate, "data-plate": "" });
        },
    });
    // The page removes the surface with a `v-if`, as a site does.
    const Page = defineComponent({
        setup: () => () => h("main", shown.value ? [h(Surface)] : []),
    });
    const wrapper = mount(Page, { attachTo: document.body });
    wrapper.element.addEventListener("leave-finished", (event) =>
        heard.push(`event:${(event as CustomEvent).detail.kind}`),
    );
    return { wrapper, heard, shown };
}

// Round-7 critic: the landing cell waits 600 ms before its close. Here the close comes 0 to
// 250 ms after the open; a document listener set before the close hears every event, so an
// event sent before the lookup is not missed. Each case unmounts in finally.
describe("the key cell's settle wait", () => {
    it.each([
        ["dialog", 0], ["dialog", 30], ["dialog", 100], ["dialog", 250],
        ["sheet", 0], ["sheet", 30], ["sheet", 100], ["sheet", 250],
    ] as const)("the %s closed %i ms after the open", async (slot, ms) => {
        const open = ref(true);
        const Content = slot === "dialog" ? DialogContent : SheetContent;
        const Page = defineComponent({
            setup: () => () =>
                h(Dialog, { open: open.value }, () =>
                    h(Content, () => [h(DialogTitle, () => "T"), h(DialogDescription, () => "D")]),
                ),
        });
        const heard: { slot: string | null; keyed: boolean }[] = [];
        const hear = (e: Event) => {
            const t = e.target as Element;
            heard.push({ slot: t.getAttribute("data-slot"), keyed: t.hasAttribute("data-leave-key") });
        };
        document.addEventListener("leave-finished", hear, true);
        const wrapper = mount(Page, { attachTo: document.body, global: { stubs: { teleport: false } } });
        try {
            await new Promise((settled) => setTimeout(settled, ms));
            open.value = false;
            await nextTick();
            const leaving = document.querySelector('[data-leave-key][data-state="closed"]');
            const found = leaving?.getAttribute("data-slot") ?? (heard[0]?.keyed ? `${heard[0].slot} (already left)` : null);
            for (let i = 0; i < 100 && !heard.length; i++) await new Promise((r) => setTimeout(r, 20));
            expect({ found, heard }).toEqual({
                found: expect.stringMatching(new RegExp(`^${slot}-content`)),
                heard: [{ slot: `${slot}-content`, keyed: true }],
            });
        } finally {
            wrapper.unmount();
            document.removeEventListener("leave-finished", hear, true);
        }
    });
});
