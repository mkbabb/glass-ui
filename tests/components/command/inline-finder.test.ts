// The inline finder keeps the search term its host sets.
//
// After a pick, an inline finder clears its own `v-model` and shows the choice
// elsewhere. Reka writes the chosen value back into the input on select
// (`resetSearchTermOnSelect`) and again on the close the pick causes
// (`resetSearchTermOnBlur`, on a 1 ms timer), so the field printed the choice over the
// cleared term. Command defaults both off; a host can still pass either.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick, ref } from "vue";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";

function finderHost(rootAttrs = "") {
    return defineComponent({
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
            <Command ${rootAttrs}>
                <CommandInput v-model="query" />
                <CommandList>
                    <CommandItem value="2ndgear" text-value="2ndgear" @select="choose('2ndgear')">2ndgear</CommandItem>
                    <CommandItem value="other" text-value="other" @select="choose('other')">other</CommandItem>
                </CommandList>
            </Command>
        `,
    });
}

async function pickFirst() {
    const option = document.querySelector<HTMLElement>('[role="option"]');
    expect(option).not.toBeNull();
    vi.useFakeTimers({ toFake: ["setTimeout"] });
    option!.click();
    await nextTick();
    // Run reka's close-path timer, so both write-back paths have had their turn.
    vi.runAllTimers();
    await nextTick();
}

describe("inline Command finder", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it("keeps the consumer's cleared search term after a pick", async () => {
        const wrapper = mount(finderHost(), { attachTo: document.body });
        await nextTick();
        await pickFirst();
        const vm = wrapper.vm as unknown as { chosen: string; query: string };
        expect(vm.chosen).toBe("2ndgear");
        expect(vm.query).toBe("");
        expect(wrapper.find("input").element.value).toBe("");
        wrapper.unmount();
    });

    it("still writes the term back when the host asks for it", async () => {
        const wrapper = mount(finderHost(':reset-search-term-on-select="true"'), {
            attachTo: document.body,
        });
        await nextTick();
        const root = wrapper.findComponent({ name: "ComboboxRoot" });
        expect(root.props("resetSearchTermOnSelect")).toBe(true);
        expect(root.props("resetSearchTermOnBlur")).toBe(false);
        wrapper.unmount();
    });
});
