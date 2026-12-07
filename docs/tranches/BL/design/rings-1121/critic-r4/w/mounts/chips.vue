<script setup lang="ts">
// Row 143 (with 59 and G-SD1) and row 145's Chip ink: a resting, a selected, a static and a
// toned static Chip, and an icon Chip at each size, on a ground (?g=page|card).
import { onMounted, ref } from "vue";
import { Star } from "@lucide/vue";
import { Chip } from "@glass/components/chip";
const g = new URLSearchParams(location.search).get("g") ?? "page";
const off = ref(false);
const on = ref(true);
onMounted(() => {
    window.__m = { g: () => g };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div :class="['k-ground', g === 'card' && 'glass-resting']">
            <div class="k-row">
                <Chip id="k-off" mode="selectable" v-model="off">Resting</Chip>
                <Chip id="k-on" mode="selectable" v-model="on">Selected</Chip>
                <Chip id="k-static">Static</Chip>
                <Chip id="k-tone" tone="oklch(0.62 0.17 150)">Toned</Chip>
                <Chip id="k-action" mode="action">Action</Chip>
            </div>
            <div class="k-row">
                <Chip v-for="s in ['xs', 'sm', 'md', 'lg']" :id="'k-icon-' + s" :key="s" shape="icon" :size="s" mode="action" aria-label="Star"><Star /></Chip>
            </div>
        </div>
    </div>
</template>
<style>
.k-ground { padding: 28px; border-radius: 24px; display: grid; gap: 24px; inline-size: max-content; }
.k-row { display: flex; gap: 20px; align-items: center; }
</style>
