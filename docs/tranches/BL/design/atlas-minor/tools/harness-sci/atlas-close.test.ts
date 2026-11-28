// The SCI critic's unit probe (not part of the patch): atlas's DataDialog structure. Its content
// sits under v-if="entry" and its `open` is `entry != null`, so the close clears both at once.
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, shallowRef, computed } from "vue";
import { describe, expect, it } from "vitest";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";

function host(hold: boolean) {
    const entry = shallowRef<{ id: string } | null>(null);
    const held = shallowRef<{ id: string } | null>(null);
    const btn = document.createElement("button");
    btn.getBoundingClientRect = () => new DOMRect(40, 60, 160, 40);
    document.body.appendChild(btn);
    const Host = defineComponent({
        setup() {
            const open = computed(() => entry.value != null);
            const shown = computed(() => (hold ? held.value : entry.value));
            return () =>
                h(Dialog, { open: open.value, origin: btn }, () =>
                    shown.value
                        ? [
                              h(
                                  DialogContent,
                                  {
                                      class: "atlas-plate",
                                      onLeaveFinished: () => {
                                          if (!entry.value) held.value = null;
                                      },
                                  },
                                  () => [
                                      h(DialogTitle, () => "The rows"),
                                      h(DialogDescription, { class: "sr-only" }, () => "Rows."),
                                  ],
                              ),
                          ]
                        : [],
                );
        },
    });
    const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
    return {
        wrapper,
        open: async () => {
            entry.value = { id: "fig-1" };
            held.value = entry.value;
            await nextTick();
            await nextTick();
        },
        close: async () => {
            entry.value = null; // what popstate does to atlas's ?browse=
            await nextTick();
        },
        cleanup: () => {
            wrapper.unmount();
            btn.remove();
        },
    };
}
const plate = () => document.querySelector(".atlas-plate") as HTMLElement | null;

describe("atlas's close structure", () => {
    it("v-if on the entry: the plate is gone in the close's own tick", async () => {
        const t = host(false);
        await t.open();
        expect(plate()).not.toBeNull();
        await t.close();
        expect(plate()).toBeNull();
        t.cleanup();
    });

    it("the entry held until leave-finished: the plate stays, closing and inert, after the close's tick", async () => {
        const t = host(true);
        await t.open();
        expect(plate()).not.toBeNull();
        await t.close();
        const p = plate();
        expect(p).not.toBeNull();
        expect(p!.hasAttribute("inert")).toBe(true);
        t.cleanup();
    });
});
