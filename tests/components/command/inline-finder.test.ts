// Design pass 6 (P6-filters-5, P6-filters-6): the inline finder.
//
// After a pick, an inline finder clears its own `v-model` and shows the choice on a
// clear button beneath it. Reka's `resetSearchTermOnSelect` wrote the chosen value back
// over the cleared term, so the drawer printed the name twice. And inline, the input
// row is a FIELD that wears the Select trigger's register; in a dialog it stays the
// plate's header.
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import {
    Command,
    CommandDialog,
    CommandInput,
    CommandItem,
    CommandList,
} from "@glass/components/command";
import { DialogDescription, DialogTitle } from "@glass/components/dialog";

describe("inline Command finder", () => {
    it("keeps the consumer's cleared search term after a pick", async () => {
        const Host = defineComponent({
            components: { Command, CommandInput, CommandItem, CommandList },
            setup() {
                const query = ref("2nd");
                const chosen = ref("");
                const choose = (v: string) => {
                    chosen.value = v;
                    query.value = "";
                };
                return { query, chosen, choose };
            },
            template: `
                <Command>
                    <CommandInput v-model="query" />
                    <CommandList>
                        <CommandItem value="2ndgear" text-value="2ndgear" @select="choose('2ndgear')">2ndgear</CommandItem>
                        <CommandItem value="other" text-value="other" @select="choose('other')">other</CommandItem>
                    </CommandList>
                </Command>
            `,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await nextTick();
        const option = document.querySelector<HTMLElement>('[role="option"]');
        expect(option).not.toBeNull();
        option!.click();
        // Reka resets the term on CLOSE on a 1ms timer (`resetSearchTermOnBlur`), so the
        // assertion waits past it: the write-back has two paths, and both are covered.
        await new Promise((resolve) => setTimeout(resolve, 30));
        await nextTick();
        expect(wrapper.vm.chosen).toBe("2ndgear");
        expect(wrapper.vm.query).toBe("");
        expect(wrapper.find("input").element.value).toBe("");
        wrapper.unmount();
    });

    it("draws the inline row as a field and the dialog row as the plate header", async () => {
        const inline = mount(
            defineComponent({
                components: { Command, CommandInput },
                template: `<Command><CommandInput /></Command>`,
            }),
            { attachTo: document.body },
        );
        const row = inline.find('[data-slot="command-input-wrapper"]');
        expect(row.attributes("data-register")).toBe("field");
        expect(row.classes()).toEqual(
            expect.arrayContaining(["control-surface", "glass-control-edge"]),
        );
        inline.unmount();

        const dialog = mount(
            defineComponent({
                components: { CommandDialog, CommandInput, DialogDescription, DialogTitle },
                template: `
                    <CommandDialog :open="true">
                        <DialogTitle class="sr-only">Commands</DialogTitle>
                        <DialogDescription class="sr-only">Search.</DialogDescription>
                        <CommandInput />
                    </CommandDialog>`,
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await nextTick();
        const header = document.querySelector('[data-slot="command-input-wrapper"]');
        expect(header?.getAttribute("data-register")).toBe("palette");
        expect(header?.classList.contains("control-surface")).toBe(false);
        dialog.unmount();
    });
});
