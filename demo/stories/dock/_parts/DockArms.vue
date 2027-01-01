<script setup lang="ts">
// The switch over every dock page: what stands behind the dock (arms.ts).
import { SegmentedTabs } from "@glass/components/tabs";
import { ARMS, arms } from "./arms";

const options = ARMS.behind.map((value) => ({ value: value as string, label: value[0]!.toUpperCase() + value.slice(1) }));
</script>

<template>
    <section class="dock-arms" aria-label="Dock switches">
        <div class="dock-arm">
            <span class="dock-arm-label">Behind</span>
            <SegmentedTabs v-model="arms.behind" :options="options" aria-label="Behind" />
        </div>
    </section>
</template>

<style scoped>
.dock-arms {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
    margin-block: var(--sp-3);
}
.dock-arm {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-inline-size: 0;
    max-inline-size: 100%;
}
.dock-arm-label {
    font-size: var(--type-small);
    color: var(--muted-foreground);
}
</style>
