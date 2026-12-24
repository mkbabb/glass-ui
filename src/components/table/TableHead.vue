<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from '../_shared/class-names';

const props = defineProps<{
    class?: HTMLAttributes["class"];
}>();
</script>

<template>
    <th
        :class="
            cn(
                'table-head text-start data-[align=center]:text-center data-[align=right]:text-end align-middle font-medium text-muted-foreground-strong [&:has([role=checkbox])]:pe-0',
                props.class,
            )
        "
    >
        <slot />
    </th>
</template>
