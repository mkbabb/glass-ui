<script setup lang="ts">
// (b) A popover trigger wrapped in a Tooltip, as fourier's About seat is authored.
// (d) Four seats with tooltips under a provider at 700 ms delay, 300 ms skip.
import { GlassDock, DockControl, DockSeparator } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { Popover, PopoverContent } from "@glass/components/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Bell, Home, Info, Search, Star } from "@lucide/vue";

const SEATS = [
    { label: "One", icon: Home },
    { label: "Two", icon: Search },
    { label: "Three", icon: Bell },
    { label: "Four", icon: Star },
];
</script>

<template>
    <div class="r2-page">
        <TooltipProvider :delay-duration="700" :skip-delay-duration="300">
            <GlassDock data-testid="r2-tips" aria-label="tips" :collapse="false">
                <Tooltip v-for="s in SEATS" :key="s.label">
                    <TooltipTrigger as-child>
                        <DockControl :aria-label="s.label" :data-testid="`r2-seat-${s.label}`"><component :is="s.icon" aria-hidden="true" /></DockControl>
                    </TooltipTrigger>
                    <TooltipContent :data-testid="`r2-tip-${s.label}`" side="bottom">{{ s.label }}</TooltipContent>
                </Tooltip>
                <DockSeparator />
                <Popover>
                    <Tooltip>
                        <TooltipTrigger as-child>
                            <DockTrigger for="popover" aria-label="About" data-testid="r2-about"><Info aria-hidden="true" /></DockTrigger>
                        </TooltipTrigger>
                        <TooltipContent side="bottom">About</TooltipContent>
                    </Tooltip>
                    <PopoverContent align="end" data-testid="r2-pop" class="w-56 text-small">A sketchbook for shapes and colour.</PopoverContent>
                </Popover>
            </GlassDock>
        </TooltipProvider>
    </div>
</template>

<style scoped>
.r2-page {
    display: flex;
    justify-content: center;
    padding-top: 96px;
}
</style>
