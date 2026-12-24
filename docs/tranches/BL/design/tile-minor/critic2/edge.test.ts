// Copy under tests/ to run. A label in a render function's fragment, and a reorder inside a TransitionGroup.
import { mount } from "@vue/test-utils"; import { Fragment, h, nextTick, ref, TransitionGroup } from "vue"; import { expect, it } from "vitest";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
for (const shape of [undefined, "line"] as const) it(`a fragment with an empty child, shape ${shape}`, () => {
    const w = mount({ render: () => h(ToggleGroup, { type: "single", shape }, () => h(ToggleGroupItem, { value: "a" }, () => h(Fragment, null, [null, "Yes"]))) });
    expect(w.text()).toBe("Yes");
});
it("text in a render function's fragment is held", () => {
    const w = mount({ render: () => h(ToggleGroup, { type: "single", shape: "line" }, () => h(ToggleGroupItem, { value: "a" }, () => h(Fragment, null, ["Yes"]))) });
    expect(w.find("button span").exists()).toBe(true);
});
it("the arrows follow a reorder in a TransitionGroup", async () => {
    const list = ref(["a", "b", "c"]), v = ref("a");
    const w = mount({ render: () => h(ToggleGroup, { type: "single", modelValue: v.value, "onUpdate:modelValue": (x: any) => (v.value = x) }, () => h(TransitionGroup, { tag: "div" }, () => list.value.map((k) => h(ToggleGroupItem, { key: k, value: k }, () => k)))) }, { attachTo: document.body, global: { stubs: { "transition-group": false } } });
    list.value = ["b", "a", "c"]; await nextTick(); await nextTick();
    expect(w.text()).toBe("bac");
    const b = w.findAll("button")[0]; (b.element as HTMLElement).focus(); await b.trigger("keydown", { key: "ArrowRight" });
    expect(v.value === "a" ? document.activeElement?.textContent : v.value).toBe("a");
});
