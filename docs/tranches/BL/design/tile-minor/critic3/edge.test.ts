// Copy under tests/ to run. The held label under a server render, KeepAlive and a changing component; the keys with a kept-alive list.
import { mount } from "@vue/test-utils"; import { createSSRApp, defineComponent, Fragment, h, KeepAlive, nextTick, ref } from "vue"; import { renderToString } from "vue/server-renderer"; import { expect, it, vi } from "vitest";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
const labels: Record<string, () => any> = { text: () => "Yes", mixed: () => [3, " guests"], frag: () => h(Fragment, null, [null, "Yes", h("svg"), "No"]), el: () => h("b", "Yes") };
for (const [n, label] of Object.entries(labels)) it(`hydrates ${n}`, async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {}); const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const App = { render: () => h(ToggleGroup, { type: "single", shape: "line" }, () => h(ToggleGroupItem, { value: "a" }, label)) };
    const host = document.createElement("div"); host.innerHTML = await renderToString(createSSRApp(App)); const before = host.textContent;
    const app = createSSRApp(App); app.mount(host); await nextTick();
    expect(host.textContent).toBe(before); expect([...warn.mock.calls, ...err.mock.calls].flat().filter((s) => /ydrat/.test(String(s)))).toEqual([]); app.unmount(); warn.mockRestore(); err.mockRestore();
});
it("a template's static, hoisted text survives many redraws and a change of shape", async () => {
    const n = ref(0), shape = ref<any>("line");
    const w = mount(defineComponent({ components: { ToggleGroup, ToggleGroupItem }, setup: () => ({ n, shape }), template: '<ToggleGroup type="single" :shape="shape"><ToggleGroupItem v-for="k in 3" :key="k" :value="k"><svg v-if="n % 2" /> Fixed <i>x</i> {{ n }}</ToggleGroupItem></ToggleGroup>' }));
    for (let i = 1; i < 6; i++) { n.value = i; await nextTick(); expect(w.findAll("button").map((b) => b.text().replace(/\s+/g, " "))).toEqual(Array(3).fill(`Fixed x ${i}`)); }
    for (const s of ["cell", undefined, "line"]) { shape.value = s; await nextTick(); expect(w.get("button").text().replace(/\s+/g, " ")).toBe("Fixed x 5"); }
});
it("keys after a kept-alive group returns reordered", async () => {
    const show = ref(true), list = ref(["a", "b", "c"]), v = ref<any>("a");
    const G = defineComponent(() => () => h(ToggleGroup, { type: "single", shape: "cell", modelValue: v.value, "onUpdate:modelValue": (x: any) => (v.value = x) }, () => list.value.map((k) => h(ToggleGroupItem, { key: k, value: k }, () => k))));
    const w = mount({ render: () => h(KeepAlive, null, () => (show.value ? h(G) : h("p"))) }, { attachTo: document.body });
    show.value = false; await nextTick(); list.value = ["c", "a", "b"]; await nextTick(); show.value = true; await nextTick();
    const b = w.findAll("button"); (b[0].element as HTMLElement).focus(); await b[0].trigger("keydown", { key: "ArrowRight" }); expect(v.value).toBe("a"); w.unmount();
});
