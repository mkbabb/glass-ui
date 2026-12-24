import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Dialog, DialogContent } from "@glass/components/dialog";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { SheetContent } from "@glass/components/sheet";
const M: VueWrapper[] = []; const U: (() => void)[] = [];
const put = (draw: any, to: Element = document.body) => { const w = mount(defineComponent(() => draw), { attachTo: to, global: { stubs: { teleport: false } } }); M.push(w); return w; };
const settle = async () => { for (let i = 0; i < 6; i++) await nextTick(); };
const bind = (o: any) => ({ open: o.value, "onUpdate:open": (v: boolean) => void (o.value = v) });
const esc = (at: EventTarget) => { const e = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }); at.dispatchEvent(e); return e; };
beforeEach(() => { document.body.innerHTML = ""; });
afterEach(() => { M.splice(0).forEach((w) => w.unmount()); U.splice(0).forEach((f) => f()); });
describe("critic", () => {
    it("A: a site's document Escape listener, added at the site's mount, sees the key marked when a Dialog takes it", async () => {
        const seen: boolean[] = []; const on = (e: any) => e.key === "Escape" && seen.push(e.defaultPrevented);
        document.addEventListener("keydown", on); U.push(() => document.removeEventListener("keydown", on));
        const o = ref(false); put(() => h(Dialog, bind(o), () => h(DialogContent, { ariaLabel: "d" }, () => h("button", { id: "in" }, "in"))));
        o.value = true; await settle(); esc(document.getElementById("in")!);
        expect(o.value).toBe(false); expect(seen).toEqual([true]);
    });
    it("B: a panel in the Dialog that answers Escape on document (added after the open) closes first and alone", async () => {
        const o = ref(false); const panel = vi.fn();
        put(() => h(Dialog, bind(o), () => h(DialogContent, { ariaLabel: "d" }, () => h("button", { id: "in" }, "in"))));
        o.value = true; await settle();
        const on = (e: any) => { if (e.key !== "Escape" || e.defaultPrevented) return; e.preventDefault(); panel(); };
        document.addEventListener("keydown", on); U.push(() => document.removeEventListener("keydown", on));
        esc(document.getElementById("in")!); await settle();
        expect([panel.mock.calls.length, o.value]).toEqual([1, true]);
    });
    it("C: a Popover whose site refuses the outside (interactOutside prevented) stays when a frame takes the focus", async () => {
        const o = ref(true); const asked = vi.fn((e: Event) => e.preventDefault());
        put(() => h(Popover, bind(o), () => [h(PopoverTrigger, { asChild: true }, () => h("button", null, "t")), h(PopoverContent, { ariaLabel: "p", onInteractOutside: asked, onPointerDownOutside: asked }, () => h("button", null, "in"))]));
        await settle(); const f = document.createElement("iframe"); document.body.append(f);
        const spy = vi.spyOn(document, "activeElement", "get").mockReturnValue(f); U.push(() => spy.mockRestore());
        window.dispatchEvent(new Event("blur")); await new Promise((r) => setTimeout(r, 30)); await settle();
        expect(o.value).toBe(true);
    });
    it("D: with the whole page full screen, an overlay stays in body", async () => {
        const html = document.documentElement; const m = html.matches.bind(html);
        html.matches = ((s: string) => s === ":fullscreen" || m(s)) as any; U.push(() => { delete (html as any).matches; });
        put(() => h(Popover, { open: true }, () => [h(PopoverTrigger, { asChild: true }, () => h("button", null, "t")), h(PopoverContent, { ariaLabel: "p" }, () => "in")]));
        await settle(); const el = document.querySelector('[data-slot="popover-content"]')!;
        expect(document.body.contains(el)).toBe(true);
    });
    it("E: a Sheet that isn't modal, opened from a native popover, is in it (or raised over it)", async () => {
        const np = document.createElement("div"); document.body.append(np); const m = np.matches.bind(np);
        np.matches = ((s: string) => s === ":popover-open" || m(s)) as any;
        put(() => h(Dialog, { open: true, modal: false }, () => h(SheetContent, { ariaLabel: "s" }, () => h("button", null, "in"))), np);
        await settle(); const el = document.querySelector('[data-slot="sheet-content"]')!;
        expect(np.contains(el) || !!el.closest("[popover]")).toBe(true);
    });
});
describe("critic 2", () => {
    it("F: a standing Sheet that opts out of Escape (modal false, escapeKeyDown prevented) leaves the page its shortcut", async () => {
        const { registerShortcut } = await import("@glass/composables/keyboard");
        const heard = vi.fn(); U.push(registerShortcut("Escape", heard, { allowInInput: true }));
        const o = ref(true); put(() => [h("button", { id: "pg" }, "page"), h(Dialog, { ...bind(o), modal: false }, () => h(SheetContent, { ariaLabel: "s", onEscapeKeyDown: (e: Event) => e.preventDefault() }, () => h("button", null, "in")))]);
        await settle(); esc(document.getElementById("pg")!); expect([heard.mock.calls.length, o.value]).toEqual([1, true]);
    });
    it("G: two layers: an opted-out standing Sheet opened after a Popover lets one Escape close the Popover", async () => {
        const o = ref(true); const p = ref(true);
        put(() => [h(Popover, bind(p), () => [h(PopoverTrigger, { asChild: true }, () => h("button", null, "t")), h(PopoverContent, { ariaLabel: "p" }, () => "in")])]);
        await settle(); put(() => h(Dialog, { ...bind(o), modal: false }, () => h(SheetContent, { ariaLabel: "s", onEscapeKeyDown: (e: Event) => e.preventDefault() }, () => "in")));
        await settle(); esc(document.body); await settle(); expect(p.value).toBe(false);
    });
});
