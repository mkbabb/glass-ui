// One Escape closes one layer, and the page under it hears the key as handled.
//
// reka closes its top layer from a `window` listener it adds as the layer opens, and
// never marks the key. A page's own `window` listener added earlier (a side panel that
// Escape closes) ran first, found the key unmarked and closed too. Each glass layer now
// takes its Escape on `document`, marks it and closes through its root. The page
// listener here is added before anything opens, as a page's is.
import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick } from "vue";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@glass/components/menu";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@glass/components/select";
import {
    CommandDialog,
    CommandInput,
    CommandItem,
    CommandList,
} from "@glass/components/command";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@glass/components/tooltip";

let heard: boolean[] = [];
const page = (event: KeyboardEvent) => {
    if (event.key === "Escape") heard.push(event.defaultPrevented);
};

beforeEach(() => {
    heard = [];
    window.addEventListener("keydown", page);
});
afterEach(() => {
    window.removeEventListener("keydown", page);
    document.body.innerHTML = "";
    vi.restoreAllMocks();
});

async function settle() {
    for (let i = 0; i < 3; i++) {
        await nextTick();
        await flushPromises();
    }
}

/** A real key: it bubbles and it can be marked. */
async function escape(from: Element | null = document.activeElement) {
    (from ?? document.body).dispatchEvent(
        new KeyboardEvent("keydown", {
            key: "Escape",
            bubbles: true,
            cancelable: true,
        }),
    );
    await settle();
}

const state = (wrapper: { vm: unknown }) => wrapper.vm as Record<string, unknown>;

describe("a glass layer's Escape", () => {
    it("closes a Popover and marks the key for the page", async () => {
        const onEscape = vi.fn();
        const wrapper = mount(
            defineComponent({
                components: { Popover, PopoverContent, PopoverTrigger },
                data: () => ({ open: true }),
                setup: () => ({ onEscape }),
                template: `
                    <Popover v-model:open="open">
                        <PopoverTrigger as-child><button>Find</button></PopoverTrigger>
                        <PopoverContent @escape-key-down="onEscape">
                            <button>Inside</button>
                        </PopoverContent>
                    </Popover>`,
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        await escape();
        expect(state(wrapper).open).toBe(false);
        expect(heard).toEqual([true]);
        expect(onEscape).toHaveBeenCalledOnce();
        wrapper.unmount();
    });

    it("stays open when its listener keeps it, and the page hears that", async () => {
        const wrapper = mount(
            defineComponent({
                components: { Popover, PopoverContent, PopoverTrigger },
                data: () => ({ open: true }),
                methods: { keep: (event: Event) => event.preventDefault() },
                template: `
                    <Popover v-model:open="open">
                        <PopoverTrigger as-child><button>Find</button></PopoverTrigger>
                        <PopoverContent @escape-key-down="keep">
                            <button>Inside</button>
                        </PopoverContent>
                    </Popover>`,
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        await escape();
        expect(state(wrapper).open).toBe(true);
        expect(heard).toEqual([true]);
        wrapper.unmount();
    });

    it("closes a menu and marks the key for the page", async () => {
        const wrapper = mount(
            defineComponent({
                components: {
                    DropdownMenu,
                    DropdownMenuContent,
                    DropdownMenuItem,
                    DropdownMenuTrigger,
                },
                data: () => ({ open: true }),
                template: `
                    <DropdownMenu v-model:open="open">
                        <DropdownMenuTrigger as-child><button>Download</button></DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem>CSV</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>`,
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        await escape(document.querySelector('[data-slot="menu-content"]'));
        expect(state(wrapper).open).toBe(false);
        expect(heard).toEqual([true]);
        wrapper.unmount();
    });

    it("closes only a Select open over a Popover", async () => {
        const wrapper = mount(
            defineComponent({
                components: {
                    Popover,
                    PopoverContent,
                    PopoverTrigger,
                    Select,
                    SelectContent,
                    SelectItem,
                    SelectTrigger,
                    SelectValue,
                },
                data: () => ({ open: true, list: false, value: "a" }),
                template: `
                    <Popover v-model:open="open">
                        <PopoverTrigger as-child><button>Find</button></PopoverTrigger>
                        <PopoverContent>
                            <Select v-model="value" v-model:open="list">
                                <SelectTrigger aria-label="Basis"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="a" text-value="Filed">Filed</SelectItem>
                                    <SelectItem value="b" text-value="Now">Now</SelectItem>
                                </SelectContent>
                            </Select>
                        </PopoverContent>
                    </Popover>`,
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        state(wrapper).list = true;
        await settle();
        expect(document.querySelectorAll("[data-dismissable-layer]")).toHaveLength(2);
        await escape();
        expect(state(wrapper).list).toBe(false);
        expect(state(wrapper).open).toBe(true);
        expect(heard).toEqual([true]);
        wrapper.unmount();
    });

    it("closes a CommandDialog through its list and marks the key", async () => {
        const wrapper = mount(
            defineComponent({
                components: { CommandDialog, CommandInput, CommandItem, CommandList },
                data: () => ({ open: true }),
                template: `
                    <CommandDialog v-model:open="open">
                        <CommandInput placeholder="Find a place" />
                        <CommandList>
                            <CommandItem value="wake">Wake County</CommandItem>
                        </CommandList>
                    </CommandDialog>`,
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        await escape(document.querySelector('[role="dialog"] input'));
        expect(state(wrapper).open).toBe(false);
        expect(heard).toEqual([true]);
        wrapper.unmount();
    });

    it("closes only a Tooltip open over a Popover", async () => {
        const wrapper = mount(
            defineComponent({
                components: {
                    Popover,
                    PopoverContent,
                    PopoverTrigger,
                    Tooltip,
                    TooltipContent,
                    TooltipProvider,
                    TooltipTrigger,
                },
                data: () => ({ open: true, tip: false }),
                template: `
                    <Popover v-model:open="open">
                        <PopoverTrigger as-child><button>Find</button></PopoverTrigger>
                        <PopoverContent>
                            <TooltipProvider><Tooltip v-model:open="tip">
                                <TooltipTrigger as-child><button id="inner">Inner</button></TooltipTrigger>
                                <TooltipContent>Hint</TooltipContent>
                            </Tooltip></TooltipProvider>
                        </PopoverContent>
                    </Popover>`,
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        state(wrapper).tip = true;
        await settle();
        expect(document.querySelectorAll("[data-dismissable-layer]")).toHaveLength(2);
        await escape(document.getElementById("inner"));
        expect(state(wrapper).tip).toBe(false);
        expect(state(wrapper).open).toBe(true);
        expect(heard).toEqual([true]);
        wrapper.unmount();
    });

    it("closes a Popover that opens on hover and marks the key", async () => {
        const wrapper = mount(
            defineComponent({
                components: { Popover, PopoverContent, PopoverTrigger },
                data: () => ({ open: true }),
                template: `
                    <Popover v-model:open="open" trigger="hover">
                        <PopoverTrigger as-child><button>Find</button></PopoverTrigger>
                        <PopoverContent><button>Inside</button></PopoverContent>
                    </Popover>`,
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        expect(document.querySelector('[data-slot="popover-content"]')?.getAttribute("role")).toBe(
            "group",
        );
        await escape(document.body);
        expect(state(wrapper).open).toBe(false);
        expect(heard).toEqual([true]);
        wrapper.unmount();
    });

    it("closes only a Popover kept inside another, and marks the key", async () => {
        const wrapper = mount(
            defineComponent({
                components: { Popover, PopoverContent, PopoverTrigger },
                data: () => ({ outer: true, inner: false }),
                template: `
                    <Popover v-model:open="outer">
                        <PopoverTrigger as-child><button>Outer</button></PopoverTrigger>
                        <PopoverContent>
                            <Popover v-model:open="inner">
                                <PopoverTrigger as-child><button>Inner</button></PopoverTrigger>
                                <PopoverContent :portal="false"><button id="deep">Deep</button></PopoverContent>
                            </Popover>
                        </PopoverContent>
                    </Popover>`,
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await settle();
        state(wrapper).inner = true;
        await settle();
        await escape(document.getElementById("deep"));
        expect(state(wrapper).inner).toBe(false);
        expect(state(wrapper).outer).toBe(true);
        expect(heard).toEqual([true]);
        wrapper.unmount();
    });
});
