// A trigger asks the browser whether it can grow, since a media query of the site's can change
// that as the window's size does. Each trigger asks once a resize, and none asks after it has
// left the page. happy-dom has no `computedStyleMap`, so the test stands one in and counts it.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it } from "vitest";
import { defineComponent, nextTick } from "vue";

import Select from "@glass/components/select/Select.vue";
import SelectTrigger from "@glass/components/select/SelectTrigger.vue";
import SelectValue from "@glass/components/select/SelectValue.vue";

let asked: Element[] = [];
let least = "fit-content";
beforeEach(() => {
    asked = [];
    least = "fit-content";
    Object.defineProperty(HTMLElement.prototype, "computedStyleMap", {
        configurable: true,
        value(this: Element) {
            asked.push(this);
            return new Map([["min-height", least], ["height", "40px"], ["max-height", "none"]]);
        },
    });
});
afterEach(() => {
    delete (HTMLElement.prototype as { computedStyleMap?: unknown }).computedStyleMap;
});

it("asks once a resize for each trigger, and stops when the triggers leave", async () => {
    const Host = defineComponent({
        components: { Select, SelectTrigger, SelectValue },
        template: `<div><Select v-for="n in 30" :key="n"><SelectTrigger><SelectValue placeholder="Pick" /></SelectTrigger></Select></div>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    const triggers = wrapper.findAll('[data-slot="select-trigger"]');
    const oneLine = () => triggers.filter((t) => t.classes().includes("[&>span]:line-clamp-1")).length;
    expect(triggers).toHaveLength(30);
    expect(oneLine()).toBe(0);

    asked = [];
    least = "44px";
    window.dispatchEvent(new Event("resize"));
    await nextTick();
    expect(asked).toHaveLength(30);
    expect(new Set(asked).size).toBe(30);
    expect(oneLine()).toBe(30);

    wrapper.unmount();
    asked = [];
    window.dispatchEvent(new Event("resize"));
    expect(asked).toHaveLength(0);
});
