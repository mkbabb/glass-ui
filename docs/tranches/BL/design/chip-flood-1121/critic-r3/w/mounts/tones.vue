<script setup lang="ts">
// Round 3's words page: selected Chips with their words and glyphs, in every tone the library's own
// pages and its consumers give a Chip, on glass's page, a glass card and a dark band like Home
// Assistant's card. Each tone has a selected pill and icon Chip and a resting pill beside them; the
// untoned row adds a tag, a cell, a long label with a leading icon and value.js's easing tile, and
// the plant a pill as wide as its row. [data-k] = "<ground>:<tone>:<case>" (read for words);
// [data-r] = "<ground>:<tone>:rest" (the resting partner the step read sets the pill beside).
import { Star, Sun } from "@lucide/vue";
import { Chip } from "@glass/components/chip";

const GROUNDS = ["page", "glass", "band"] as const;
const TONES: { k: string; tone?: string }[] = [
    { k: "none" },
    { k: "plant", tone: "oklch(0.85 0.15 135)" },
    { k: "amber", tone: "oklch(0.82 0.14 80)" },
    { k: "lamp", tone: "oklch(0.840 0.113 84.2)" },
    { k: "air", tone: "oklch(0.84 0.11 180)" },
    { k: "green", tone: "oklch(0.62 0.17 150)" },
    { k: "fourier", tone: "var(--viz-fourier)" },
    { k: "legendre", tone: "var(--viz-legendre)" },
];
const CURVE = "M0 1 C0.42 1 0.58 0 1 0";
</script>
<template>
    <div class="m-page" data-ready>
        <div v-for="g in GROUNDS" :key="g" :class="['m-ground', g === 'glass' && 'glass-resting']" :data-g="g">
            <div v-for="t in TONES" :key="t.k" class="m-row">
                <Chip mode="selectable" :tone="t.tone" :model-value="true" :data-k="`${g}:${t.k}:pill`"><span>Lamps</span></Chip>
                <Chip mode="selectable" :tone="t.tone" :model-value="false" :data-r="`${g}:${t.k}:rest`"><span>Lamps</span></Chip>
                <Chip mode="selectable" shape="icon" :tone="t.tone" aria-label="Star" :model-value="true" :data-k="`${g}:${t.k}:icon`"><Star aria-hidden="true" /></Chip>
                <template v-if="t.k === 'none'">
                    <Chip mode="selectable" size="sm" :model-value="true" :data-k="`${g}:none:tag`">warm</Chip>
                    <Chip mode="selectable" shape="cell" :model-value="true" :data-k="`${g}:none:cell`"><Sun aria-hidden="true" /><span>Cell</span></Chip>
                    <Chip mode="selectable" shape="icon" surface="veil" class="vjs-tile" :model-value="true" aria-label="ease" :data-k="`${g}:none:easing`">
                        <svg class="vjs-glyph" viewBox="0 0 1 1" aria-hidden="true"><path :d="CURVE" vector-effect="non-scaling-stroke" /></svg>
                    </Chip>
                </template>
            </div>
            <div class="m-row">
                <Chip mode="selectable" size="lg" :model-value="true" :data-k="`${g}:none:label`"><Sun aria-hidden="true" /><span>Kitchen counter lamp and shelf</span></Chip>
            </div>
            <div class="m-wide">
                <Chip mode="selectable" size="lg" tone="oklch(0.85 0.15 135)" :model-value="true" :data-k="`${g}:plant:wide`"><span>Fierce Diety's Mask</span></Chip>
            </div>
        </div>
    </div>
</template>
<style>
.vjs-tile { display: flex; align-items: center; justify-content: center; inline-size: 2.75rem; block-size: 2.75rem; padding: 0.25rem; }
.vjs-glyph { inline-size: 1.375rem; block-size: 1.375rem; overflow: visible; }
.vjs-glyph path { fill: none; stroke: var(--motion-accent, var(--foreground)); stroke-width: 1.75; stroke-linecap: round; }
html[data-hide] :is([data-k], [data-r]) { -webkit-text-fill-color: transparent; }
html[data-hide] :is([data-k], [data-r]) > * { visibility: hidden; }
</style>
