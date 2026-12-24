// A part takes the direction of the place it is mounted in, and follows it when it turns.
import { afterEach, describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { useDirection } from "@glass/composables/dom/useDirection";
import { Accordion } from "@glass/components/accordion";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";

const tick = async () => {
    await new Promise((r) => setTimeout(r, 0));
    await nextTick();
};
const Part = defineComponent({
    setup() {
        const direction = useDirection();
        // It writes its own `dir`, as reka's roots do, and must not read that back.
        return () => h("p", { dir: direction.value }, direction.value);
    },
});

afterEach(() => {
    document.documentElement.removeAttribute("dir");
    document.body.innerHTML = "";
});

function island(dir: string): HTMLElement {
    const el = document.createElement("div");
    el.setAttribute("dir", dir);
    el.style.direction = dir; // happy-dom maps no `dir` attribute onto `direction`
    document.body.append(el);
    return el;
}

describe("useDirection", () => {
    it("reads the place it is mounted in, once it is mounted", async () => {
        const wrapper = mount(Part, { attachTo: island("rtl") });
        await nextTick();
        expect(wrapper.text()).toBe("rtl");
        wrapper.unmount();
    });

    it("turns when a `dir` above it changes", async () => {
        const at = island("ltr");
        const wrapper = mount(Part, { attachTo: at });
        await nextTick();
        expect(wrapper.text()).toBe("ltr");
        at.style.direction = "rtl";
        at.setAttribute("dir", "rtl");
        await tick();
        expect(wrapper.text()).toBe("rtl");
        wrapper.unmount();
    });

    it("gives way to the `dir` a site passes", async () => {
        const slots = { default: () => h(RadioGroupItem, { value: "a" }) };
        const at = island("rtl");
        const own = mount(RadioGroup, { props: { dir: "ltr" }, slots, attachTo: at });
        const page = mount(RadioGroup, { slots, attachTo: at });
        await nextTick();
        expect(own.attributes("dir")).toBe("ltr");
        expect(page.attributes("dir")).toBe("rtl");
        own.unmount();
        page.unmount();
    });

    it("gives way to it on an Accordion too, which takes it as an attribute", async () => {
        const own = mount(Accordion, { props: { type: "single" }, attrs: { dir: "rtl" }, attachTo: island("ltr") });
        const page = mount(Accordion, { props: { type: "single" }, attachTo: island("rtl") });
        // With none passed it writes none, and lays out as the page does.
        await nextTick();
        expect(own.attributes("dir")).toBe("rtl");
        expect(page.attributes("dir")).toBeUndefined();
        own.unmount();
        page.unmount();
    });
});
