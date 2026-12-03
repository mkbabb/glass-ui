// The round-6 critic's unit cells, copied into a tree's tests/components/_shared/ to run and
// removed after. A glass DropdownMenu with an Export sub-menu, each plate's leave held by a
// closing animation that never ends (happy-dom fires no animationend; reka's Presence holds
// an exit while the plate's computed animation-name changes at the close). The edges of the
// sub-menu handoff the record does not read in a browser: Escape pressed in the sub-menu,
// a sub-menu of a sub-menu, a modal menu's page hide, and a second menu's sub-menu.
import { appendFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@glass/components/menu";

const real = window.getComputedStyle.bind(window);
beforeEach(() => {
    vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element, pseudo?: string | null) => {
        const style = real(el, pseudo);
        const plate = /^menu-(sub-)?content$/.test(el.getAttribute?.("data-slot") ?? "");
        return new Proxy(style, {
            get: (t, k) =>
                k === "animationName"
                    ? plate && el.getAttribute("data-state") === "closed" ? "c6-hold" : "none"
                    : Reflect.get(t, k),
        });
    });
});
afterEach(() => vi.restoreAllMocks());

const settle = async () => {
    for (let i = 0; i < 8; i++) await nextTick();
};
const out = (row: object) => process.env.C6_OUT && appendFileSync(process.env.C6_OUT, JSON.stringify(row) + "\n");
const where = (t: Element) => {
    const a = document.activeElement;
    if (a === t) return "trigger";
    if (a === document.body) return "body";
    if (a?.closest('[data-slot="menu-sub-content"]')) return "sub:" + a.textContent;
    if (a?.closest('[data-slot="menu-content"]')) return "root:" + a.textContent;
    return "other:" + (a?.textContent ?? "");
};

function menu(open: ReturnType<typeof ref<boolean>>, o: { modal?: boolean; deep?: boolean; tid?: string } = {}) {
    const tid = o.tid ?? "t";
    const inner = o.deep
        ? () => [
              h(DropdownMenuItem, null, () => "PNG"),
              h(DropdownMenuSub, { defaultOpen: true }, () => [
                  h(DropdownMenuSubTrigger, null, () => "More"),
                  h(DropdownMenuSubContent, null, () => h(DropdownMenuItem, null, () => "TIFF")),
              ]),
          ]
        : () => h(DropdownMenuItem, null, () => "PNG");
    return h(
        DropdownMenu,
        { open: open.value, modal: o.modal ?? false, "onUpdate:open": (v: boolean) => (open.value = v) },
        () => [
            h(DropdownMenuTrigger, { "data-testid": tid }, () => "Palette"),
            h(DropdownMenuContent, null, () => [
                h(DropdownMenuItem, null, () => "Copy"),
                h(DropdownMenuSub, { defaultOpen: true }, () => [
                    h(DropdownMenuSubTrigger, null, () => "Export"),
                    h(DropdownMenuSubContent, null, inner),
                ]),
            ]),
        ],
    );
}

describe("a leaving menu's sub-menu, edges", () => {
    it("Escape pressed in the sub-menu closes both and hands focus to the trigger", async () => {
        const open = ref(true);
        const w = mount(defineComponent(() => () => h("main", [menu(open)])), {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await settle();
        const t = document.querySelector('[data-testid="t"]')!;
        const plate = document.querySelector('[data-slot="menu-sub-content"]')!;
        const row = plate.querySelector('[role="menuitem"]') as HTMLElement;
        row.focus();
        const before = where(t);
        row.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        await settle();
        const during = { open: open.value, held: plate.isConnected, inert: plate.hasAttribute("inert"), focus: where(t) };
        out({ cell: "sub-escape", before, during });
        w.unmount();
        expect(during.open).toBe(false);
        expect(during.held).toBe(true);
        expect(during.focus).toBe("trigger");
        expect(during.inert).toBe(true);
    });

    it("a pick in a sub-menu of a sub-menu hands focus to the trigger, both plates inert", async () => {
        const open = ref(true);
        const w = mount(defineComponent(() => () => h("main", [menu(open, { deep: true })])), {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await settle();
        const t = document.querySelector('[data-testid="t"]')!;
        const plates = [...document.querySelectorAll('[data-slot="menu-sub-content"]')];
        const tiff = [...document.querySelectorAll('[role="menuitem"]')].find((n) => n.textContent === "TIFF") as HTMLElement;
        tiff.focus();
        const before = where(t);
        open.value = false;
        await settle();
        const during = { plates: plates.length, held: plates.map((p) => p.isConnected), inert: plates.map((p) => p.hasAttribute("inert")), focus: where(t) };
        // A reopen from the trigger: where focus goes.
        open.value = true;
        await settle();
        const reopen = where(t);
        out({ cell: "sub-deep", before, during, reopen });
        w.unmount();
        expect(during.plates).toBe(2);
        expect(during.focus).toBe("trigger");
        expect(during.inert).toEqual([true, true]);
    });

    it("a modal menu: focus from the sub-menu lands on a trigger out of reka's hide", async () => {
        const open = ref(true);
        const w = mount(defineComponent(() => () => h("main", [menu(open, { modal: true })])), {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await settle();
        const t = document.querySelector('[data-testid="t"]')!;
        const plate = document.querySelector('[data-slot="menu-sub-content"]')!;
        (plate.querySelector('[role="menuitem"]') as HTMLElement).focus();
        const before = { focus: where(t), triggerHidden: !!t.closest('[aria-hidden="true"]') };
        open.value = false;
        await settle();
        const during = { focus: where(t), triggerHidden: !!t.closest('[aria-hidden="true"]'), held: plate.isConnected };
        out({ cell: "sub-modal-hide", before, during });
        w.unmount();
        expect(during.held).toBe(true);
        expect(during.focus).toBe("trigger");
        expect(during.triggerHidden).toBe(false);
    });

    it("a leaving menu leaves alone focus in another menu's sub-menu", async () => {
        const [a, b] = [ref(true), ref(false)];
        const w = mount(
            defineComponent(() => () => h("main", [menu(a, { tid: "a" }), menu(b, { tid: "b" })])),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        const ta = document.querySelector('[data-testid="a"]')!;
        // A closes with focus outside it (a press elsewhere moved it), then B opens and its
        // sub-menu takes focus while A still leaves.
        (ta as HTMLElement).focus();
        a.value = false;
        await settle();
        b.value = true;
        await settle();
        const subs = [...document.querySelectorAll('[data-slot="menu-sub-content"]')];
        const bRow = subs.at(-1)!.querySelector('[role="menuitem"]') as HTMLElement;
        bRow.focus();
        const before = document.activeElement === bRow;
        // A's leave ends: reka's close-auto-focus at its unmount.
        const aPlate = document.querySelector('[data-slot="menu-content"][data-state="closed"]');
        const ev = new Event("animationend");
        Object.defineProperty(ev, "animationName", { value: "c6-hold" });
        aPlate?.dispatchEvent(ev);
        await settle();
        await new Promise((r) => setTimeout(r, 5));
        const after = document.activeElement === bRow ? "b-sub-row" : document.activeElement === ta ? "a-trigger" : where(ta);
        out({ cell: "two-menus", aPlate: !!aPlate, aGone: !aPlate?.isConnected, before, after });
        w.unmount();
        expect(aPlate?.isConnected).toBe(false);
        expect(after).toBe("b-sub-row");
    });
});
