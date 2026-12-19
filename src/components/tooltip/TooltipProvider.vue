<script setup lang="ts">
import { TooltipProvider as RekaTooltipProvider } from "reka-ui";

export interface TooltipProviderProps {
    /** Pointer dwell before the first tooltip opens, in milliseconds. Default 300. */
    delayDuration?: number;
    /**
     * How long after a hint closes the next one opens at once, in milliseconds, so a
     * pointer moving along a row of triggers reads each hint without a wait. Default 300.
     */
    skipDelayDuration?: number;
}

defineOptions({ name: "TooltipProvider", inheritAttrs: false });

const props = withDefaults(defineProps<TooltipProviderProps>(), {
    delayDuration: 300,
    skipDelayDuration: 300,
});
defineSlots<{ default?: () => unknown }>();
</script>

<template>
    <RekaTooltipProvider
        :delay-duration="delayDuration"
        :skip-delay-duration="skipDelayDuration"
    >
        <slot />
    </RekaTooltipProvider>
</template>
