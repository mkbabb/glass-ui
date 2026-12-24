<script setup lang="ts">
// The rows MIGRATION and the letters give for margins, sizes and scrolls measured by hand, each shape as it breaks
// (`-raw`) and as the row says to write it.
//   space, space-gap, space-div     a y port with a block after it: `space-y-4`, `gap-4`, `space-y-4` around a div
//   margin, margin-calc             a y port under a margin of its own
//   wide, wide-auto, wide-border    a y port with side padding: `w-full`, no width, `w-full box-border`
//   tall, tall-border               an x port 48px high with block padding
//   reveal, reveal-inset            value.js's specimen strip: tiles brought to the nearest edge by rectangles; then in a
//                                   panel that clips 10px past it, with a feather that wide
//   year                            sci-report's year strip at 100% of its place, its seats centred by scrollLeft
//   drawer                          keyframes.js's catalogue drawer, its fold landed by a written cap
import { FadingScroll } from "@glass/components/fading-scroll";
defineProps<{ which: string }>();
</script>
<template>
    <div data-testid="host" class="r-host">
        <div v-if="which.startsWith('space')" :class="which === 'space-gap' ? 'flex flex-col gap-4' : 'space-y-4'">
            <div v-if="which === 'space-div'">
                <FadingScroll axis="y" data-testid="port" style="max-height: 120px"><div class="r-tall" data-item /></FadingScroll>
            </div>
            <FadingScroll v-else axis="y" data-testid="port" style="max-height: 120px; flex: none"><div class="r-tall" data-item /></FadingScroll>
            <p data-testid="next" style="margin: 0">Next</p>
        </div>
        <div v-else-if="which.startsWith('margin')" style="display: flow-root">
            <FadingScroll axis="y" data-testid="port" :style="{ maxHeight: '120px', marginBlockStart: which === 'margin' ? '1.5rem' : 'calc(1.5rem - var(--fade-scroll-width))' }"><div class="r-tall" data-item /></FadingScroll>
        </div>
        <FadingScroll v-else-if="which.startsWith('wide')" axis="y" data-testid="port" class="px-4" :class="{ wide: 'w-full', 'wide-auto': '', 'wide-border': 'w-full box-border' }[which]" style="max-height: 120px"><div class="r-tall" data-item /></FadingScroll>
        <FadingScroll v-else-if="which.startsWith('tall')" axis="x" data-testid="port" :class="{ 'box-border': which === 'tall-border' }" style="height: 48px; padding-block: 8px; scrollbar-width: none"><div style="width: 900px; height: 20px" data-item /></FadingScroll>
        <div v-else-if="which.startsWith('reveal')" :class="{ 'r-panel': which === 'reveal-inset' }">
            <FadingScroll axis="x" data-testid="port" style="scrollbar-width: none"><div class="r-tiles"><i v-for="n in 12" :key="n" data-item /></div></FadingScroll>
        </div>
        <FadingScroll v-else-if="which === 'year'" axis="x" data-testid="port" style="inline-size: 100%; min-inline-size: 0; scrollbar-width: none"><div class="r-years"><i v-for="n in 12" :key="n" data-item /></div></FadingScroll>
        <div v-else class="r-catalogue">
            <div class="r-head">Tabs</div>
            <div class="r-rule" data-testid="rule" />
            <FadingScroll axis="y" data-testid="port" class="r-drawer"><div class="r-group"><i v-for="n in 9" :key="n" data-item /></div></FadingScroll>
        </div>
    </div>
</template>
<style>
/* The utilities as Tailwind 4 writes them: the demo's build scans no harness page. */
@layer utilities {
    :where(.space-y-4 > :not(:last-child)) { margin-block-start: 0; margin-block-end: 1rem; }
    .gap-4 { gap: 1rem; }
    .px-4 { padding-inline: 1rem; }
    .w-full { width: 100%; }
    .box-border { box-sizing: border-box; }
}
.r-host { position: absolute; left: 40px; top: 60px; width: 300px; background: white; color: black; }
.r-tall { height: 600px; background: rgb(20 20 20); }
.r-panel { overflow: hidden; padding-inline: 10px; margin-inline: -10px; --fade-scroll-width: 10px; }
.r-tiles { display: inline-flex; width: max-content; gap: 8px; }
.r-tiles i { flex: 0 0 60px; width: 60px; height: 60px; background: rgb(20 20 20); }
.r-years { position: relative; display: grid; grid-template-columns: repeat(12, 6rem); column-gap: 4px; inline-size: max-content; }
.r-years i { height: 60px; background: rgb(20 20 20); }
.r-catalogue { display: flex; flex-direction: column; gap: 0.75rem; height: 300px; min-height: 0; }
.r-head { flex: none; height: 36px; }
.r-rule { flex: none; height: 1px; background: rgb(200 200 200); }
.r-drawer { flex: 1 1 0; min-height: 0; width: 100%; scrollbar-width: none; scroll-padding-block: 1rem 0.75rem; box-sizing: border-box; margin-block: -0.75rem 0; }
.r-group { display: flex; flex-direction: column; gap: 1.25rem; }
.r-group i { flex: none; height: 50px; background: rgb(20 20 20); }
</style>
