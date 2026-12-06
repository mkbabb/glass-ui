<script setup lang="ts">
// A Tooltip opened and closed by the probe.
import { ref } from "vue";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
const open = ref(false);
window.__m = { open: () => (open.value = true), close: () => (open.value = false) };
</script>

<template>
    <div class="m-page m-center" data-ready>
        <TooltipProvider :delay-duration="0">
            <Tooltip v-model:open="open">
                <TooltipTrigger as-child><button type="button" class="m-btn">Trigger</button></TooltipTrigger>
                <TooltipContent side="top">A hint for the trigger</TooltipContent>
            </Tooltip>
        </TooltipProvider>
    </div>
</template>
