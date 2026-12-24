<script setup lang="ts">
import { HandMark } from "@glass/components/handmark";
</script>
<template>
    <div class="wrap" style="--red: rgb(210, 0, 0); --ncsu-red: rgb(210, 0, 0); --focal-ink: rgb(210, 0, 0); --hm-ink: var(--red)">
        <figcaption data-k="atlas-crown" class="crown-figure__caption"><HandMark trigger="in-view" class="crown-figure__unit">of rental records</HandMark><span>a gloss under it</span></figcaption>
        <figcaption data-k="atlas-hero" class="dashboard-hero__caption"><span class="dashboard-hero__label"><span class="dashboard-hero__unit">of <HandMark trigger="in-view" class="dashboard-hero__mark"><span class="dashboard-hero__pick">E-Rate dollars</span></HandMark> went unspent</span></span></figcaption>
        <h3 data-k="atlas-title" class="essay-title">Where the <span class="essay-title__held"><HandMark trigger="in-view">cost burden</HandMark>,</span> falls</h3>
        <p data-k="atlas-lead" class="viz-reading__lead">In <HandMark :draw="false">two counties in three</HandMark>, the rent takes a third of income.</p>
        <p data-k="sci-home" class="home__lede">How North Carolina's schools and homes <HandMark shape="underline" color="var(--ncsu-red)" trigger="in-view">get online</HandMark>, and who pays for it.</p>
        <h2 data-k="gregg-section" class="statement">Most came from <span class="statement__mark statement__mark--held"><HandMark shape="underline" color="var(--focal-ink)" :weight="0.87" :draw="true">Wake County</HandMark></span> and stayed an hour</h2>
        <h2 data-k="gregg-wrap" class="statement"><span class="statement__mark"><HandMark shape="underline" color="var(--focal-ink)" :weight="0.87" :draw="true">Every single visitor who walked in this season</HandMark></span></h2>
        <h2 data-k="gregg-band" class="statement">Most came from <span class="statement__mark statement__mark--held" style="--hm-band: color-mix(in oklab, var(--focal-ink) 20%, transparent)"><HandMark shape="highlight" color="var(--focal-ink)" :weight="0.87" :draw="true">a search</HandMark></span> here</h2>
        <span data-k="gregg-hero" class="hero-line"><HandMark shape="underline" color="var(--focal-ink)" :draw="true"><span class="hero-word">4<span class="hero-tuck hero-tuck--digit">,</span>485</span></HandMark><span class="hero-word"> people</span></span>
    </div>
</template>
<style scoped>
.wrap { display: grid; gap: 40px; padding: 32px 24px; max-inline-size: 900px; color: var(--foreground); }
.crown-figure__caption, .dashboard-hero__caption { display: flex; flex-direction: column; gap: 0.15rem; }
.crown-figure__unit { font-size: var(--type-heading); font-weight: 600; }
.dashboard-hero__label { font-size: var(--type-heading); font-weight: 600; }
.dashboard-hero__pick, .essay-title__held { white-space: nowrap; }
.viz-reading__lead { margin: 0; max-inline-size: 62ch; font-size: var(--type-prose, 1.125rem); line-height: 1.5; }
.essay-title { font-size: 1.5rem; font-weight: 600; }
.home__lede { max-inline-size: 34ch; margin: 0; font-size: var(--type-prose); line-height: 1.45; }
.statement { font-size: clamp(2rem, 5vw, 3rem); line-height: 1.04; margin: 0; }
.statement__mark--held { white-space: nowrap; }
.hero-line { display: block; font-size: clamp(3rem, 8vw, 8.5rem); line-height: 1.1; }
.hero-word { display: inline-block; white-space: pre; }
.hero-tuck--digit { margin-inline: -0.06em -0.03em; }
.home__lede :deep(.hm) { white-space: nowrap; }
</style>
