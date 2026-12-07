<script setup lang="ts">
// The critic's selected-Chip cells: a toned Chip that is on (green and a lamp's amber) and an
// untoned one, on the page and on a light card. 143 lets a Chip's own tint reach its plate, so a
// toned Chip that is on paints the tint over its band.
import { onMounted } from "vue";
import { Chip } from "@glass/components/chip";
onMounted(() => {
    window.__m = {};
});
</script>
<template>
    <div class="m-page" data-ready>
        <div class="z-row">
            <Chip id="z-green-page" mode="selectable" :model-value="true" tone="oklch(0.62 0.17 150)">Kitchen on</Chip>
            <Chip id="z-amber-page" mode="selectable" :model-value="true" tone="oklch(0.82 0.14 80)">Lamp on</Chip>
            <Chip id="z-plain-page" mode="selectable" :model-value="true">Plain on</Chip>
        </div>
        <div class="glass-resting z-card">
            <Chip id="z-green-card" mode="selectable" :model-value="true" tone="oklch(0.62 0.17 150)">Kitchen on</Chip>
            <Chip id="z-amber-card" mode="selectable" :model-value="true" tone="oklch(0.82 0.14 80)">Lamp on</Chip>
            <Chip id="z-plain-card" mode="selectable" :model-value="true">Plain on</Chip>
        </div>
    </div>
</template>
<style>
.z-row { display: flex; gap: 32px; align-items: center; padding: 24px; }
.z-card { display: flex; gap: 32px; align-items: center; padding: 28px; border-radius: 24px; }
</style>
