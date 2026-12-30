// The box that wears the class carries every scope Vue puts on the region: v-if, a comment beside the root, KeepAlive, Transition, Suspense, async, slots.
import { flushPromises, mount } from "@vue/test-utils";
import { expect, it } from "vitest";
import { nextTick } from "vue";
import Host from "./Host.vue";
it("the box and the region carry the same scopes", async () => {
    const w = mount(Host, { attachTo: document.body, global: { stubs: { transition: false } } });
    (w.vm as unknown as { show: boolean }).show = true; await nextTick(); await flushPromises(); await new Promise((r) => setTimeout(r, 200)); await flushPromises();
    const s = (e: Element) => e.getAttributeNames().filter((n) => n.startsWith("data-v-")).sort().join(" ");
    const out: string[] = []; let bad = 0;
    for (const b of document.querySelectorAll(".disclosure-content-body")) { const same = s(b) === s(b.parentElement!); if (!same) bad++; out.push(`${same ? "same" : "DIFF"} ${b.className} | body ${s(b)} | region ${s(b.parentElement!)}`); }
    console.log(out.join("\n")); expect(out.length).toBe(10); expect(bad).toBe(0);
});
