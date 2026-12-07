<script setup lang="ts">
// R70-6: one Escape against a stack of layers. ?k=place: sci's PlaceSheet (a page panel closed by a
// window keydown listener that respects defaultPrevented, added on mount) and its ToolDocks listener
// (which does not), holding a Select, a Popover and a menu with a submenu. ?k=sheet: the same three
// inside a glass Sheet (reka's Dialog). ?k=cmd: a CommandDialog. A window listener added on mount
// logs each Escape's defaultPrevented as the page's listeners see it. Added at the landing:
// ?k=tip, a Tooltip on a button inside an open Popover; ?k=hover, a Popover that opens on
// hover; ?k=nest, a Popover kept inside another (portal false). Each in the place panel.
import { onBeforeUnmount, onMounted, ref } from "vue";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@glass/components/menu";
import { Dialog } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { CommandDialog, CommandInput, CommandList, CommandItem } from "@glass/components/command";
import { Button } from "@glass/components/button";
const k = new URLSearchParams(location.search).get("k") ?? "place";
const place = ref(true);
const docks = ref(true);
const sheet = ref(k === "sheet");
const cmd = ref(k === "cmd");
const select = ref(false);
const popover = ref(false);
const menu = ref(false);
const sub = ref(false);
const value = ref("a");
const tip = ref(false);
const inner = ref(false);
const log: string[] = [];
function onPlace(e: KeyboardEvent): void {
    if (e.key === "Escape" && !e.defaultPrevented) place.value = false;
}
function onDocks(e: KeyboardEvent): void {
    if (e.key === "Escape" && docks.value) docks.value = false;
}
function onLog(e: KeyboardEvent): void {
    if (e.key === "Escape") log.push(`dp=${e.defaultPrevented}`);
}
onMounted(() => {
    window.addEventListener("keydown", onPlace);
    window.addEventListener("keydown", onDocks);
    window.addEventListener("keydown", onLog);
    window.__log = log;
    window.__m = {
        state: () => ({
            place: place.value,
            docks: docks.value,
            sheet: sheet.value,
            cmd: cmd.value,
            select: select.value,
            popover: popover.value,
            menu: menu.value,
            sub: sub.value,
            tip: tip.value,
            inner: inner.value,
            log: [...log],
        }),
        layers: () =>
            [...document.querySelectorAll("[data-dismissable-layer]")].map(
                (el) => `${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 2).join(".")}[${el.getAttribute("data-state") ?? "-"}]`,
            ),
    };
});
onBeforeUnmount(() => {
    window.removeEventListener("keydown", onPlace);
    window.removeEventListener("keydown", onDocks);
    window.removeEventListener("keydown", onLog);
});
</script>
<template>
    <div class="m-page" data-ready>
        <article v-if="k !== 'cmd'" id="place" class="glass-resting" style="padding: 20px; border-radius: 20px; display: grid; gap: 12px">
            <strong>{{ place ? "Wake County (sheet open)" : "sheet closed" }}</strong>
            <Dialog v-if="k === 'sheet'" v-model:open="sheet">
                <SheetContent side="right">
                    <div class="m-row" style="padding: 20px">
                        <Select v-model="value" v-model:open="select">
                            <SelectTrigger id="t-select" aria-label="Basis" style="min-inline-size: 8rem"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="a" text-value="Filed">Filed</SelectItem>
                                <SelectItem value="b" text-value="Now">Now</SelectItem>
                            </SelectContent>
                        </Select>
                        <Popover v-model:open="popover">
                            <PopoverTrigger as-child><Button id="t-popover" emphasis="quiet">Find</Button></PopoverTrigger>
                            <PopoverContent><p>Find a place</p></PopoverContent>
                        </Popover>
                        <DropdownMenu v-model:open="menu">
                            <DropdownMenuTrigger as-child><Button id="t-menu" emphasis="quiet">Download</Button></DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem>CSV</DropdownMenuItem>
                                <DropdownMenuSub v-model:open="sub">
                                    <DropdownMenuSubTrigger id="t-sub">More</DropdownMenuSubTrigger>
                                    <DropdownMenuSubContent><DropdownMenuItem>PDF</DropdownMenuItem></DropdownMenuSubContent>
                                </DropdownMenuSub>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </SheetContent>
            </Dialog>
            <div v-else-if="k === 'tip'" class="m-row">
                <Popover v-model:open="popover">
                    <PopoverTrigger as-child><Button id="t-popover" emphasis="quiet">Find</Button></PopoverTrigger>
                    <PopoverContent>
                        <TooltipProvider :delay-duration="0">
                            <Tooltip v-model:open="tip">
                                <TooltipTrigger as-child><Button id="t-tip" emphasis="quiet">Near me</Button></TooltipTrigger>
                                <TooltipContent>Use my location</TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </PopoverContent>
                </Popover>
            </div>
            <div v-else-if="k === 'hover'" class="m-row">
                <Popover v-model:open="popover" trigger="hover">
                    <PopoverTrigger as-child><Button id="t-popover" emphasis="quiet">Wake County</Button></PopoverTrigger>
                    <PopoverContent><p>Population 1.2 million</p></PopoverContent>
                </Popover>
            </div>
            <div v-else-if="k === 'nest'" class="m-row">
                <Popover v-model:open="popover">
                    <PopoverTrigger as-child><Button id="t-popover" emphasis="quiet">Find</Button></PopoverTrigger>
                    <PopoverContent>
                        <Popover v-model:open="inner">
                            <PopoverTrigger as-child><Button id="t-inner" emphasis="quiet">More</Button></PopoverTrigger>
                            <PopoverContent :portal="false"><Button id="t-deep" emphasis="quiet">Deep</Button></PopoverContent>
                        </Popover>
                    </PopoverContent>
                </Popover>
            </div>
            <div v-else class="m-row">
                <Select v-model="value" v-model:open="select">
                    <SelectTrigger id="t-select" aria-label="Basis" style="min-inline-size: 8rem"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="a" text-value="Filed">Filed</SelectItem>
                        <SelectItem value="b" text-value="Now">Now</SelectItem>
                    </SelectContent>
                </Select>
                <Popover v-model:open="popover">
                    <PopoverTrigger as-child><Button id="t-popover" emphasis="quiet">Find</Button></PopoverTrigger>
                    <PopoverContent><p>Find a place</p></PopoverContent>
                </Popover>
                <DropdownMenu v-model:open="menu">
                    <DropdownMenuTrigger as-child><Button id="t-menu" emphasis="quiet">Download</Button></DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>CSV</DropdownMenuItem>
                        <DropdownMenuSub v-model:open="sub">
                            <DropdownMenuSubTrigger id="t-sub">More</DropdownMenuSubTrigger>
                            <DropdownMenuSubContent><DropdownMenuItem>PDF</DropdownMenuItem></DropdownMenuSubContent>
                        </DropdownMenuSub>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </article>
        <CommandDialog v-else v-model:open="cmd">
            <CommandInput placeholder="Find a place" />
            <CommandList>
                <CommandItem value="wake">Wake County</CommandItem>
                <CommandItem value="durham">Durham County</CommandItem>
            </CommandList>
        </CommandDialog>
    </div>
</template>
