<script setup lang="ts">
// A Tooltip with a long hint, its trigger at the viewport's inline end (?at=end) or start (?at=start).
import { ref } from "vue";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
const q = new URLSearchParams(location.search);
const at = q.get("at") ?? "end";
const open = ref(false);
window.__m = { open: () => (open.value = true), close: () => (open.value = false) };
</script>

<template>
    <div class="m-page" data-ready :style="`justify-items: ${at === 'end' ? 'end' : 'start'}; padding-inline: 2px; padding-block-start: 160px`">
        <TooltipProvider :delay-duration="0">
            <Tooltip v-model:open="open">
                <TooltipTrigger as-child><button type="button" class="m-btn" data-t>Hint</button></TooltipTrigger>
                <TooltipContent side="top">A long hint for the trigger that sits right at the edge of the viewport, wide enough to wrap</TooltipContent>
            </Tooltip>
        </TooltipProvider>
    </div>
</template>
