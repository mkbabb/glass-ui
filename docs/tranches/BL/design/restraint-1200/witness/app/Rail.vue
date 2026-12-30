<script setup lang="ts">
import { ConfiguratorLayer } from "@glass/components/configurator";
</script>
<template>
    <!-- keyframes.js's rail: ControlsPaneWrapper.css:239-250 and SequenceTimeline.vue:29, word for word -->
    <div class="controls-surface" data-t="port">
        <ConfiguratorLayer class="rail-fill" label="Stagger" default-open body-class="flex grow flex-col gap-3 pb-5"><div data-t="figure" style="flex: 1 0 auto; min-height: 60px; background: color-mix(in oklab, var(--foreground) 12%, transparent)">lanes</div></ConfiguratorLayer>
    </div>
    <!-- the bounded facet: :350-:362 there and MatrixEditor.vue:22-:47, the scroller under a title that stays -->
    <div class="controls-surface" data-t="bounded" style="height: 300px">
        <div class="w-full flex flex-col min-h-0">
            <ConfiguratorLayer class="pane-bounded" label="Matrix" default-open body-class="flex flex-col max-h-full min-h-0"><div data-t="port2" class="flex flex-col gap-5 min-h-0" style="overflow-y: auto"><p v-for="i in 20" :key="i" style="margin: 0; height: 40px; flex: none">{{ i }}</p></div></ConfiguratorLayer>
        </div>
    </div>
</template>
<style scoped>
.controls-surface { height: 500px; display: flex; flex-direction: column; overflow-y: auto; }
.controls-surface :deep(.rail-fill) { flex: 1 0 auto; display: flex; flex-direction: column; }
.controls-surface :deep(.rail-fill > [role="region"][data-state="open"]) { flex: 1 0 auto; }
.controls-surface :deep(.rail-fill > [role="region"] > div) { display: flex; flex-direction: column; }
.controls-surface:has(.pane-bounded) { min-block-size: 0; }
.controls-surface :deep(.pane-bounded) { display: flex; flex-direction: column; min-block-size: 0; }
.controls-surface :deep(.pane-bounded > [role="region"]) { min-block-size: 0; }
</style>
