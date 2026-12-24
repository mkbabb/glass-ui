<script setup lang="ts">
// The bare row (w-atlas of the measure page, m13/dock-wi8.vue): a title, a legend and a dock at the row's end, anchored
// there, its Table seat in #persistent. `?hold=1` is the README's sentence (RU-433, RU-435): the dock stands absolutely
// in a holder the size of its folded box, against the edge it grows from. `?hold=flow` is that cell's plant: the same
// page with the dock left in the flow. window.__shift(px) puts a block above the row while the dock rests. Every icon the dock draws, the title and the legend are read by row15.mjs.
import { onMounted, ref } from "vue";
import { GlassDock, DockControl } from "@glass/components/dock";
import { BarChart3, Filter, Palette, SlidersHorizontal, Table2 } from "@lucide/vue";
const hold = new URLSearchParams(location.search).get("hold");
const above = ref(0);
(window as unknown as { __shift: (n: number) => void }).__shift = (n) => void (above.value = n);
const holder = ref<HTMLElement | null>(null);
const box = ref<Record<string, string>>({});
onMounted(() => requestAnimationFrame(() => requestAnimationFrame(() => {
    if (hold !== "1") return;
    const r = holder.value!.querySelector(".glass-dock")!.getBoundingClientRect();
    box.value = { position: "relative", inlineSize: `${r.width}px`, blockSize: `${r.height}px`, flex: "none" };
})));
</script>
<template>
    <div :style="{ blockSize: `${above}px` }"></div>
    <div data-testid="row" style="display: flex; align-items: center; gap: 12px; inline-size: min(100%, 720px)">
        <h3 data-nb="title" style="margin: 0; font-size: 15px">Wages by region, 2019 to 2025</h3>
        <div data-nb="legend" style="display: flex; gap: 10px; align-items: center; margin-inline-start: auto; font-size: 13px">
            <span>North-east</span><span>South</span><span>West</span><a href="#legend">sources</a>
        </div>
        <div v-if="hold === '1'" ref="holder" :style="box">
            <GlassDock data-testid="dock" aria-label="figure" collapse="closed" anchor="end" :style="box.position ? 'position: absolute; inset-block-start: 0; inset-inline-end: 0; inline-size: max-content; margin-inline: 0' : undefined">
                <template #persistent><DockControl aria-label="Table"><Table2 /></DockControl></template>
                <DockControl aria-label="Grid"><Filter /></DockControl>
                <DockControl aria-label="Sort"><BarChart3 /></DockControl>
                <DockControl aria-label="Theme"><Palette /></DockControl>
                <template #collapsed><SlidersHorizontal aria-label="face" data-testid="face" /></template>
            </GlassDock>
        </div>
        <!-- the dock itself is the row's item, so glass's own reading of its row applies where a build has one -->
        <GlassDock v-else data-testid="dock" aria-label="figure" collapse="closed" anchor="end">
            <template #persistent><DockControl aria-label="Table"><Table2 /></DockControl></template>
            <DockControl aria-label="Grid"><Filter /></DockControl>
            <DockControl aria-label="Sort"><BarChart3 /></DockControl>
            <DockControl aria-label="Theme"><Palette /></DockControl>
            <template #collapsed><SlidersHorizontal aria-label="face" data-testid="face" /></template>
        </GlassDock>
    </div>
    <div data-nb="below" style="margin-top: 12px; padding: 8px 12px; border: 1px solid currentColor; box-sizing: border-box; inline-size: min(100%, 720px)">the figure</div>
</template>
