<script setup lang="ts">
// Selected Chips whose words and glyphs are put under the flood (z-index -2 inside the Chip's own
// stacking context), so a wash that forced colours kept would show on them. Read under forced
// colours against the same Chips with the words hidden. [data-k] = "<ground>:<case>".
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
                <Chip mode="selectable" class="u-under" :model-value="true" :data-k="`${g}:one`"><span>Lamps</span></Chip>
                <Chip mode="selectable" shape="cell" class="u-under" :model-value="true" :data-k="`${g}:cell`"><Sun aria-hidden="true" /><span>Cell</span></Chip>
                <Chip mode="selectable" shape="icon" surface="veil" class="u-under u-tile" :model-value="true" aria-label="ease" :data-k="`${g}:easing`">
                    <svg class="u-glyph" viewBox="0 0 1 1" aria-hidden="true"><path :d="CURVE" vector-effect="non-scaling-stroke" /></svg>
                </Chip>
            </div>
            <div class="m-row">
                <Chip mode="selectable" size="lg" class="u-under" :model-value="true" :data-k="`${g}:label`"><Sun aria-hidden="true" /><span>Kitchen counter lamp and shelf</span></Chip>
            </div>
            <div class="m-wide">
                <Chip mode="selectable" size="lg" class="u-under" :tone="PLANT" :model-value="true" :data-k="`${g}:plant`"><span>Fierce Diety's Mask</span></Chip>
            </div>
        </div>
    </div>
</template>
<style>
.u-under > * { position: relative; z-index: -2; }
.u-tile { display: flex; align-items: center; justify-content: center; inline-size: 2.75rem; block-size: 2.75rem; padding: 0.25rem; }
.u-glyph { inline-size: 1.375rem; block-size: 1.375rem; overflow: visible; }
.u-glyph path { fill: none; stroke: var(--foreground); stroke-width: 1.75; stroke-linecap: round; }
html[data-hide] [data-k] > * { visibility: hidden; }
</style>
