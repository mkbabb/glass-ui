// `collisionPadding` is a prop of the three anchored contents, 16 where it is not given.
import { flushPromises, mount } from "@vue/test-utils";
import { DropdownMenuContent as RekaMenu, PopoverContent as RekaPopover, SelectContent as RekaSelect } from "reka-ui";
import { expect, it } from "vitest";
import { defineComponent, h, type Component } from "vue";
import { DropdownMenu, DropdownMenuContent } from "@glass/components/menu";
import { Popover, PopoverContent } from "@glass/components/popover";
import { Select, SelectContent } from "@glass/components/select";

const all = (n: number) => ({ top: n, right: n, bottom: n, left: n });
it.each([
    ["Popover", Popover, PopoverContent, RekaPopover, 16, 4],
    ["DropdownMenu", DropdownMenu, DropdownMenuContent, RekaMenu, 16, 4],
    ["Select", Select, SelectContent, RekaSelect, all(16), all(4)],
] as const)("%s keeps what it is given from the window's edges", async (_name, Root, Content, Reka, rest, own) => {
    for (const [given, want] of [[undefined, rest], [4, own]] as const) {
        const w = mount(defineComponent(() => () => h(Root as Component, { open: true }, () => h(Content as Component, { ariaLabel: "It", collisionPadding: given }))), { attachTo: document.body, global: { stubs: { teleport: false } } });
        await flushPromises();
        expect((w.findComponent(Reka as Component).props() as Record<string, unknown>).collisionPadding).toEqual(want);
        w.unmount();
    }
});
