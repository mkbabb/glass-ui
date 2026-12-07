<script setup lang="ts">
// glass's own Chips, selected and at rest, on three grounds: the page, a glass card and a dark band
// like Home Assistant's card. Each shape (a one-word pill, a pill as wide as its row, a cell, an icon
// at two sizes) carries [data-w] = "<ground>:<case>:<on|off>". `fade` is a Chip the probe selects
// and clears by a click.
import { ref } from "vue";
import { Star, Sun } from "@lucide/vue";
import { Chip } from "@glass/components/chip";

const GROUNDS = ["page", "glass", "band"] as const;
const PLANT = "oklch(0.85 0.15 135)";
const fade = ref(false);
</script>
<template>
    <div class="m-page" data-ready>
        <div v-for="g in GROUNDS" :key="g" :class="['m-ground', g === 'glass' && 'glass-resting']" :data-g="g">
            <template v-for="s in ['on', 'off']" :key="s">
                <div class="m-row">
                    <Chip mode="selectable" :model-value="s === 'on'" :data-w="`${g}:one:${s}`"><span>Lamps</span></Chip>
                    <Chip mode="selectable" shape="cell" :model-value="s === 'on'" :data-w="`${g}:cell:${s}`"><Sun aria-hidden="true" /><span>Cell</span></Chip>
                    <Chip mode="selectable" shape="icon" size="lg" aria-label="Star" :model-value="s === 'on'" :data-w="`${g}:icon:${s}`"><Star aria-hidden="true" /></Chip>
                    <Chip mode="selectable" shape="icon" size="md" aria-label="Star" :model-value="s === 'on'" :data-w="`${g}:iconmd:${s}`"><Star aria-hidden="true" /></Chip>
                </div>
                <div class="m-wide">
                    <Chip mode="selectable" size="lg" :model-value="s === 'on'" :data-w="`${g}:long:${s}`"><span>Kitchen counter lamp</span></Chip>
                </div>
                <div class="m-wide">
                    <Chip mode="selectable" size="lg" :tone="PLANT" :model-value="s === 'on'" :data-w="`${g}:plant:${s}`"><span>Fierce Diety's Mask</span></Chip>
                </div>
            </template>
        </div>
        <div class="m-row">
            <Chip id="fade" v-model="fade" mode="selectable" data-w="page:fade:x"><span>Fade</span></Chip>
        </div>
    </div>
</template>
