<script setup lang="ts">
// The critic's round-3 attack page. A 56 px fixed bar is the viewport's inset; every
// latched unit carries data-unit="<i>" and sits `lead` px (1200) down the page.
//   inverse    a unit the site keeps visible and live (its own opacity 0.85 and
//              pointer-events: auto, both in `utilities`, as the CHANGELOG says), holding a
//              button under a click-through layer of its own (pointer-events: none)
//   siteauto   (landing, round 2) a unit and its button each with `pointer-events: auto` in
//              their style attribute, the strongest of a site's own: dead while out, live in
//   pseudo     a v-latch card whose link's ::after covers the card with pointer-events: auto
//   focusstop  the focus cell, the second card's button inside a wrapper that stops focusin
//   focusleft  three cards: a button focused in the second, the cards scrolled wholly below
//              the fold, the focus taken away, the cards brought back
//   focusbox   the focus cell inside a 600 px scroller root set up with useScrollLatch({ root })
//   cost       no latched unit: a page of plain elements, for the stylesheet's cost alone
import { ref } from "vue";
import { useScrollLatch, vLatch } from "@glass/composables/motion/core";

const props = defineProps<{ params: URLSearchParams }>();
const p = props.params;
const which = p.get("which") ?? "inverse";
const lead = Number(p.get("lead") ?? 1200);

useScrollLatch({ inset: 56 });
const box = ref<HTMLElement | null>(null);
if (which === "focusbox") useScrollLatch({ root: box });

declare global {
    interface Window {
        __clicks: string[];
    }
}
window.__clicks = [];
const click = (name: string) => window.__clicks.push(name);
</script>

<template>
    <div class="latch-page">
        <header class="latch-bar">bar</header>
        <template v-if="which === 'focusbox'">
            <div style="block-size: 80px" />
            <div ref="box" class="atk-box" data-box>
                <div style="block-size: 800px" />
                <div class="latch-stack">
                    <article v-latch class="latch-unit" data-unit="0" style="block-size: 200px">
                        <button type="button" class="atk-btn" data-a>First card</button>
                    </article>
                    <article v-latch class="latch-unit" data-unit="1" style="block-size: 200px">
                        <button type="button" class="atk-btn" data-b>Second card</button>
                    </article>
                </div>
                <div style="block-size: 1200px" />
            </div>
            <div style="block-size: 1600px" />
        </template>
        <template v-else>
            <div :style="{ blockSize: `${lead}px` }" />
            <div class="latch-stack">
                <template v-if="which === 'inverse'">
                    <article v-latch class="latch-unit latch-dim latch-live atk-rel" data-unit="0" style="block-size: 400px">
                        <button type="button" class="atk-btn" data-btn @click="click('inverse')">Open</button>
                        <span class="atk-sheen" data-sheen />
                    </article>
                </template>
                <template v-else-if="which === 'siteauto'">
                    <article v-latch class="latch-unit atk-rel" data-unit="0" style="block-size: 400px; pointer-events: auto">
                        <button type="button" class="atk-btn" data-btn style="pointer-events: auto" @click="click('siteauto')">Open</button>
                    </article>
                </template>
                <template v-else-if="which === 'pseudo'">
                    <article v-latch class="latch-unit atk-rel" data-unit="0" style="block-size: 400px">
                        <a href="#read" class="atk-btn atk-stretch" data-btn @click.prevent="click('pseudo')">Read more</a>
                    </article>
                </template>
                <template v-else-if="which === 'focusstop'">
                    <article v-latch class="latch-unit" data-unit="0" style="block-size: 200px">
                        <button type="button" class="atk-btn" data-a>First card</button>
                    </article>
                    <article v-latch class="latch-unit" data-unit="1" style="block-size: 200px">
                        <div @focusin.stop>
                            <button type="button" class="atk-btn" data-b>Second card</button>
                        </div>
                    </article>
                </template>
                <template v-else-if="which === 'focusleft'">
                    <article v-latch class="latch-unit" data-unit="0" style="block-size: 200px">
                        <button type="button" class="atk-btn" data-a>First card</button>
                    </article>
                    <article v-latch class="latch-unit" data-unit="1" style="block-size: 200px">
                        <button type="button" class="atk-btn" data-b>Second card</button>
                    </article>
                    <article v-latch class="latch-unit" data-unit="2" style="block-size: 200px">third card, never focused</article>
                </template>
                <template v-else>
                    <div data-cost />
                </template>
            </div>
            <div style="block-size: 2400px" />
        </template>
    </div>
</template>

<style>
html,
body {
    margin: 0;
}
.latch-page {
    padding-inline: 24px;
}
.latch-bar {
    position: fixed;
    inset-block-start: 0;
    inset-inline: 0;
    block-size: 56px;
    z-index: 10;
    background: color-mix(in oklab, var(--background) 70%, transparent);
    backdrop-filter: blur(12px);
}
.latch-stack {
    display: flex;
    flex-direction: column;
    gap: 40px;
}
.latch-unit {
    box-sizing: border-box;
    border-radius: 16px;
    background: var(--card);
    color: var(--card-foreground);
    border: 1px solid var(--border);
    padding: 16px;
}
.atk-rel {
    position: relative;
}
.atk-btn {
    display: block;
    block-size: 24px;
    font: inherit;
}
.atk-sheen {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    background: linear-gradient(180deg, color-mix(in oklab, white 12%, transparent), transparent 40%);
}
.atk-stretch::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: auto;
}
.atk-box {
    position: relative;
    block-size: 600px;
    overflow-y: auto;
    border: 1px solid var(--border);
}
@layer utilities {
    .latch-dim {
        opacity: 0.85;
    }
    .latch-live {
        pointer-events: auto;
    }
}
</style>
