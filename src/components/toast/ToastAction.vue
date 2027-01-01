<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { ToastAction as RekaToastAction } from "reka-ui";
import { cn } from "../_shared/class-names";

export interface ToastActionProps {
    altText: string;
    class?: HTMLAttributes["class"];
}

const props = defineProps<ToastActionProps>();
</script>

<template>
    <RekaToastAction
        data-engagement="pressed"
        :alt-text="props.altText"
        :class="
            cn(
                // The 32px toast-action height rides the ONE `--ui-scale`
                // comfort axis inline (a single-consumer rung, scaled without minting a
                // dedicated token per the no-overfit discipline).
                'toast-action focus-ring inline-flex h-[calc(--spacing(8)*var(--ui-scale))] shrink-0 items-center justify-center rounded-[min(var(--radius-control),calc(var(--touch-target)/2))] border px-3 text-small font-medium transition-colors disabled:pointer-events-none disabled:opacity-disabled',
                props.class,
            )
        "
    >
        <slot />
    </RekaToastAction>
</template>

<style>
@layer components.glass {
    @media (hover: hover) {
        .toast-action:hover {
            background-color: var(--secondary);
        }
    }

    .toast-action {
        --_press: 13%;
    }

    .toast-action:is(:active, [data-glass-press]) {
        background-color: var(--secondary);
    }
}
</style>
