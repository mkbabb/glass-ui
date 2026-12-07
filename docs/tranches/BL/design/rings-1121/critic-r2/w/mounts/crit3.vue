<script setup lang="ts">
// The critic's ink cells: a destructive quiet Button on the page and on a light card (read at
// rest and hovered), and a toned static Chip on the page and on a card.
import { onMounted } from "vue";
import { Button } from "@glass/components/button";
import { Chip } from "@glass/components/chip";
onMounted(() => {
    window.__m = {};
});
</script>
<template>
    <div class="m-page" data-ready>
        <div class="y-row">
            <Button id="y-dq-page" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete page</Button>
            <Chip id="y-tone-page" tone="oklch(0.62 0.17 150)">Toned words</Chip>
        </div>
        <div class="glass-resting y-card">
            <Button id="y-dq-card" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete card</Button>
            <Chip id="y-tone-card" tone="oklch(0.62 0.17 150)">Toned words</Chip>
        </div>
    </div>
</template>
<style>
.y-row { display: flex; gap: 32px; align-items: center; padding: 24px; }
.y-card { display: flex; gap: 32px; align-items: center; padding: 28px; border-radius: 24px; }
</style>
