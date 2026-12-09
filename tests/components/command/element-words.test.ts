// Where a row's text passes from one element into another it reads a space: a row drawn
// as a number and a name in two spans is matched as two words, so the name starts a word
// and the number is a whole word, and the marks land on the letters as drawn.
import { mount } from "@vue/test-utils";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { defineComponent, nextTick, ref } from "vue";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";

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

const NAMES = ["Al-Faatiha", "Al-Baqara", "Aal-i-Imraan", "An-Nisaa", "Al-Maaida"];
const MORE: [number, string][] = [[31, "Luqman"], [50, "Qaaf"], [52, "At-Tur"], [53, "An-Najm"]];

const Rows = defineComponent({
    components: { Command, CommandInput, CommandItem, CommandList },
    setup: () => ({
        query: ref(""),
        rows: [...NAMES.map((name, i): [number, string] => [i + 1, name]), ...MORE],
    }),
    template: `
        <Command>
            <CommandInput v-model="query" />
            <CommandList>
                <CommandItem v-for="[n, name] in rows" :key="n" :value="n">
                    <span>{{ n }}</span>
                    <span>{{ name }}</span>
                </CommandItem>
            </CommandList>
        </Command>`,
});

async function typed(text: string) {
    const wrapper = mount(Rows, { attachTo: document.body });
    mounted.push(wrapper);
    await nextTick();
    await wrapper.find("input").setValue(text);
    await nextTick();
    await nextTick();
}

/** The shown rows by rank, as "number name". */
const ranked = () =>
    [...document.querySelectorAll<HTMLElement>('[data-slot="command-item"]')]
        .filter((el) => el.style.display !== "none")
        .sort((a, b) => Number(a.style.order) - Number(b.style.order))
        .map((el) => [...el.children].map((c) => c.textContent).join(" "));

describe("a row drawn in several elements", () => {
    it("matches a name after a number as a word's start", async () => {
        await typed("an");
        const order = ranked();
        expect(order[0]).toBe("4 An-Nisaa");
        expect(order.indexOf("4 An-Nisaa")).toBeLessThan(order.indexOf("31 Luqman"));
    });

    it("matches a number as a whole word", async () => {
        await typed("5");
        expect(ranked()[0]).toBe("5 Al-Maaida");
    });

    it("marks the letters where they are drawn", async () => {
        await typed("an");
        const row = [...document.querySelectorAll('[data-slot="command-item"]')].find((el) =>
            el.textContent?.includes("An-Nisaa"),
        )!;
        const ranges = [...(highlights.get("glass-command-match") ?? [])].filter((r) =>
            row.contains(r.startContainer),
        );
        expect(ranges.map((r) => r.toString()).join("")).toBe("An");
        expect(ranges.every((r) => r.startContainer.textContent === "An-Nisaa")).toBe(true);
    });
});
