<script setup lang="ts">
// The critic's attack page (round 1). A 56 px fixed bar, `useScrollLatch({ inset: 56 })`.
//   one   one 200 px unit, 1200 px down, in a variant `v`:
//           plain      the harness card
//           dim        its own opacity 0.85 in `@layer utilities` (a Tailwind `opacity-85`)
//           inline     its own opacity 0.85 in a style attribute
//           alert      a glass Alert (`.liquid-enter`, the library's mount recipe)
//           shift      its own `translate: -40px 0` in `@layer utilities`
//           tw         Tailwind's `transition` list (opacity and translate in it), 150 ms
//   cv    six `content-visibility: auto` sections of two units each, 900 px apart
//   fling 40 units of mixed heights (60 to 900 px), 40 px apart
import { useScrollLatch, vLatch } from "@glass/composables/motion/core";
import { Alert, AlertDescription, AlertTitle } from "@glass/components/alert";

const props = defineProps<{ params: URLSearchParams }>();
const p = props.params;
const which = p.get("which") ?? "one";
const v = p.get("v") ?? "plain";
useScrollLatch({ inset: 56 });
const HEIGHTS = Array.from({ length: 40 }, (_, i) => [60, 140, 220, 380, 900, 120, 260, 520][i % 8]!);
</script>

<template>
    <div class="k-page">
        <header class="k-bar">bar</header>
        <template v-if="which === 'one'">
            <div style="block-size: 1200px" />
            <Alert v-if="v === 'alert'" v-latch data-unit="0" style="block-size: 200px">
                <AlertTitle>An alert</AlertTitle>
                <AlertDescription>Latched, on the library's mount recipe.</AlertDescription>
            </Alert>
            <article
                v-else
                v-latch
                data-unit="0"
                class="k-unit"
                :class="{ 'k-dim': v === 'dim', 'k-shift': v === 'shift', 'k-tw': v === 'tw' }"
                :style="v === 'inline' ? { opacity: 0.85 } : undefined"
            >
                unit ({{ v }})
            </article>
        </template>
        <template v-else-if="which === 'cv'">
            <div style="block-size: 1200px" />
            <section v-for="s in 6" :key="s" class="k-cv">
                <article v-for="j in 2" :key="j" v-latch class="k-unit" :data-unit="(s - 1) * 2 + (j - 1)">section {{ s }}, unit {{ j }}</article>
            </section>
        </template>
        <div v-else class="k-stack">
            <article v-for="(hh, i) in HEIGHTS" :key="i" v-latch class="k-unit" :data-unit="i" :style="{ blockSize: `${hh}px` }">unit {{ i }}</article>
        </div>
        <div style="block-size: 2400px" />
    </div>
</template>

<style>
html,
body {
    margin: 0;
}
.k-page {
    padding-inline: 24px;
}
.k-bar {
    position: fixed;
    inset-block-start: 0;
    inset-inline: 0;
    block-size: 56px;
    z-index: 10;
    background: var(--background);
}
.k-unit {
    box-sizing: border-box;
    block-size: 200px;
    border-radius: 16px;
    background: var(--card);
    color: var(--card-foreground);
    border: 1px solid var(--border);
    padding: 16px;
}
.k-stack {
    display: flex;
    flex-direction: column;
    gap: 40px;
    padding-block-start: 72px;
}
.k-cv {
    content-visibility: auto;
    contain-intrinsic-size: auto 900px;
    block-size: 900px;
    display: flex;
    flex-direction: column;
    gap: 40px;
}
@layer utilities {
    .k-dim {
        opacity: 0.85;
    }
    .k-shift {
        translate: -40px 0;
    }
    .k-tw {
        transition-property: color, background-color, border-color, opacity, box-shadow, transform, translate, scale, rotate, filter;
        transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        transition-duration: 150ms;
    }
}
</style>
