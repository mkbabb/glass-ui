<script setup lang="ts">
// ?mode=pad&pad=N: a hint over a trigger at the inline end, kept N px from the edge.
// ?mode=ref: a hint with no trigger, placed against a point at (300, 400).
import { ref } from "vue";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
const q = new URLSearchParams(location.search);
const mode = q.get("mode") ?? "pad";
const pad = Number(q.get("pad") ?? 40);
const open = ref(false);
const point = {
    getBoundingClientRect: () =>
        ({ x: 300, y: 400, width: 0, height: 0, top: 400, right: 300, bottom: 400, left: 300, toJSON() {} }) as DOMRect,
};
window.__m = { open: () => (open.value = true), close: () => (open.value = false) };
</script>

<template>
    <div class="m-page" data-ready style="justify-items: end; padding-inline: 2px; padding-block-start: 160px">
        <TooltipProvider :delay-duration="0">
            <Tooltip v-if="mode === 'pad'" v-model:open="open">
                <TooltipTrigger as-child><button type="button" class="m-btn" data-t>Hint</button></TooltipTrigger>
                <TooltipContent side="top" :collision-padding="pad" data-w-tip>A long hint for the trigger that sits right at the edge of the viewport, wide enough to wrap</TooltipContent>
            </Tooltip>
            <Tooltip v-else v-model:open="open">
                <TooltipContent side="top" :reference="point" data-w-tip>Wake County</TooltipContent>
            </Tooltip>
        </TooltipProvider>
    </div>
</template>
