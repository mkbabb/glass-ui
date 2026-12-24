// Round 2's critic, unit cells. Copy into a tree's tests/ and run there.
import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Dialog, DialogContent, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { ExpandableContainer } from "@glass/components/expandable-container";
const M: VueWrapper[] = []; const U: (() => void)[] = [];
const put = (draw: any, to: Element = document.body) => { const w = mount(defineComponent(() => draw), { attachTo: to, global: { stubs: { teleport: false } } }); M.push(w); return w; };
const settle = async () => { for (let i = 0; i < 6; i++) await nextTick(); await new Promise((r) => setTimeout(r, 20)); };
const bind = (o: any) => ({ open: o.value, "onUpdate:open": (v: boolean) => void (o.value = v) });
const esc = (at: EventTarget) => { const e = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }); at.dispatchEvent(e); return e; };
const press = async (el: Element) => { el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true, cancelable: true, pointerType: "mouse" })); await settle(); };
beforeEach(() => { document.body.innerHTML = ""; });
afterEach(() => { M.splice(0).forEach((w) => w.unmount()); U.splice(0).forEach((f) => f()); });
describe("round 2 critic", () => {
    it("H: a document listener that stops the key (stopPropagation) keeps the Dialog open", async () => {
        const o = ref(false); put(() => h(Dialog, bind(o), () => h(DialogContent, { ariaLabel: "d" }, () => h("button", { id: "in" }, "in"))));
        o.value = true; await settle();
        const on = (e: KeyboardEvent) => e.key === "Escape" && e.stopPropagation();
        document.addEventListener("keydown", on); U.push(() => document.removeEventListener("keydown", on));
        esc(document.getElementById("in")!); await settle(); expect(o.value).toBe(true);
    });
    it("I: a live Sheet opened from a modal Dialog closes on a press on the Dialog", async () => {
        const d = ref(true), s = ref(false);
        put(() => h(Dialog, bind(d), () => h(DialogContent, { ariaLabel: "d" }, () => [h("p", { id: "body" }, "text"), h(Dialog, { ...bind(s), modal: false }, () => [h(DialogTrigger, null, () => "open"), h(SheetContent, { ariaLabel: "s" }, () => h("button", null, "in"))])])));
        await settle(); s.value = true; await settle();
        await press(document.getElementById("body")!); expect([d.value, s.value]).toEqual([true, false]);
    });
    it("J: a live Sheet opened from an enlarged ExpandableContainer closes on a press on the figure", async () => {
        const e = ref(true), s = ref(false);
        put(() => h(ExpandableContainer, bind(e), { default: () => [h("p", { id: "fig" }, "figure"), h(Dialog, { ...bind(s), modal: false }, () => [h(DialogTrigger, null, () => "open"), h(SheetContent, { ariaLabel: "s" }, () => h("button", null, "in"))])] }));
        await settle(); s.value = true; await settle();
        await press(document.getElementById("fig")!); expect([e.value, s.value]).toEqual([true, false]);
    });
    it("K: a live Sheet opened from the page closes on a press on the page (control)", async () => {
        const s = ref(false); put(() => [h("p", { id: "pg" }, "page"), h(Dialog, { ...bind(s), modal: false }, () => [h(DialogTrigger, null, () => "open"), h(SheetContent, { ariaLabel: "s" }, () => h("button", null, "in"))])]);
        s.value = true; await settle(); await press(document.getElementById("pg")!); expect(s.value).toBe(false);
    });
});
