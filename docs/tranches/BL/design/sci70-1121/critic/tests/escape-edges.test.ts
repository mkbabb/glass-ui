// The critic's Escape edges for the sci70 lane (happy-dom). Run in a snapshot of the cure and of the base.
import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { defineComponent, nextTick } from "vue";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { appendFileSync } from "node:fs";
import { ContextMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { registerShortcut } from "@glass/composables/keyboard/useKeyboardShortcuts";

let heard: boolean[] = [];
const page = (e: KeyboardEvent) => {
    if (e.key === "Escape") heard.push(e.defaultPrevented);
};
beforeEach(() => {
    heard = [];
    window.addEventListener("keydown", page);
});
afterEach(() => {
    window.removeEventListener("keydown", page);
    document.body.innerHTML = "";
});
async function settle() {
    for (let i = 0; i < 3; i++) {
        await nextTick();
        await flushPromises();
    }
}
async function escape(from: Element | null = document.activeElement) {
    (from ?? document.body).dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
    );
    await settle();
}
const vm = (w: { vm: unknown }) => w.vm as Record<string, unknown>;
const opts = { attachTo: document.body, global: { stubs: { teleport: false } } };

describe("critic: Escape edges", () => {
    it("a Tooltip open over a Popover", async () => {
        const w = mount(
            defineComponent({
                components: { Popover, PopoverContent, PopoverTrigger, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger },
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
            opts,
        );
        await settle();
        vm(w).tip = true;
        await settle();
        const layers = document.querySelectorAll("[data-dismissable-layer]").length;
        await escape(document.getElementById("inner"));
        appendFileSync(process.env.EDGE_OUT ?? "/dev/null", "TOOLTIP-OVER-POPOVER" + " " + JSON.stringify({ layers, tip: vm(w).tip, popover: vm(w).open, heard }) + "\n");
        w.unmount();
    });

    it("a Popover its host holds open (controlled, ignores the close)", async () => {
        let fired = 0;
        const off = registerShortcut("Escape", () => fired++);
        const w = mount(
            defineComponent({
                components: { Popover, PopoverContent, PopoverTrigger },
                template: `
                    <Popover :open="true">
                        <PopoverTrigger as-child><button>Find</button></PopoverTrigger>
                        <PopoverContent><button>Inside</button></PopoverContent>
                    </Popover>`,
            }),
            opts,
        );
        await settle();
        await escape(document.body);
        await escape(document.body);
        appendFileSync(process.env.EDGE_OUT ?? "/dev/null", "HELD-OPEN-POPOVER" + " " + JSON.stringify({ heard, registryFired: fired, open: !!document.querySelector('[data-state="open"][data-dismissable-layer], [data-dismissable-layer] [data-state="open"]') }) + "\n");
        off?.();
        w.unmount();
    });

    it("an inline Command list on the page, focus elsewhere", async () => {
        let fired = 0;
        const off = registerShortcut("Escape", () => fired++);
        const w = mount(
            defineComponent({
                components: { Command, CommandInput, CommandItem, CommandList },
                template: `
                    <div><input id="elsewhere" />
                    <Command aria-label="Find">
                        <CommandInput placeholder="Find" />
                        <CommandList><CommandItem value="wake">Wake</CommandItem></CommandList>
                    </Command></div>`,
            }),
            opts,
        );
        await settle();
        const before = document.querySelectorAll("[data-dismissable-layer]").length;
        await escape(document.getElementById("elsewhere"));
        const after = document.querySelectorAll('[data-dismissable-layer]:not([data-state="closed"])').length;
        appendFileSync(process.env.EDGE_OUT ?? "/dev/null", "INLINE-COMMAND" + " " + JSON.stringify({ before, after, heard, registryFired: fired }) + "\n");
        off?.();
        w.unmount();
    });
    it("a ContextMenu opened from its region", async () => {
        const w = mount(
            defineComponent({
                components: { ContextMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger },
                template: `
                    <ContextMenu>
                        <DropdownMenuTrigger as-child><div id="region" style="width:200px;height:100px">Region</div></DropdownMenuTrigger>
                        <DropdownMenuContent><DropdownMenuItem>Copy</DropdownMenuItem></DropdownMenuContent>
                    </ContextMenu>`,
            }),
            opts,
        );
        await settle();
        document.getElementById("region")!.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 20, clientY: 20 }));
        await settle();
        const openBefore = document.querySelectorAll('[data-slot="menu-content"]').length;
        await escape(document.querySelector('[data-slot="menu-content"]'));
        const openAfter = document.querySelectorAll('[data-slot="menu-content"][data-state="open"]').length;
        appendFileSync(process.env.EDGE_OUT ?? "/dev/null", "CONTEXT-MENU " + JSON.stringify({ openBefore, openAfter, heard }) + "\n");
        w.unmount();
    });
    it("a Popover with portal false inside another Popover", async () => {
        const w = mount(
            defineComponent({
                components: { Popover, PopoverContent, PopoverTrigger },
                data: () => ({ outer: true, inner: false }),
                template: `
                    <Popover v-model:open="outer">
                        <PopoverTrigger as-child><button>Outer</button></PopoverTrigger>
                        <PopoverContent>
                            <Popover v-model:open="inner">
                                <PopoverTrigger as-child><button id="innerTrigger">Inner</button></PopoverTrigger>
                                <PopoverContent :portal="false"><button id="deep">Deep</button></PopoverContent>
                            </Popover>
                        </PopoverContent>
                    </Popover>`,
            }),
            opts,
        );
        await settle();
        vm(w).inner = true;
        await settle();
        const layers = document.querySelectorAll("[data-dismissable-layer]").length;
        await escape(document.getElementById("deep") ?? document.body);
        appendFileSync(process.env.EDGE_OUT ?? "/dev/null", "NONPORTAL-IN-POPOVER " + JSON.stringify({ layers, outer: vm(w).outer, inner: vm(w).inner, heard }) + "\n");
        w.unmount();
    });
});
