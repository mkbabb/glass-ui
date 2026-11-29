<script setup lang="ts">
// The repin-ink witness page: one cell per load, /?ink=1&s=<cell>&bg=<page>.
// Copied into <tree>/demo/__ink/ by build-tree.sh.
//   select   a Select with a description under every row, over a page of colour `bg`
//            (at 390 it opens as the sheet on the firm plate)
//   menu     a dock's DropdownMenu over a page of colour `bg`: a label, four rows, a
//            shortcut on each (at 390 the firm plate; wider, the overlay plate)
//   anim     tw-animate elements entered and left on a press: keyframes' timeline host
//            classes, a slide, a zoom, a spin, a reka-style data-state pair, and a spinner
//            that also carries a state variant (mounted on the press)
//   chev     the dock trigger's chevron, the disclosure's (Accordion) and a Select
//            trigger's, each opened and closed on a press
//   config   a Configurator layer opened and closed on its own trigger, a line under it
//   tooltip  a Tooltip opened by hover and by focus
//   scrim    a Dialog's scrim (the `sheet-animate` fade)
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Configurator, ConfiguratorLayer } from "@glass/components/configurator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuShortcut,
} from "@glass/components/menu";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "select";
const bg = params.get("bg") ?? "";
const PAGES: Record<string, string> = {
    dark: "oklch(0.25 0.1 260)",
    light: "oklch(0.92 0.06 95)",
    spec: "oklch(35% 0.12 250)",
    "spec-dark": "oklch(90% 0.1 95)",
    black: "#000",
    white: "#fff",
    blue: "#00f",
    yellow: "#ff0",
};
const pageColour = PAGES[bg] ?? (bg ? decodeURIComponent(bg) : "");
const stripes = bg === "stripes";
// `delay`: the tooltip provider's delay (0 opens `instant-open`, more opens `delayed-open`).
const delay = Number(params.get("delay") ?? "0");

const rows = [
    ["oklch", "OKLCh", "Perceptual lightness, chroma and hue"],
    ["oklab", "OKLab", "Perceptual lightness and two opponent axes"],
    ["hsl", "HSL", "Hue, saturation and lightness of sRGB"],
    ["hsv", "HSV", "Hue, saturation and value of sRGB"],
    ["lab", "Lab", "CIE lightness and two opponent axes"],
    ["rgb", "RGB", "The red, green and blue of sRGB"],
];
const value = ref("oklch");
const dockValue = ref("oklch");
const trigValue = ref("oklch");
const shown = ref(false);
const open = ref(false);
</script>

<template>
    <div
        class="ink-page"
        :class="{ 'ink-stripes': stripes }"
        :style="pageColour ? { background: pageColour } : undefined"
        :data-cell="s"
    >
        <template v-if="s === 'select'">
            <p class="ink-copy">The page behind the plate.</p>
            <div class="ink-foot">
                <Select v-model="value">
                    <SelectTrigger data-testid="trigger" class="w-56">
                        <SelectValue placeholder="Space" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem v-for="[v, name, desc] in rows" :key="v" :value="v">
                            {{ name }}
                            <template #description>
                                <span class="ink-desc text-xs text-muted-foreground">{{ desc }}</span>
                            </template>
                        </SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </template>

        <template v-else-if="s === 'menu'">
            <p class="ink-copy">The page behind the plate.</p>
            <div class="ink-foot">
                <GlassDock :collapse="false" aria-label="Tools" class="ink-dock">
                    <DropdownMenu>
                        <DockTrigger for="dropdown" data-testid="menu-trigger">
                            <span>Account</span>
                        </DockTrigger>
                        <DropdownMenuContent align="start">
                            <DropdownMenuLabel>Signed in</DropdownMenuLabel>
                            <DropdownMenuItem v-for="[v, name] in rows.slice(0, 4)" :key="v">
                                <span class="ink-name">{{ name }}</span>
                                <DropdownMenuShortcut>⌘{{ v[0]!.toUpperCase() }}</DropdownMenuShortcut>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </GlassDock>
            </div>
        </template>

        <template v-else-if="s === 'anim'">
            <Button data-testid="toggle" @click="shown = !shown">Toggle</Button>
            <div class="ink-anim-row">
                <div
                    data-testid="host"
                    class="ink-box"
                    :class="shown ? 'animate-in fade-in slide-in-from-right-2 duration-fast' : 'animate-out fade-out slide-out-to-right-2 duration-fast fill-mode-forwards'"
                >host</div>
                <div
                    data-testid="slide"
                    class="ink-box"
                    :class="shown ? 'animate-in fade-in slide-in-from-right-2' : 'animate-out fade-out slide-out-to-right-2 fill-mode-forwards'"
                >slide</div>
                <div
                    data-testid="zoom"
                    class="ink-box"
                    :class="shown ? 'animate-in fade-in zoom-in-50' : 'animate-out fade-out zoom-out-50 fill-mode-forwards'"
                >zoom</div>
                <div
                    data-testid="spin"
                    class="ink-box"
                    :class="shown ? 'animate-in fade-in spin-in-90 duration-300' : 'animate-out fade-out spin-out-90 duration-300 fill-mode-forwards'"
                >spin</div>
                <div
                    data-testid="state"
                    class="ink-box data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 data-[state=open]:slide-in-from-top-2 data-[state=closed]:slide-out-to-top-2 fill-mode-forwards"
                    :data-state="shown ? 'open' : 'closed'"
                >state</div>
                <div
                    v-if="shown"
                    data-testid="spinner"
                    class="ink-box animate-spin data-[state=open]:animate-in data-[state=open]:fade-in"
                    data-state="idle"
                >spinner</div>
            </div>
        </template>

        <template v-else-if="s === 'chev'">
            <GlassDock :collapse="false" aria-label="Tools" class="ink-dock">
                <Select v-model="dockValue">
                    <DockTrigger for="select" aria-label="Space" data-testid="dock-trigger">
                        <SelectValue placeholder="Space" />
                    </DockTrigger>
                    <SelectContent>
                        <SelectItem v-for="[v, name] in rows" :key="v" :value="v">{{ name }}</SelectItem>
                    </SelectContent>
                </Select>
            </GlassDock>
            <Accordion type="single" collapsible class="ink-accordion">
                <AccordionItem value="one">
                    <AccordionTrigger data-testid="disclosure">Details</AccordionTrigger>
                    <AccordionContent>Two lines of detail under the trigger.</AccordionContent>
                </AccordionItem>
            </Accordion>
            <Select v-model="trigValue">
                <SelectTrigger data-testid="select-trigger" class="w-56">
                    <SelectValue placeholder="Space" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="[v, name] in rows" :key="v" :value="v">{{ name }}</SelectItem>
                </SelectContent>
            </Select>
        </template>

        <template v-else-if="s === 'config'">
            <Configurator class="ink-config">
                <ConfiguratorLayer label="Body" :default-open="false" data-testid="layer">
                    <div v-for="[v, name, desc] in rows" :key="v" class="ink-config-row">
                        <strong>{{ name }}</strong> {{ desc }}
                    </div>
                </ConfiguratorLayer>
            </Configurator>
            <p data-testid="below" class="ink-config-row">The line under the layer.</p>
        </template>

        <template v-else-if="s === 'tooltip'">
            <TooltipProvider :delay-duration="delay">
                <Tooltip>
                    <TooltipTrigger as-child>
                        <Button data-testid="tip-trigger">Hint</Button>
                    </TooltipTrigger>
                    <TooltipContent>A short hint</TooltipContent>
                </Tooltip>
                <GlassDock :collapse="false" aria-label="Tools" class="ink-dock">
                    <Tooltip>
                        <TooltipTrigger as-child>
                            <Button data-testid="dock-tip-trigger">Seat</Button>
                        </TooltipTrigger>
                        <TooltipContent>A seat's hint</TooltipContent>
                    </Tooltip>
                </GlassDock>
            </TooltipProvider>
            <Button data-testid="before">Before</Button>
        </template>

        <template v-else-if="s === 'scrim'">
            <Dialog v-model:open="open">
                <DialogTrigger as-child>
                    <Button data-testid="dialog-trigger">Open</Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogTitle>A dialog</DialogTitle>
                    <p>Its scrim fades behind it.</p>
                </DialogContent>
            </Dialog>
        </template>
    </div>
</template>

<style>
.ink-page {
    min-height: 100vh;
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    gap: 24px;
    align-items: flex-start;
}
.ink-stripes {
    background: repeating-linear-gradient(0deg, #111 0 24px, #f4f1ea 24px 48px);
}
.ink-copy {
    font-size: 1.25rem;
}
.ink-foot {
    margin-top: auto;
    padding-bottom: 32px;
}
.ink-anim-row {
    display: flex;
    gap: 16px;
}
.ink-box {
    width: 96px;
    height: 64px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    background: var(--card);
    color: var(--foreground);
}
.ink-dock {
    position: relative;
}
.ink-accordion {
    width: 320px;
}
.ink-config {
    width: 340px;
}
.ink-config-row {
    padding: 6px 0;
}
</style>
