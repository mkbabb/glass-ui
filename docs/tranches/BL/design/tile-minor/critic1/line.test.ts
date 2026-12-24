import { defineComponent, h, nextTick, ref } from "vue";
import { mount } from "@vue/test-utils";
import { expect, it } from "vitest";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
const mk = (shape: any, tpl?: string) => {
    const opts = ref([{ v: "a", l: "Yes" }, { v: "b", l: "No" }]);
    const w = mount(defineComponent({ components: { ToggleGroup, ToggleGroupItem }, setup: () => ({ opts, shape }),
        template: tpl ?? `<ToggleGroup type="single" :shape="shape"><ToggleGroupItem v-for="o in opts" :key="o.v" :value="o.v">{{ o.l }}</ToggleGroupItem></ToggleGroup>` }), { attachTo: document.body });
    return { w, opts };
};
const relabel = async (x: any) => { x.opts.value = [{ v: "a", l: "Oui" }, { v: "b", l: "Non" }]; await nextTick(); await nextTick(); return x.w.findAll("button").map((b: any) => b.text()); };
it("unset: a replaced option list relabels", async () => { expect(await relabel(mk(undefined))).toEqual(["Oui", "Non"]); });
it("cell: a replaced option list relabels", async () => { expect(await relabel(mk("cell"))).toEqual(["Oui", "Non"]); });
it("line: a replaced option list relabels", async () => { expect(await relabel(mk("line"))).toEqual(["Oui", "Non"]); });
it("line: span label relabels", async () => { expect(await relabel(mk("line", `<ToggleGroup type="single" shape="line"><ToggleGroupItem v-for="o in opts" :key="o.v" :value="o.v"><span>{{ o.l }}</span></ToggleGroupItem></ToggleGroup>`))).toEqual(["Oui", "Non"]); });
it("line: render function parent relabels", async () => {
    const l = ref("Yes");
    const w = mount(defineComponent({ setup: () => () => { const t = l.value; return h(ToggleGroup, { type: "single", shape: "line" }, { default: () => h(ToggleGroupItem, { value: "a" }, { default: () => t }) }); } }));
    l.value = "Oui"; await nextTick(); await nextTick(); expect(w.find("button").text()).toBe("Oui");
});
it("line: bare text through a template / forwarded slot gets its span", () => {
    const Wrap = defineComponent({ components: { ToggleGroupItem }, template: `<ToggleGroupItem value="w"><slot /></ToggleGroupItem>` });
    const w = mount(defineComponent({ components: { ToggleGroup, ToggleGroupItem, Wrap }, template: `<ToggleGroup type="single" shape="line"><Wrap>Forwarded</Wrap><ToggleGroupItem value="x"><template v-if="true">Templ {{ 1 }}</template></ToggleGroupItem></ToggleGroup>` }));
    expect(w.findAll("button").map((b) => b.findAll("span").length)).toEqual([1, 1]);
});
