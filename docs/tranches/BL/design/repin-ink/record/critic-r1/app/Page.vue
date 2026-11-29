<script setup lang="ts">
// The round-1 critic's witness page: one cell per load, /?crit=1&s=<cell>&bg=<page>&scheme=<s>.
// Copied into <tree>/demo/__crit/ by build-tree.sh.
//   select   a narrow Select with a description under every row (the firm plate at 390)
//   menu     a dock's menu at 390 (the firm plate): a label, rows, a shortcut
//   anim     tw-animate: keyframes' timeline host classes, a zoom, a spin, a reka-style
//            data-state pair, and a spinner that also carries a state variant
//   chev     the dock trigger's, the Accordion's and the Select's chevrons
//   config   a Configurator layer with a line under it
//   tooltip  a Tooltip opened by hover and by focus
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuShortcut,
} from "@glass/components/menu";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Configurator, ConfiguratorLayer } from "@glass/components/configurator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";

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
const pageColour = PAGES[bg] ?? "";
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
</script>

<template>
    <div class="crit-page" :style="pageColour ? { background: pageColour } : undefined" :data-cell="s">
        <template v-if="s === 'select'">
            <p class="crit-copy">The page behind the plate.</p>
            <div class="crit-foot">
                <Select v-model="value">
                    <SelectTrigger data-testid="trigger" class="w-56">
                        <SelectValue placeholder="Space" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem v-for="[v, name, desc] in rows" :key="v" :value="v">
                            {{ name }}
                            <template #description>
                                <span class="crit-desc text-xs text-muted-foreground">{{ desc }}</span>
                            </template>
                        </SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </template>

        <template v-else-if="s === 'menu'">
            <p class="crit-copy">The page behind the plate.</p>
            <div class="crit-foot">
                <GlassDock :collapse="false" aria-label="Tools" class="crit-dock">
                    <DropdownMenu>
                        <DockTrigger for="dropdown" data-testid="menu-trigger">
                            <span class="text-small">Account</span>
                        </DockTrigger>
                        <DropdownMenuContent align="start">
                            <DropdownMenuLabel>Signed in as mbabb</DropdownMenuLabel>
                            <DropdownMenuItem v-for="[v, name] in rows.slice(0, 4)" :key="v">
                                <span class="crit-name">{{ name }}</span>
                                <DropdownMenuShortcut>⌘{{ v[0]!.toUpperCase() }}</DropdownMenuShortcut>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </GlassDock>
            </div>
        </template>

        <template v-else-if="s === 'anim'">
            <Button data-testid="toggle" @click="shown = !shown">Toggle</Button>
            <div class="crit-anim-row">
                <div
                    data-testid="host"
                    class="crit-box"
                    :class="shown ? 'animate-in fade-in slide-in-from-right-2 duration-fast' : 'animate-out fade-out slide-out-to-right-2 duration-fast fill-mode-forwards'"
                >host</div>
                <div
                    data-testid="zoom"
                    class="crit-box"
                    :class="shown ? 'animate-in fade-in zoom-in-50' : 'animate-out fade-out zoom-out-50 fill-mode-forwards'"
                >zoom</div>
                <div
                    data-testid="spin"
                    class="crit-box"
                    :class="shown ? 'animate-in fade-in spin-in-90 duration-300' : 'animate-out fade-out spin-out-90 duration-300 fill-mode-forwards'"
                >spin</div>
                <div
                    data-testid="state"
                    class="crit-box data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 data-[state=open]:slide-in-from-top-2 fill-mode-forwards"
                    :data-state="shown ? 'open' : 'closed'"
                >state</div>
                <div
                    data-testid="spinner"
                    class="crit-box animate-spin data-[state=open]:animate-in data-[state=open]:fade-in"
                    data-state="idle"
                >spinner</div>
            </div>
        </template>

        <template v-else-if="s === 'chev'">
            <GlassDock :collapse="false" aria-label="Tools" class="crit-dock">
                <Select v-model="dockValue">
                    <DockTrigger for="select" aria-label="Space" data-testid="dock-trigger">
                        <SelectValue placeholder="Space" />
                    </DockTrigger>
                    <SelectContent>
                        <SelectItem v-for="[v, name] in rows" :key="v" :value="v">{{ name }}</SelectItem>
                    </SelectContent>
                </Select>
            </GlassDock>
            <Accordion type="single" collapsible class="crit-accordion">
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
            <Configurator class="crit-config">
                <ConfiguratorLayer label="Body" :default-open="false" data-testid="layer">
                    <div v-for="[v, name, desc] in rows" :key="v" class="crit-config-row">
                        <strong>{{ name }}</strong> {{ desc }}
                    </div>
                </ConfiguratorLayer>
            </Configurator>
            <p data-testid="below" class="crit-below">The line under the layer.</p>
        </template>

        <template v-else-if="s === 'tooltip'">
            <TooltipProvider :delay-duration="delay">
                <Tooltip>
                    <TooltipTrigger as-child>
                        <Button data-testid="tip-trigger">Hint</Button>
                    </TooltipTrigger>
                    <TooltipContent>A short hint</TooltipContent>
                </Tooltip>
            </TooltipProvider>
            <Button data-testid="before">Before</Button>
        </template>
    </div>
</template>

<style>
.crit-page {
    min-height: 100vh;
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    gap: 24px;
    align-items: flex-start;
}
.crit-copy {
    font-size: 1.25rem;
}
.crit-foot {
    margin-top: auto;
    padding-bottom: 32px;
}
.crit-anim-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}
.crit-box {
    width: 80px;
    height: 56px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    background: var(--card);
    color: var(--foreground);
}
.crit-dock {
    position: relative;
}
.crit-accordion {
    width: 320px;
}
.crit-config {
    width: 340px;
}
.crit-config-row {
    padding: 6px 0;
}
</style>
