// The critic's round-3 probes: each states what a host would expect, and fails where the cure does not do it.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, nextTick, ref } from "vue";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { fuzzyMatch } from "@glass/composables/search/match";

afterEach(() => {
    document.body.innerHTML = "";
});

const shown = () =>
    [...document.querySelectorAll<HTMLElement>('[data-slot="command-item"]')]
        .filter((el) => el.style.display !== "none")
        .map((el) => el.textContent?.trim());

async function type(wrapper: ReturnType<typeof mount>, text: string) {
    await wrapper.find("input").setValue(text);
    await nextTick();
    await nextTick();
}

describe("a row whose label changes in place", () => {
    it("is matched on the label it now draws", async () => {
        const label = ref("Alpha");
        const Host = defineComponent({
            components: { Command, CommandEmpty, CommandInput, CommandItem, CommandList },
            setup: () => ({ label }),
            template: `<Command><CommandInput /><CommandList><CommandEmpty>None</CommandEmpty>
                <CommandItem value="a"><span>{{ label }}</span></CommandItem>
                <CommandItem value="b">Other</CommandItem></CommandList></Command>`,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await nextTick();
        await type(wrapper, "zeta");
        expect(shown()).toEqual([]);
        label.value = "Zeta";
        await nextTick();
        await nextTick();
        await nextTick();
        expect(shown()).toEqual(["Zeta"]);
        wrapper.unmount();
    });
    it("is matched on the label it now draws (text directly in the row)", async () => {
        const label = ref("Alpha");
        const Host = defineComponent({
            components: { Command, CommandEmpty, CommandInput, CommandItem, CommandList },
            setup: () => ({ label }),
            template: `<Command><CommandInput /><CommandList><CommandEmpty>None</CommandEmpty>
                <CommandItem value="a">{{ label }}</CommandItem>
                <CommandItem value="b">Other</CommandItem></CommandList></Command>`,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await nextTick();
        await type(wrapper, "zeta");
        expect(shown()).toEqual([]);
        label.value = "Zeta";
        await nextTick();
        await nextTick();
        await nextTick();
        expect(shown()).toEqual(["Zeta"]);
        wrapper.unmount();
    });
});

describe("a DialogContent given aria-label beside its own DialogTitle", () => {
    it("keeps one title element per id", async () => {
        const Host = defineComponent({
            components: { Dialog, DialogContent, DialogTitle },
            template: `<Dialog :open="true"><DialogContent aria-label="Layers"><DialogTitle>Layers</DialogTitle><p>x</p></DialogContent></Dialog>`,
        });
        const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
        await nextTick();
        await nextTick();
        const surface = document.querySelector<HTMLElement>('[data-slot="dialog-content"]')!;
        const id = surface.getAttribute("aria-labelledby")!;
        expect(document.querySelectorAll(`[id="${id}"]`).length).toBe(1);
        wrapper.unmount();
    });
});

describe("fuzzyMatch's positions", () => {
    it("are positions in the text it was given, for a letter whose lower case is longer", () => {
        const m = fuzzyMatch("bul", "İstanbul");
        expect(m?.matches).toEqual([5, 6, 7]);
    });
});
