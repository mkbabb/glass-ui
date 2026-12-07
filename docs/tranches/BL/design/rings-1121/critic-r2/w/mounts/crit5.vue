<script setup lang="ts">
// The critic's selected-Chip cells for a var() tone, as the demo's Chip page sets them: the
// solve is skipped and the words take the CSS fallback ink, over the band and (with 143) the tint.
import { onMounted } from "vue";
import { Chip } from "@glass/components/chip";
onMounted(() => {
    window.__m = {};
});
</script>
<template>
    <div class="m-page" data-ready>
        <div class="glass-resting z-card">
            <Chip id="v-fourier" mode="selectable" :model-value="true" tone="var(--viz-fourier)">Fourier</Chip>
            <Chip id="v-legendre" mode="selectable" :model-value="true" tone="var(--viz-legendre)">Legendre</Chip>
            <Chip id="v-section" mode="selectable" :model-value="true" tone="var(--section-color-5)">Hermite</Chip>
        </div>
    </div>
</template>
<style>
.z-card { display: flex; gap: 32px; align-items: center; padding: 28px; border-radius: 24px; }
</style>
