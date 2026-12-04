<script setup lang="ts">
// keyframes' TransportDock shape: a collapsing dock that fits its content, with Play its one
// `#persistent` seat on both faces and no `#collapsed` face.
import { useTemplateRef } from "vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { Play, Repeat, SkipBack, SkipForward, SlidersHorizontal } from "@lucide/vue";

const d = useTemplateRef<InstanceType<typeof GlassDock>>("d");
(window as unknown as { __kd: unknown }).__kd = {
    expand: () => d.value?.expand(),
    collapse: () => d.value?.collapse(),
};
</script>

<template>
    <div class="kd-page" data-ready>
        <GlassDock ref="d" collapse="closed" :fit-content="true" expand-on="press" data-testid="kd">
            <template #persistent>
                <DockControl type="button" aria-label="Play" data-p="start"><Play class="h-4 w-4" aria-hidden="true" /></DockControl>
            </template>
            <DockControl type="button" aria-label="Back"><SkipBack class="h-4 w-4" aria-hidden="true" /></DockControl>
            <DockControl type="button" aria-label="Forward"><SkipForward class="h-4 w-4" aria-hidden="true" /></DockControl>
            <DockControl type="button" aria-label="Loop"><Repeat class="h-4 w-4" aria-hidden="true" /></DockControl>
            <DockSeparator />
            <DockControl type="button" aria-label="Controls"><SlidersHorizontal class="h-4 w-4" aria-hidden="true" /></DockControl>
        </GlassDock>
    </div>
</template>

<style>
.kd-page {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 64px;
    min-block-size: 900px;
}
</style>
