<script setup lang="ts">
import { ConfiguratorLayer } from "@glass/components/configurator";
</script>
<template>
    <!-- keyframes.js's rail: ControlsPaneWrapper.css:239-250 and SequenceTimeline.vue:29, word for word -->
    <div class="controls-surface" data-t="port">
        <ConfiguratorLayer class="rail-fill" label="Stagger" default-open body-class="flex grow flex-col gap-3 pb-5"><div data-t="figure" style="flex: 1 0 auto; min-height: 60px; background: color-mix(in oklab, var(--foreground) 12%, transparent)">lanes</div></ConfiguratorLayer>
    </div>
</template>
<style scoped>
.controls-surface { height: 500px; display: flex; flex-direction: column; overflow-y: auto; }
.controls-surface :deep(.rail-fill) { flex: 1 0 auto; display: flex; flex-direction: column; }
.controls-surface :deep(.rail-fill > [role="region"][data-state="open"]) { flex: 1 0 auto; }
.controls-surface :deep(.rail-fill > [role="region"] > div) { display: flex; flex-direction: column; }
</style>
