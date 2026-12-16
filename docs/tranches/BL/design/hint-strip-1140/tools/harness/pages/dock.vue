<script setup lang="ts">
// A dock's seats with hints, as keyframes.js seats them (ChromeDock.vue, MbabbMenu.vue),
// without its gate: an icon DockControl, a DockTrigger that opens a menu, the theme
// toggle at the dock's size, and the folded face, each the trigger of a Tooltip.
//   closed   the dock mounts folded and opens on a tap on its face (keyframes.js's form)
//   fixed    the dock never folds, so each seat is tapped where it stands
import { ref } from "vue";
import { Home, Layers, Sparkles } from "@lucide/vue";
import { GlassDock, DockControl, DockSeparator } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";

defineProps<{ which: string }>();

const menuOpen = ref(false);
const presses = ref<Record<string, number>>({});
const press = (k: string) => (presses.value[k] = (presses.value[k] ?? 0) + 1);
</script>

<template>
    <TooltipProvider>
        <section class="d-section">
            <GlassDock :collapse="which === 'fixed' ? false : 'closed'" :fit-content="true" aria-label="Chrome">
                <Tooltip>
                    <TooltipTrigger as-child>
                        <DockControl shape="icon" aria-label="Home" data-seat="home" @click="press('home')">
                            <Home class="dock-glyph" aria-hidden="true" />
                        </DockControl>
                    </TooltipTrigger>
                    <TooltipContent data-hint="home">Home</TooltipContent>
                </Tooltip>
                <DockSeparator />
                <DropdownMenu v-model:open="menuOpen">
                    <Tooltip>
                        <TooltipTrigger as-child>
                            <DockTrigger for="dropdown" aria-label="Surfaces" data-seat="menu">
                                <Layers class="dock-glyph" aria-hidden="true" />
                            </DockTrigger>
                        </TooltipTrigger>
                        <TooltipContent data-hint="menu">Surfaces</TooltipContent>
                    </Tooltip>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem data-item="one" @select="press('item')">One surface</DropdownMenuItem>
                        <DropdownMenuItem>Another surface</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <Tooltip>
                    <TooltipTrigger as-child>
                        <DarkModeToggle size="dock" aria-label="Dark mode" data-seat="theme" />
                    </TooltipTrigger>
                    <TooltipContent data-hint="theme">Dark mode</TooltipContent>
                </Tooltip>
                <template #collapsed>
                    <Tooltip>
                        <TooltipTrigger as-child>
                            <DockControl aria-label="Scene" data-seat="face">
                                <Sparkles class="dock-glyph" aria-hidden="true" />
                            </DockControl>
                        </TooltipTrigger>
                        <TooltipContent data-hint="face">Scene</TooltipContent>
                    </Tooltip>
                </template>
            </GlassDock>
            <output data-testid="presses">{{ presses }}</output>
        </section>
    </TooltipProvider>
</template>

<style>
.d-section {
    margin: 260px auto 0;
    width: fit-content;
    display: grid;
    justify-items: center;
    gap: 160px;
}
</style>
