<script setup lang="ts">
// The sites' ports, each under the rule its letter gives, over plain blocks for content.
//   pane    value.js's pane port, flush under a header and over a footer
//   code    value.js's code well
//   katex   value.js's display formula, indented
//   series  fourier's rendered series
//   legend  fourier's curve legend
//   survey  speedtest's survey scroller at 100% of a card that clips, with its pinned header and `card-scroll-host`
//   layer   keyframes.js's facet in a ConfiguratorLayer, whose body clips 8px past its content
//   coeff   fourier's coefficient list, 4px under its column head and 8px over a button
//   list    atlas's Command list, under its own padding of 4px and 8px
//   bare    a Command list with no padding
//   land    keyframes.js's drawer, its cap written from its own offsetHeight
import { Command, CommandList } from "@glass/components/command";
import { FadingScroll } from "@glass/components/fading-scroll";
defineProps<{ which: string }>();
</script>
<template>
    <div data-testid="host" class="p-host" :class="`p-host--${which}`">
        <template v-if="which === 'pane'">
            <div class="p-bar">Header</div>
            <FadingScroll axis="y" data-testid="port" class="p-pane"><div v-for="n in 9" :key="n" class="p-row" data-item /></FadingScroll>
            <div class="p-bar">Footer</div>
        </template>
        <FadingScroll v-else-if="which === 'code'" axis="x" data-testid="port" class="p-code"><pre class="p-pre"><i data-item /></pre></FadingScroll>
        <FadingScroll v-else-if="which === 'katex'" axis="x" data-testid="port" class="p-katex"><div class="p-fit"><div class="p-wide" data-item /></div></FadingScroll>
        <FadingScroll v-else-if="which === 'series'" axis="x" data-testid="port" class="p-series"><div class="p-wide" data-item /></FadingScroll>
        <FadingScroll v-else-if="which === 'legend'" axis="y" data-testid="port" class="p-legend"><div v-for="n in 14" :key="n" class="p-row" data-item /></FadingScroll>
        <FadingScroll v-else-if="which === 'survey'" axis="y" data-testid="port" :fade-start="false" class="card-scroll-host p-survey">
            <div class="p-stick" data-testid="stick">Your info</div>
            <div v-for="n in 9" :key="n" class="p-row" data-item />
        </FadingScroll>
        <template v-else-if="which === 'layer'">
            <FadingScroll axis="y" data-testid="port" class="p-layer"><div v-for="n in 9" :key="n" class="p-row" data-item /></FadingScroll>
        </template>
        <template v-else-if="which === 'coeff'">
            <div class="p-head">n</div>
            <FadingScroll axis="y" data-testid="port" class="p-coeff"><div v-for="n in 9" :key="n" class="p-row" data-item /></FadingScroll>
            <button type="button" class="p-more">Show more</button>
        </template>
        <Command v-else-if="which === 'list' || which === 'bare'" class="p-command">
            <CommandList data-testid="port" :class="`p-${which}`"><div v-for="n in 9" :key="n" class="p-row" data-item /></CommandList>
        </Command>
        <FadingScroll v-else axis="y" data-testid="port" class="p-land"><div v-for="n in 9" :key="n" class="p-row" data-item /></FadingScroll>
    </div>
</template>
<style>
main { padding: 0; margin: 0; }
.p-host { position: absolute; left: 40px; top: 60px; width: 300px; height: 300px; display: flex; flex-direction: column; background: white; color: black; }
.p-bar { flex: none; height: 40px; }
.p-row { flex: none; height: 60px; background: rgb(20 20 20); }
.p-pane { display: flex; flex-direction: column; flex: 1 1 0; min-height: 0; padding-block-start: 1.618rem; --fade-scroll-width: 1.5rem; margin-block: 0; }
.p-code { display: block; margin-inline: 0; }
.p-pre { margin: 0; padding: 0.618rem 0; inline-size: max-content; min-inline-size: 100%; box-sizing: border-box; }
.p-fit { inline-size: max-content; min-inline-size: 100%; }
.p-pre i { display: block; width: 900px; height: 60px; background: rgb(20 20 20); }
.p-katex { display: block; padding-block: 0.618rem; margin-inline-start: calc(1.618rem - var(--fade-scroll-width)); box-sizing: border-box; min-block-size: 1.5rem; }
.p-wide { flex: none; width: 900px; height: 60px; background: rgb(20 20 20); }
.p-series { width: 100%; display: flex; justify-content: safe center; align-items: flex-start; padding-block: 0.5rem 1rem; margin-inline: 0; box-sizing: border-box; --fade-scroll-width: 2rem; }
.p-legend { flex: none; max-height: 100%; padding: 0.5rem; --fade-scroll-width: 0.5rem; margin-block: 0; box-sizing: border-box; }
.p-host--survey, .p-host--layer { overflow: clip; }
.p-survey { display: flex; flex-direction: column; height: 100%; min-height: 0; width: 100%; margin-block: 0; box-sizing: border-box; }
.p-host--layer { padding-block: 8px; box-sizing: border-box; }
.p-layer { flex: 0 1 auto; min-height: 0; --fade-scroll-width: 0.5rem; }
.p-head { flex: none; height: 24px; padding-block-end: 4px; box-sizing: border-box; }
.p-coeff { max-height: 200px; flex: 0 1 auto; margin-block: 0; --fade-scroll-width: 0.5rem; }
.p-more { flex: none; margin-block-start: 8px; height: 32px; }
.p-command { border-radius: 0; background: none; }
.p-list.command__list { box-sizing: border-box; block-size: 100%; max-block-size: none; padding: 0.25rem 0.5rem 0.5rem; }
.p-bare.command__list { max-block-size: none; padding: 0; }
.p-stick { position: sticky; top: 0; flex: none; height: 48px; background: rgb(20 20 20); color: white; z-index: 1; }
.p-land { flex: 1 1 0; min-height: 0; box-sizing: border-box; }
</style>
