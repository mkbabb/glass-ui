// Command filters and ranks its own rows with the library's matcher: rows that do not
// match are hidden and out of the keyboard's reach, matches take their place by score
// (ties in the host's order), a group with no match hides, and the empty row says so.
// A host that passes `ignore-filter` keeps every row as it wrote it.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, nextTick, ref } from "vue";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@glass/components/command";

afterEach(() => {
    document.body.innerHTML = "";
});

const PLACES = [
    "Durham Public Schools",
    "Wake Forest Charter Academy",
    "Wake County Public School System",
    "Wakefield Elementary",
];

function host(rootAttrs = "") {
    return defineComponent({
        components: { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList },
        setup: () => ({ query: ref(""), places: PLACES }),
        template: `
            <Command ${rootAttrs}>
                <CommandInput v-model="query" />
                <CommandList>
                    <CommandEmpty>No match</CommandEmpty>
                    <CommandGroup heading="Places">
                        <CommandItem v-for="p in places" :key="p" :value="p">{{ p }}</CommandItem>
                    </CommandGroup>
                    <CommandGroup heading="Terms">
                        <CommandItem value="ada">Average daily attendance</CommandItem>
                    </CommandGroup>
                </CommandList>
            </Command>
        `,
    });
}

async function type(wrapper: ReturnType<typeof mount>, text: string) {
    await wrapper.find("input").setValue(text);
    await nextTick();
    await nextTick();
}

const shown = () =>
    [...document.querySelectorAll<HTMLElement>('[data-slot="command-item"]')].filter(
        (el) => el.style.display !== "none",
    );
const order = (el: HTMLElement) => Number(el.style.order || 0);

describe("Command's own ranking", () => {
    it("hides what does not match and takes it out of the keyboard's reach", async () => {
        const wrapper = mount(host(), { attachTo: document.body });
        await nextTick();
        await type(wrapper, "wake");
        const names = shown().map((el) => el.textContent?.trim());
        expect(names).not.toContain("Durham Public Schools");
        const durham = [...document.querySelectorAll<HTMLElement>('[data-slot="command-item"]')].find(
            (el) => el.textContent?.includes("Durham"),
        )!;
        expect(durham.style.display).toBe("none");
        expect(durham.dataset.disabled).toBe("");
        wrapper.unmount();
    });

    it("orders the matches by score, ties in the host's order", async () => {
        const wrapper = mount(host(), { attachTo: document.body });
        await nextTick();
        await type(wrapper, "wcpss");
        expect(shown().map((el) => el.textContent?.trim())).toEqual([
            "Wake County Public School System",
        ]);
        await type(wrapper, "wake");
        const ranked = shown().sort((a, b) => order(a) - order(b));
        expect(ranked.every((el) => order(el) >= 1)).toBe(true);
        expect(ranked).toHaveLength(3);
        wrapper.unmount();
    });

    it("keeps the host's order between equal scores", async () => {
        const Tied = defineComponent({
            components: { Command, CommandInput, CommandItem, CommandList },
            setup: () => ({ query: ref("") }),
            template: `
                <Command>
                    <CommandInput v-model="query" />
                    <CommandList>
                        <CommandItem value="t">Alpha Two</CommandItem>
                        <CommandItem value="o">Alpha One</CommandItem>
                        <CommandItem value="b">Beta Alpha</CommandItem>
                    </CommandList>
                </Command>`,
        });
        const wrapper = mount(Tied, { attachTo: document.body });
        await nextTick();
        await type(wrapper, "alpha");
        const ranked = shown().sort((a, b) => order(a) - order(b));
        expect(ranked.map((el) => el.textContent?.trim())).toEqual([
            "Alpha Two",
            "Alpha One",
            "Beta Alpha",
        ]);
        wrapper.unmount();
    });

    it("hides a group none of whose rows match, and says when nothing does", async () => {
        const wrapper = mount(host(), { attachTo: document.body });
        await nextTick();
        await type(wrapper, "wake");
        const groups = [...document.querySelectorAll<HTMLElement>('[data-slot="command-group"]')];
        expect(groups[0]!.style.display).not.toBe("none");
        expect(groups[1]!.style.display).toBe("none");
        const empty = document.querySelector<HTMLElement>('[data-slot="command-empty"]')!;
        expect(empty.style.display).toBe("none");
        await type(wrapper, "zzzz");
        expect(empty.style.display).not.toBe("none");
        await type(wrapper, "");
        expect(shown()).toHaveLength(5);
        expect(shown().every((el) => !el.style.order)).toBe(true);
        wrapper.unmount();
    });

    it("leaves every row to a host that filters for itself", async () => {
        const wrapper = mount(host("ignore-filter"), { attachTo: document.body });
        await nextTick();
        await type(wrapper, "wake");
        expect(shown()).toHaveLength(5);
        expect(shown().every((el) => !el.style.order)).toBe(true);
        wrapper.unmount();
    });
});
