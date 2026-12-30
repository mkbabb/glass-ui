// A site's scoped rule on the class it gives a CollapsibleContent: does it reach the element that wears the class?
import { mount, flushPromises } from "@vue/test-utils";
import { expect, it } from "vitest";
import Site from "./Site.vue";
it("a scoped class on CollapsibleContent matches", async () => {
    const w = mount(Site, { attachTo: document.body });
    await flushPromises();
    const el = document.querySelector(".mine")!;
    console.log(el.outerHTML.slice(0, 300), "\nregion:", document.querySelector('[data-slot="collapsible-content"]')!.outerHTML.slice(0, 260));
    expect(el.getAttributeNames().some((n) => n.startsWith("data-v-"))).toBe(true);
    w.unmount();
});
