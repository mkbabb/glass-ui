<script setup lang="ts">
import { TextMark } from "@glass/components/text-mark";
</script>
<template>
    <div class="wrap" style="--red: rgb(210, 0, 0); --ncsu-red: rgb(210, 0, 0); --focal-ink: rgb(210, 0, 0); --mark-ink: var(--red)">
        <figcaption data-k="atlas-crown" class="crown-figure__caption"><span class="crown-figure__unit"><TextMark>of rental records</TextMark></span><span>a gloss under it</span></figcaption>
        <figcaption data-k="atlas-hero" class="dashboard-hero__caption"><span class="dashboard-hero__label"><span class="dashboard-hero__unit">of <TextMark class="dashboard-hero__mark"><span class="dashboard-hero__pick">E-Rate dollars</span></TextMark> went unspent</span></span></figcaption>
        <h3 data-k="atlas-title" class="essay-title">Where the <span class="essay-title__held"><TextMark>cost burden</TextMark>,</span> falls</h3>
        <p data-k="atlas-lead" class="viz-reading__lead">In <TextMark :draw="false">two counties in three</TextMark>, the rent takes a third of income.</p>
        <p data-k="sci-home" class="home__lede">How North Carolina's schools and homes <TextMark style="--mark-ink: var(--ncsu-red)">get online</TextMark>, and who pays for it.</p>
        <h2 data-k="gregg-section" class="statement">Most came from <span class="statement__mark statement__mark--held"><TextMark shape="underline">Wake County</TextMark></span> and stayed an hour</h2>
        <h2 data-k="gregg-wrap" class="statement"><span class="statement__mark"><TextMark shape="underline">Every single visitor who walked in this season</TextMark></span></h2>
        <h2 data-k="gregg-band" class="statement">Most came from <span class="statement__mark statement__mark--held" style="--mark-band: color-mix(in oklab, var(--focal-ink) 20%, transparent)"><TextMark shape="highlight">a search</TextMark></span> here</h2>
        <span data-k="gregg-hero" class="hero-line"><span class="hero-word"><TextMark>4<span class="hero-tuck hero-tuck--digit">,</span>485</TextMark></span><span class="hero-word"> people</span></span>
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
.home__lede :deep(.mark-underline) { white-space: nowrap; }
</style>
