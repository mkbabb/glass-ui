// A palette that stands in the page keeps its list. reka counts a press beside the list, and
// the focus a Sheet moves as it opens, as a dismissal, and the list left until a key was typed.
import { mount } from "@vue/test-utils";
import { expect, it } from "vitest";
import { defineComponent, nextTick, ref } from "vue";
import { Command, CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { Dialog, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const parts = { Command, CommandInput, CommandItem, CommandList, Dialog, DialogTitle, SheetContent };
const finder = (attrs = "") => `<Command ${attrs}><CommandInput /><CommandList><CommandItem value="a">A</CommandItem></CommandList></Command>`;
const page = (template: string) => mount(defineComponent({ components: parts, template }), { attachTo: document.body, global: { stubs: { teleport: false } } });
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const rows = () => document.querySelectorAll('[role="option"]').length;
async function pressBeside(): Promise<void> {
    await wait(5); // reka listens a task after the mount
    document.querySelector("#beside")!.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerType: "mouse" }));
    await wait(5);
}

it("keeps an inline list through a press beside it", async () => {
    const wrapper = page(`<div>${finder()}<button id="beside">Beside</button></div>`);
    await pressBeside();
    expect(rows()).toBe(1);
    wrapper.unmount();
});

it("keeps its rows through Escape and a pick, and says it closed", async () => {
    for (const how of ["Escape", "pick"]) {
        const wrapper = page(`<div>${finder()}</div>`);
        await wait(5);
        if (how === "pick") document.querySelector<HTMLElement>('[role="option"]')!.click();
        else {
            wrapper.find("input").element.focus();
            wrapper.find("input").element.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
        }
        await wait(5);
        expect(wrapper.findComponent(Command).emitted("update:open"), how).toEqual([[false]]);
        expect(rows(), how).toBe(1);
        wrapper.unmount();
    }
});

it("still closes one that starts closed and was opened", async () => {
    const wrapper = page(`<div>${finder(':default-open="false"')}<button id="beside">Beside</button></div>`);
    await wrapper.find("input").setValue("a");
    await nextTick();
    expect(rows()).toBe(1);
    await pressBeside();
    expect(rows()).toBe(0);
    wrapper.unmount();
});

it("opens in a Sheet with its list, whatever the Sheet focuses first", async () => {
    const wrapper = page(`<Dialog :open="true"><SheetContent><DialogTitle>Find</DialogTitle><button autofocus>First</button>${finder()}</SheetContent></Dialog>`);
    await wait(30);
    document.querySelector<HTMLElement>("[data-slot='sheet-content'] button")!.focus();
    await wait(30);
    expect(rows()).toBe(1);
    wrapper.unmount();
});

it.each(["Sheet", "CommandDialog with no open"])("one Escape closes the %s it stands in, and its own listener can keep it", async (where) => {
    for (const keep of [false, true]) {
        const inside = `<CommandInput /><CommandList @escape-key-down="asked"><CommandItem value="a">A</CommandItem></CommandList>`;
        const open = ref(true);
        const wrapper = mount(
            defineComponent({
                components: { ...parts, CommandDialog },
                setup: () => ({ open, asked: (event: Event) => keep && event.preventDefault() }),
                template:
                    where === "Sheet"
                        ? `<Dialog v-model:open="open"><SheetContent><DialogTitle>Find</DialogTitle><Command>${inside}</Command></SheetContent></Dialog>`
                        : `<CommandDialog default-open title="Find" @update:open="open = $event">${inside}</CommandDialog>`,
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await wait(30);
        const field = document.querySelector<HTMLElement>("[role='combobox']")!;
        field.focus();
        field.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
        await wait(5);
        expect(open.value, `kept: ${keep}`).toBe(keep);
        open.value = false;
        await wait(5);
        wrapper.unmount();
    }
});
