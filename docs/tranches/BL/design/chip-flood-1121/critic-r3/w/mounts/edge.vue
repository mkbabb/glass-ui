<!-- The round 2 critic's edge mount (critic-r2/w/mounts/edge.vue), copied as written for the rim read. -->
<script setup lang="ts">
// The critic's edge read: each Chip, selected and at rest, on four grounds (the page, a glass card,
// a white card and Home Assistant's light card), with ground on each side of it, so the probe can
// read the Chip's ends against the ground just outside them. [data-e] = "<ground>:<case>:<on|off>".
import { Star, Sun } from "@lucide/vue";
import { Chip } from "@glass/components/chip";

const GROUNDS = ["page", "glass", "white", "house"] as const;
const PLANT = "oklch(0.85 0.15 135)";
</script>
<template>
    <div class="m-page" data-ready>
        <div v-for="g in GROUNDS" :key="g" :class="['m-ground', 'e-ground', g === 'glass' && 'glass-resting']" :data-g="g">
            <template v-for="s in ['on', 'off']" :key="s">
                <div class="e-row">
                    <Chip mode="selectable" :model-value="s === 'on'" :data-e="`${g}:one:${s}`"><span>Lamps</span></Chip>
                    <Chip mode="selectable" shape="cell" :model-value="s === 'on'" :data-e="`${g}:cell:${s}`"><Sun aria-hidden="true" /><span>Cell</span></Chip>
                    <Chip mode="selectable" shape="icon" size="lg" aria-label="Star" :model-value="s === 'on'" :data-e="`${g}:icon:${s}`"><Star aria-hidden="true" /></Chip>
                </div>
                <div class="e-wide">
                    <Chip mode="selectable" size="lg" :model-value="s === 'on'" :data-e="`${g}:long:${s}`"><span>Kitchen counter lamp</span></Chip>
                </div>
                <div class="e-wide">
                    <Chip mode="selectable" size="lg" :tone="PLANT" :model-value="s === 'on'" :data-e="`${g}:plant:${s}`"><span>Fierce Diety's Mask</span></Chip>
                </div>
            </template>
        </div>
    </div>
</template>
<style>
.e-ground[data-g="white"] { background: rgb(255 255 255); }
.e-ground[data-g="house"] { background: rgb(253 245 236); }
.dark .e-ground[data-g="white"] { background: rgb(255 255 255); }
.dark .e-ground[data-g="house"] { background: rgb(53 42 34); }
.e-row { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; padding-inline: 12px; }
.e-wide { display: grid; padding-inline: 12px; }
.e-wide > * { inline-size: 100%; }
html[data-blank] [data-e] { -webkit-text-fill-color: transparent; }
html[data-blank] [data-e] > * { visibility: hidden; }
</style>
