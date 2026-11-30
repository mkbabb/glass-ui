// The round-4 critic's unit cell, copied into a tree's tests/components/_shared/: a glass
// Select and a modal DropdownMenu closed with focus on a row, their leave held by a closing
// animation that never ends (happy-dom fires no animationend). Where focus is during the
// leave, and whether that node sits under reka's aria-hidden on the page. reka's Presence
// holds an exit while the plate's computed animation-name changes at the close, so the cell
// reports one for a closed plate (happy-dom computes none from a stylesheet).
import { appendFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";

const real = window.getComputedStyle.bind(window);
beforeEach(() => {
    vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element, pseudo?: string | null) => {
        const style = real(el, pseudo);
        const slot = el.getAttribute?.("data-slot");
        if (slot !== "select-content" && slot !== "menu-content") return style;
        return new Proxy(style, {
            get: (target, key) =>
                key === "animationName"
                    ? el.getAttribute("data-state") === "closed" ? "c4-hold" : "none"
                    : Reflect.get(target, key),
        });
    });
});
afterEach(() => vi.restoreAllMocks());

async function settle() {
    for (let i = 0; i < 6; i++) await nextTick();
}
function read(sel: string, triggerSel: string) {
    const trigger = document.querySelector(triggerSel)!;
    const active = document.activeElement;
    return {
        mounted: !!document.querySelector(sel),
        focus: active === trigger ? "trigger" : active === document.body ? "body" : active?.closest(sel) ? "plate" : "other",
        triggerHidden: !!trigger.closest('[aria-hidden="true"]'),
    };
}

describe("a leaving Select or modal menu: focus against reka's page hide", () => {
    it("Select", async () => {
        const open = ref(true);
        const wrapper = mount(
            defineComponent(() => () =>
                h("main", [
                    h(Select, { open: open.value, modelValue: "a" }, () => [
                        h(SelectTrigger, { "data-testid": "t" }, () => h(SelectValue)),
                        h(SelectContent, null, () => [h(SelectItem, { value: "a" }, () => "A"), h(SelectItem, { value: "b" }, () => "B")]),
                    ]),
                ]),
            ),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        (document.querySelectorAll('[role="option"]')[1] as HTMLElement).focus();
        const before = read('[data-slot="select-content"]', '[data-testid="t"]');
        open.value = false;
        await settle();
        const during = read('[data-slot="select-content"]', '[data-testid="t"]');
        if (process.env.C4_OUT) appendFileSync(process.env.C4_OUT, JSON.stringify({ cell: "select", before, during }) + "\n");
        wrapper.unmount();
        expect(during.mounted).toBe(true);
        expect(during.focus === "trigger" && during.triggerHidden).toBe(false);
    });

    it("modal DropdownMenu", async () => {
        const open = ref(true);
        const wrapper = mount(
            defineComponent(() => () =>
                h("main", [
                    h(DropdownMenu, { open: open.value, modal: true }, () => [
                        h(DropdownMenuTrigger, { "data-testid": "m" }, () => "Sections"),
                        h(DropdownMenuContent, null, () => [h(DropdownMenuItem, null, () => "One"), h(DropdownMenuItem, null, () => "Two")]),
                    ]),
                ]),
            ),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        (document.querySelectorAll('[role="menuitem"]')[1] as HTMLElement).focus();
        const before = read('[data-slot="menu-content"]', '[data-testid="m"]');
        open.value = false;
        await settle();
        const during = read('[data-slot="menu-content"]', '[data-testid="m"]');
        if (process.env.C4_OUT) appendFileSync(process.env.C4_OUT, JSON.stringify({ cell: "menu-modal", before, during }) + "\n");
        wrapper.unmount();
        expect(during.mounted).toBe(true);
        expect(during.focus === "trigger" && during.triggerHidden).toBe(false);
    });
});
