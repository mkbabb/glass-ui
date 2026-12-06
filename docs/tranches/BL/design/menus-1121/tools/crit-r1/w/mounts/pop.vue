<script setup lang="ts">
// A Popover holding a Tooltip (the tooltip must stand above it); a hover note with a link (?hover=1); a
// PopoverTrigger nested in a TooltipTrigger (?nest=1).
import { ref } from "vue";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
const q = new URLSearchParams(location.search);
const open = ref(false);
const tip = ref(false);
window.__m = { open: () => (open.value = true), close: () => (open.value = false), tip: () => (tip.value = true) };
</script>

<template>
    <div class="m-page m-center" data-ready>
        <div v-if="q.get('behind')" class="m-behind" aria-hidden="true">
            A headline the page sets behind the panel, in heavy type, line after line. A headline the page sets behind the panel, in heavy type, line after line.
        </div>
        <div class="m-front">
            <TooltipProvider v-if="q.get('nest')" :delay-duration="0">
                <Popover v-model:open="open">
                    <Tooltip>
                        <TooltipTrigger as-child>
                            <PopoverTrigger as-child><button type="button" class="m-btn" data-t>Nested trigger</button></PopoverTrigger>
                        </TooltipTrigger>
                        <TooltipContent>A hint on the trigger</TooltipContent>
                    </Tooltip>
                    <PopoverContent data-panel><p>The panel under a nested trigger.</p></PopoverContent>
                </Popover>
            </TooltipProvider>
            <Popover v-else-if="!q.get('hover')" v-model:open="open">
                <PopoverTrigger as-child><button type="button" class="m-btn" data-t>Open the panel</button></PopoverTrigger>
                <PopoverContent data-panel>
                    <p>The panel's body text, a line or two long.</p>
                    <TooltipProvider :delay-duration="0">
                        <Tooltip v-model:open="tip">
                            <TooltipTrigger as-child><button type="button" class="m-btn" data-tt>Hint</button></TooltipTrigger>
                            <TooltipContent side="bottom" data-tip>The hint over the panel</TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </PopoverContent>
            </Popover>
            <template v-else>
                <button type="button" class="m-btn" data-before>Before</button>
                <Popover trigger="hover">
                    <PopoverTrigger as-child><button type="button" class="m-btn" data-t>@fourier</button></PopoverTrigger>
                    <PopoverContent aria-label="Joseph Fourier" data-panel>
                        <p>Heat, and the series named after him.</p>
                        <a href="#profile" data-link>Read the profile</a>
                    </PopoverContent>
                </Popover>
                <button type="button" class="m-btn" data-after>After</button>
            </template>
        </div>
    </div>
</template>
