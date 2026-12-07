<script setup lang="ts">
// The critic's mount: selected Chips with their words and glyphs drawn, read against the same Chip
// with them hidden. glass's own shapes, value.js's easing tile (a selectable icon Chip on the veil,
// 44 px, a stroked curve in the accent) and its tag chip (sm, bare text). [data-k] = "<ground>:<case>".
import { Sun } from "@lucide/vue";
import { Chip } from "@glass/components/chip";

const GROUNDS = ["page", "band"] as const;
const PLANT = "oklch(0.85 0.15 135)";
const CURVE = "M0 1 C0.42 1 0.58 0 1 0";
</script>
<template>
    <div class="m-page" data-ready>
        <div v-for="g in GROUNDS" :key="g" class="m-ground" :data-g="g">
            <div class="m-row">
                <Chip mode="selectable" :model-value="true" :data-k="`${g}:one`"><span>Lamps</span></Chip>
                <Chip mode="selectable" size="sm" :model-value="true" :data-k="`${g}:tag`">warm</Chip>
                <Chip mode="selectable" shape="cell" :model-value="true" :data-k="`${g}:cell`"><Sun aria-hidden="true" /><span>Cell</span></Chip>
                <Chip mode="selectable" shape="icon" surface="veil" class="vjs-tile" :model-value="true" aria-label="ease" :data-k="`${g}:easing`">
                    <svg class="vjs-glyph" viewBox="0 0 1 1" aria-hidden="true"><path :d="CURVE" vector-effect="non-scaling-stroke" /></svg>
                </Chip>
            </div>
            <div class="m-row">
                <Chip mode="selectable" size="lg" :model-value="true" :data-k="`${g}:label`"><Sun aria-hidden="true" /><span>Kitchen counter lamp and shelf</span></Chip>
            </div>
            <div class="m-wide">
                <Chip mode="selectable" size="lg" :tone="PLANT" :model-value="true" :data-k="`${g}:plant`"><span>Fierce Diety's Mask</span></Chip>
            </div>
        </div>
    </div>
</template>
<style>
.vjs-tile { display: flex; align-items: center; justify-content: center; inline-size: 2.75rem; block-size: 2.75rem; padding: 0.25rem; }
.vjs-glyph { inline-size: 1.375rem; block-size: 1.375rem; overflow: visible; }
.vjs-glyph path { fill: none; stroke: var(--motion-accent, var(--foreground)); stroke-width: 1.75; stroke-linecap: round; }
html[data-hide] [data-k] { -webkit-text-fill-color: transparent; }
html[data-hide] [data-k] > * { visibility: hidden; }
</style>
