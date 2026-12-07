<script setup lang="ts">
// Round 3's ink cells. A selected Chip with a concrete tone (green, a lamp's amber), a var() tone and
// none, on the page and on a light card; a toned static Chip and a toned selectable Chip at rest; a
// destructive quiet Button on the page and on a card, read at rest and hovered.
import { onMounted } from "vue";
import { Button } from "@glass/components/button";
import { Chip } from "@glass/components/chip";
onMounted(() => {
    window.__m = {};
});
const G = "oklch(0.62 0.17 150)";
const A = "oklch(0.82 0.14 80)";
</script>
<template>
    <div class="m-page" data-ready>
        <div class="k-row">
            <Chip id="k-green-page" mode="selectable" :model-value="true" :tone="G">Kitchen on</Chip>
            <Chip id="k-amber-page" mode="selectable" :model-value="true" :tone="A">Lamp on</Chip>
            <Chip id="k-var-page" mode="selectable" :model-value="true" tone="var(--viz-fourier)">Fourier on</Chip>
            <Chip id="k-plain-page" mode="selectable" :model-value="true">Plain on</Chip>
        </div>
        <div class="glass-resting k-card">
            <Chip id="k-green-card" mode="selectable" :model-value="true" :tone="G">Kitchen on</Chip>
            <Chip id="k-amber-card" mode="selectable" :model-value="true" :tone="A">Lamp on</Chip>
            <Chip id="k-var-card" mode="selectable" :model-value="true" tone="var(--viz-fourier)">Fourier on</Chip>
            <Chip id="k-plain-card" mode="selectable" :model-value="true">Plain on</Chip>
        </div>
        <div class="k-row">
            <Chip id="k-static-page" :tone="G">Toned words</Chip>
            <Chip id="k-rest-page" mode="selectable" :model-value="false" :tone="G">Kitchen off</Chip>
            <Button id="k-dq-page" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete page</Button>
        </div>
        <div class="glass-resting k-card">
            <Chip id="k-static-card" :tone="G">Toned words</Chip>
            <Chip id="k-rest-card" mode="selectable" :model-value="false" :tone="G">Kitchen off</Chip>
            <Button id="k-dq-card" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete card</Button>
        </div>
    </div>
</template>
<style>
.k-row { display: flex; gap: 32px; align-items: center; padding: 24px; }
.k-card { display: flex; gap: 32px; align-items: center; padding: 28px; border-radius: 24px; margin: 8px 24px; }
</style>
