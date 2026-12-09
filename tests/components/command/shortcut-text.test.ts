// A row's shortcut is not part of what the query finds, nor of what it marks: the row is
// matched and marked on its drawn text with the `CommandShortcut` left out, and a
// `textValue` equal to the label marks as the label does.
import { mount } from "@vue/test-utils";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { defineComponent, nextTick, ref } from "vue";
import {
    Command,
    CommandInput,
    CommandItem,
    CommandList,
    CommandShortcut,
} from "@glass/components/command";

// The marks go through the CSS Custom Highlight API; the test window has none, so a set
// of ranges stands in for it.
const highlights = new Map<string, Set<Range>>();
beforeAll(() => {
    (globalThis as { Highlight?: unknown }).Highlight = class extends Set<Range> {};
    if (typeof CSS === "undefined") (globalThis as { CSS?: unknown }).CSS = {};
    (CSS as unknown as { highlights: Map<string, Set<Range>> }).highlights = highlights;
});

const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount();
    document.body.innerHTML = "";
});

const Rows = defineComponent({
    components: { Command, CommandInput, CommandItem, CommandList, CommandShortcut },
    setup: () => ({ query: ref("") }),
    template: `
        <Command>
            <CommandInput v-model="query" />
            <CommandList>
                <CommandItem value="search"><span>Search everywhere</span><CommandShortcut>⌘K</CommandShortcut></CommandItem>
                <CommandItem value="account" text-value="Account settings"><span>Account settings</span><CommandShortcut>⌘,</CommandShortcut></CommandItem>
                <CommandItem value="general">General settings</CommandItem>
            </CommandList>
        </Command>`,
});

async function open() {
    const wrapper = mount(Rows, { attachTo: document.body });
    mounted.push(wrapper);
    await nextTick();
    return wrapper;
}

async function type(wrapper: ReturnType<typeof mount>, text: string) {
    await wrapper.find("input").setValue(text);
    await nextTick();
    await nextTick();
}

const row = (value: string) =>
    [...document.querySelectorAll<HTMLElement>('[data-slot="command-item"]')].find((el) =>
        el.textContent?.includes(value),
    )!;
const marked = () =>
    [...(highlights.get("glass-command-match") ?? [])].map((range) => ({
        row: range.startContainer.parentElement?.closest('[data-slot="command-item"]')
            ?.textContent,
        letter: range.toString(),
    }));

describe("a row's shortcut", () => {
    it("is not part of the text the query finds", async () => {
        const wrapper = await open();
        await type(wrapper, "k");
        expect(row("Search everywhere").style.display).toBe("none");
    });

    it("leaves the marks on the label, with or without a textValue", async () => {
        const wrapper = await open();
        await type(wrapper, "set");
        const letters = marked();
        const byRow = (name: string) =>
            letters.filter((m) => m.row?.startsWith(name)).map((m) => m.letter).join("");
        expect(byRow("Account settings")).toBe("set");
        expect(byRow("General settings")).toBe("set");
        expect(letters.some((m) => m.letter === "⌘" || m.letter === ",")).toBe(false);
    });
});
