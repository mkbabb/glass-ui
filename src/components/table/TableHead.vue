<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from '../_shared/class-names';

const props = defineProps<{
    class?: HTMLAttributes["class"];
}>();
</script>

<template>
    <th
        data-slot="table-head"
        :class="
            cn(
                'table-head align-middle font-medium text-muted-foreground-strong has-[[role=checkbox]]:[--table-head-pe:0px]',
                props.class,
            )
        "
    >
        <slot />
    </th>
</template>
