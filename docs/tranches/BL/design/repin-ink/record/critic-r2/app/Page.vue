<script setup lang="ts">
// The round-2 critic's page: one cell per load, /?critic=1&s=<cell>&bg=<page>&scheme=<s>.
//   select     a narrow Select with a description under every row, a group label and a
//              disabled row (at 390 the sheet on the firm plate)
//   menu       a dock's DropdownMenu: a label, four rows with a shortcut, a checkbox row,
//              a disabled row (at 390 the firm plate)
//   menu-free  the same menu outside a dock (never the firm plate)
//   anim       tw-animate: keyframes' host classes, a slide with no fade, a spinner with an
//              active state variant
//   chev       the dock select trigger's, the Accordion's and the Select trigger's chevron
//   config     a Configurator layer and a line under it
//   tooltip    a Tooltip, by hover (delay 400) and by focus
//   scrim      a Dialog's scrim (sheet-animate)
import { ref } from "vue";
import { Button } from "@glass/components/button";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@glass/components/select";
import { GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Configurator, ConfiguratorLayer } from "@glass/components/configurator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@glass/components/menu";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "select";
const bg = params.get("bg") ?? "";
const PAGES: Record<string, string> = {
    dark: "oklch(0.25 0.1 260)",
    light: "oklch(0.92 0.06 95)",
    black: "#000",
    white: "#fff",
    checker: "repeating-conic-gradient(#000 0 25%, #fff 0 50%) 0 0 / 12px 12px",
    ramp: "linear-gradient(#fff 0 40%, #000 100%)",
    rampdown: "linear-gradient(#000 0 40%, #fff 100%)",
    red: "#d00",
};
const page = PAGES[bg] ?? "";
const rows = [
    ["oklch", "OKLCh", "Perceptual lightness, chroma and hue"],
    ["oklab", "OKLab", "Perceptual lightness and two opponent axes"],
    ["hsl", "HSL", "Hue, saturation and lightness of sRGB"],
    ["hsv", "HSV", "Hue, saturation and value of sRGB"],
    ["lab", "Lab", "CIE lightness and two opponent axes"],
];
const value = ref("hsl");
const dockValue = ref("oklch");
const trigValue = ref("oklch");
const shown = ref(false);
const checked = ref(true);
const open = ref(false);
</script>

<template>
    <div class="cr-page" :style="page ? { background: page } : undefined" :data-cell="s">
        <template v-if="s === 'select'">
            <p class="cr-copy">The page behind the plate, a line of copy.</p>
            <div class="cr-foot">
                <Select v-model="value">
                    <SelectTrigger data-testid="trigger" class="w-56"><SelectValue placeholder="Space" /></SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Spaces</SelectLabel>
                            <SelectItem v-for="[v, name, desc] in rows" :key="v" :value="v">
                                {{ name }}
                                <template #description>
                                    <span class="cr-desc text-xs text-muted-foreground">{{ desc }}</span>
                                </template>
                            </SelectItem>
                            <SelectItem value="xyz" disabled>
                                XYZ
                                <template #description>
                                    <span class="cr-desc-disabled text-xs text-muted-foreground">CIE tristimulus</span>
                                </template>
                            </SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        </template>

        <template v-else-if="s === 'menu' || s === 'menu-free'">
            <p class="cr-copy">The page behind the plate, a line of copy.</p>
            <div class="cr-foot">
                <GlassDock v-if="s === 'menu'" :collapse="false" aria-label="Tools" class="cr-dock">
                    <DropdownMenu>
                        <DockTrigger for="dropdown" data-testid="menu-trigger"><span>Account</span></DockTrigger>
                        <DropdownMenuContent align="start">
                            <DropdownMenuLabel>Signed in</DropdownMenuLabel>
                            <DropdownMenuItem v-for="[v, name] in rows.slice(0, 4)" :key="v">
                                <span class="cr-name">{{ name }}</span>
                                <DropdownMenuShortcut>⌘{{ v[0]!.toUpperCase() }}</DropdownMenuShortcut>
                            </DropdownMenuItem>
                            <DropdownMenuCheckboxItem v-model="checked">
                                <span class="cr-name">Snap</span>
                                <DropdownMenuShortcut>⇧S</DropdownMenuShortcut>
                            </DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </GlassDock>
                <DropdownMenu v-else>
                    <DropdownMenuTrigger as-child>
                        <Button data-testid="menu-trigger">Account</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                        <DropdownMenuLabel>Signed in</DropdownMenuLabel>
                        <DropdownMenuItem v-for="[v, name] in rows.slice(0, 4)" :key="v">
                            <span class="cr-name">{{ name }}</span>
                            <DropdownMenuShortcut>⌘{{ v[0]!.toUpperCase() }}</DropdownMenuShortcut>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </template>

        <template v-else-if="s === 'anim'">
            <Button data-testid="toggle" @click="shown = !shown">Toggle</Button>
            <div class="cr-row">
                <div
                    data-testid="host"
                    class="cr-box"
                    :class="shown ? 'animate-in fade-in slide-in-from-right-2 duration-fast' : 'animate-out fade-out slide-out-to-right-2 duration-fast fill-mode-forwards'"
                >host</div>
                <div
                    data-testid="slide-only"
                    class="cr-box"
                    :class="shown ? 'animate-in slide-in-from-top-4' : 'opacity-0'"
                >slide</div>
                <div
                    v-if="shown"
                    data-testid="spinner-open"
                    class="cr-box animate-spin data-[state=open]:animate-in data-[state=open]:fade-in"
                    data-state="open"
                >spin</div>
            </div>
        </template>

        <template v-else-if="s === 'chev'">
            <GlassDock :collapse="false" aria-label="Tools" class="cr-dock">
                <Select v-model="dockValue">
                    <DockTrigger for="select" aria-label="Space" data-testid="dock-trigger"><SelectValue placeholder="Space" /></DockTrigger>
                    <SelectContent>
                        <SelectItem v-for="[v, name] in rows" :key="v" :value="v">{{ name }}</SelectItem>
                    </SelectContent>
                </Select>
            </GlassDock>
            <Accordion type="single" collapsible class="cr-acc">
                <AccordionItem value="one">
                    <AccordionTrigger data-testid="disclosure">Details</AccordionTrigger>
                    <AccordionContent>Two lines of detail under the trigger.</AccordionContent>
                </AccordionItem>
            </Accordion>
            <Select v-model="trigValue">
                <SelectTrigger data-testid="select-trigger" class="w-56"><SelectValue placeholder="Space" /></SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="[v, name] in rows" :key="v" :value="v">{{ name }}</SelectItem>
                </SelectContent>
            </Select>
        </template>

        <template v-else-if="s === 'config'">
            <Configurator class="cr-config">
                <ConfiguratorLayer label="Body" :default-open="false" data-testid="layer">
                    <div v-for="[v, name, desc] in rows" :key="v" class="cr-config-row"><strong>{{ name }}</strong> {{ desc }}</div>
                </ConfiguratorLayer>
            </Configurator>
            <p data-testid="below" class="cr-config-row">The line under the layer.</p>
        </template>

        <template v-else-if="s === 'tooltip'">
            <TooltipProvider :delay-duration="400">
                <Tooltip>
                    <TooltipTrigger as-child><Button data-testid="tip-trigger">Hint</Button></TooltipTrigger>
                    <TooltipContent>A short hint</TooltipContent>
                </Tooltip>
            </TooltipProvider>
            <Button data-testid="before">Before</Button>
        </template>

        <template v-else-if="s === 'scrim'">
            <Dialog v-model:open="open">
                <DialogTrigger as-child><Button data-testid="dialog-trigger">Open</Button></DialogTrigger>
                <DialogContent>
                    <DialogTitle>A dialog</DialogTitle>
                    <p>Its scrim fades behind it.</p>
                </DialogContent>
            </Dialog>
        </template>
    </div>
</template>

<style>
.cr-page { min-height: 100vh; padding: 24px 16px; display: flex; flex-direction: column; gap: 24px; align-items: flex-start; }
.cr-copy { font-size: 1.25rem; }
.cr-foot { margin-top: auto; padding-bottom: 32px; }
.cr-row { display: flex; gap: 16px; }
.cr-box { width: 96px; height: 64px; display: grid; place-items: center; border-radius: 12px; background: var(--card); color: var(--foreground); }
.cr-dock { position: relative; }
.cr-acc { width: 320px; }
.cr-config { width: 340px; }
.cr-config-row { padding: 6px 0; }
</style>
