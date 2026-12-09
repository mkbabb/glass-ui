// The keys walk ranked rows by rank, within groups in the host's order, never by where a
// row is drawn mid-glide; the empty row leaves as a dropped row does, fading out where it
// stood before it is hidden; and a row the list's view does not show leaves at once.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick, ref } from "vue";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@glass/components/command";

const realAnimate = HTMLElement.prototype.animate;
const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount();
    HTMLElement.prototype.animate = realAnimate;
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

const parts = { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList };

async function type(wrapper: ReturnType<typeof mount>, text: string) {
    await wrapper.find("input").setValue(text);
    await nextTick();
    await nextTick();
}

const highlighted = () =>
    document.querySelector<HTMLElement>('[data-slot="command-item"][data-highlighted]')?.textContent?.trim();

describe("the keys over ranked rows", () => {
    it("walk by rank within each group, the groups in the host's order", async () => {
        const Host = defineComponent({
            components: parts,
            setup: () => ({ q: ref("") }),
            template: `<Command><CommandInput v-model="q" /><CommandList>
                <CommandGroup heading="One">
                    <CommandItem value="a">Bwake</CommandItem>
                    <CommandItem value="b">Wake</CommandItem>
                </CommandGroup>
                <CommandGroup heading="Two">
                    <CommandItem value="c">Awake time</CommandItem>
                    <CommandItem value="d">Wake up</CommandItem>
                </CommandGroup>
            </CommandList></Command>`,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        mounted.push(wrapper);
        await nextTick();
        await type(wrapper, "wake");
        const key = async (k: string) => {
            await wrapper.find("input").trigger("keydown", { key: k });
            await nextTick();
        };
        // "Wake" ranks above "Bwake" in the first group, "Wake up" above "Awake time" in the second.
        expect(highlighted()).toBe("Wake");
        await key("End");
        expect(highlighted()).toBe("Awake time");
        await key("ArrowUp");
        expect(highlighted()).toBe("Wake up");
        await key("ArrowUp");
        expect(highlighted()).toBe("Bwake");
        await key("Home");
        expect(highlighted()).toBe("Wake");
    });
});

describe("the empty row", () => {
    it("stays drawn, hidden from assistive tech, until its fade out ends", async () => {
        let finish: (() => void) | undefined;
        HTMLElement.prototype.animate = vi.fn(function (this: HTMLElement, keyframes: Keyframe[]) {
            const finished = new Promise<void>((resolve) => {
                if (this.dataset.slot === "command-empty" && keyframes[1]?.opacity === 0) finish = resolve;
                else resolve();
            });
            return { cancel: vi.fn(), finished } as unknown as Animation;
        }) as unknown as typeof HTMLElement.prototype.animate;
        const Host = defineComponent({
            components: parts,
            setup: () => ({ q: ref("") }),
            template: `<Command><CommandInput v-model="q" /><CommandList>
                <CommandEmpty>No match</CommandEmpty>
                <CommandItem value="a">Apples</CommandItem>
                <CommandItem value="b">Bananas</CommandItem>
            </CommandList></Command>`,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        mounted.push(wrapper);
        await nextTick();
        await type(wrapper, "zzzz");
        const empty = document.querySelector<HTMLElement>('[data-slot="command-empty"]')!;
        expect(empty.style.display).not.toBe("none");
        await type(wrapper, "ban");
        expect(empty.style.display).not.toBe("none");
        expect(empty.getAttribute("aria-hidden")).toBe("true");
        expect(empty.style.position).toBe("absolute");
        expect(finish).toBeTypeOf("function");
        finish!();
        await new Promise((r) => setTimeout(r, 0));
        await nextTick();
        expect(empty.style.display).toBe("none");
        expect(empty.style.position).toBe("");
        expect(empty.hasAttribute("aria-hidden")).toBe(false);
    });
});

describe("the list's view", () => {
    it("bounds the motion: a dropped row it does not show is hidden at once, unfaded", async () => {
        const faded: string[] = [];
        HTMLElement.prototype.animate = vi.fn(function (this: HTMLElement, keyframes: Keyframe[]) {
            if (keyframes[1]?.opacity === 0) faded.push(this.textContent?.trim() ?? "");
            return { cancel: vi.fn(), finished: new Promise<void>(() => {}) } as unknown as Animation;
        }) as unknown as typeof HTMLElement.prototype.animate;
        // The list shows two 40 px rows; the third and fourth sit below its view.
        const rect = (top: number, height: number) =>
            ({ top, left: 0, width: 300, height, bottom: top + height, right: 300, x: 0, y: top }) as DOMRect;
        vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
            const el = this as HTMLElement;
            if (el.dataset.slot === "command-list") return rect(0, 80);
            const items = [...document.querySelectorAll('[data-slot="command-item"]')];
            const at = items.indexOf(el);
            return at < 0 ? rect(0, 0) : rect(at * 40, 40);
        });
        const Host = defineComponent({
            components: parts,
            setup: () => ({ q: ref("") }),
            template: `<Command><CommandInput v-model="q" /><CommandList>
                <CommandItem value="a">Apple</CommandItem>
                <CommandItem value="b">Avocado</CommandItem>
                <CommandItem value="c">Banana</CommandItem>
                <CommandItem value="d">Blueberry</CommandItem>
            </CommandList></Command>`,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        mounted.push(wrapper);
        await nextTick();
        await type(wrapper, "avo");
        const row = (text: string) =>
            [...document.querySelectorAll<HTMLElement>('[data-slot="command-item"]')].find(
                (el) => el.textContent?.trim() === text,
            )!;
        // The row in view fades out where it stood; the two below the view do not fade.
        expect(faded).toEqual(["Apple"]);
        expect(row("Apple").style.position).toBe("absolute");
        expect(row("Apple").getAttribute("aria-hidden")).toBe("true");
        for (const text of ["Banana", "Blueberry"]) {
            expect(row(text).style.display).toBe("none");
            expect(row(text).style.position).toBe("");
            expect(row(text).hasAttribute("aria-hidden")).toBe(false);
        }
        expect(row("Avocado").style.display).not.toBe("none");
    });
});
