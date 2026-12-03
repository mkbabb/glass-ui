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

describe("useHeldLeaveFinished", () => {
    it("announces when the hold lets go, once, and ignores reka's after-leave", async () => {
        const open = ref(true);
        const held = ref(true);
        const { wrapper, heard } = mountSurface(open, held);

        open.value = false;
        await nextTick();
        document
            .querySelector("[data-plate]")!
            .dispatchEvent(new CustomEvent("after-leave", { bubbles: false }));
        expect(heard).toEqual([]);

        held.value = false;
        expect(heard).toEqual(["emit", "event:sheet"]);
        wrapper.unmount();
        expect(heard).toEqual(["emit", "event:sheet"]);
    });

    it("announces nothing when the surface reopens before the hold lets go", async () => {
        const open = ref(true);
        const held = ref(true);
        const { wrapper, heard } = mountSurface(open, held);

        open.value = false;
        await nextTick();
        open.value = true;
        held.value = false;
        await nextTick();
        expect(heard).toEqual([]);
        wrapper.unmount();
    });

    it("announces at an unmount that cuts the leave short", async () => {
        const open = ref(true);
        const held = ref(true);
        const { wrapper, heard, shown } = mountSurface(open, held);

        open.value = false;
        await nextTick();
        shown.value = false;
        await nextTick();
        expect(heard).toEqual(["emit", "event:sheet"]);
        wrapper.unmount();
    });

    // A site finds a leaving surface by its key and its closed state, as atlas's route wait
    // and keyframes' scene swap do, then waits for its `leave-finished`.
    it.each(["dialog", "sheet"])("keys the %s's content through its leave", async (slot) => {
        const open = ref(true);
        const Content = slot === "dialog" ? DialogContent : SheetContent;
        const Page = defineComponent({
            setup: () => () =>
                h(Dialog, { open: open.value }, () =>
                    h(Content, () => [h(DialogTitle, () => "T"), h(DialogDescription, () => "D")]),
                ),
        });
        const wrapper = mount(Page, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        // The entrance settles, so the spring holds the exit.
        await new Promise((settled) => setTimeout(settled, 600));
        open.value = false;
        await nextTick();
        const leaving = document.querySelector('[data-leave-key][data-state="closed"]');
        expect(leaving?.getAttribute("data-slot")).toBe(`${slot}-content`);
        await new Promise((left) => leaving!.addEventListener("leave-finished", left));
        wrapper.unmount();
    });
});
