<script setup lang="ts">
// Critic round 1 page, one scenario per load (?s=):
//   ink      M-8: a StillConstellation in a host that sets `color` (atlas's StoryGround does,
//            and its line inks with currentColor), and one in a bare host
//   expand   M-11: an ExpandableContainer opened from its frame, with a text label whose
//            painted box is read per frame across the open's first frame and the close's last
//   swipe    M-9: a tall page with a plain dock and a default dock, both open, for a touch
//            swipe that starts on each run
//   fold     M-9: a plain dock in its folded posture
//   pager    M-25: PagerDots with slideLabel, for a keyboard activation after a long press
import { defineAsyncComponent, ref, shallowRef, watch, type Component } from "vue";
import { GlassDock, DockControl } from "@glass/components/dock";
import ExpandableContainer from "@glass/components/expandable-container/ExpandableContainer.vue";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "ink";

declare global {
    interface Window {
        __crit: Record<string, unknown> & { settles: string[] };
    }
}
window.__crit = { settles: [] };

const stillMods = import.meta.glob("../../src/components/constellation/StillConstellation.vue");
const stillLoader = Object.values(stillMods)[0];
const Still: Component | null = stillLoader
    ? defineAsyncComponent(stillLoader as () => Promise<Component>)
    : null;
window.__crit.hasStill = !!stillLoader;
const NODES: [number, number][] = [];
for (let i = 0; i < 60; i++) {
    const gx = i % 10;
    const gy = Math.floor(i / 10);
    NODES.push([(gx + 0.5 + 0.3 * Math.sin(i * 1.7)) / 10, (gy + 0.5 + 0.3 * Math.cos(i * 2.3)) / 6]);
}

const SEATS = Array.from({ length: 14 }, (_, i) => `Seat ${i + 1}`);

const open = ref(false);
const frameEl = shallowRef<HTMLElement | null>(null);
watch(open, (v) => (window.__crit.open = v));
function onSettle(state: string) {
    window.__crit.settles.push(state);
}
window.__crit.setOpen = (v: boolean) => (open.value = v);

const SLIDES = ["Materials", "Methods", "Results", "Discussion", "Appendix"];
const active = ref(0);
watch(active, (v) => (window.__crit.active = v), { immediate: true });
const slideLabel = (i: number) => SLIDES[i] ?? "";
</script>

<template>
    <main class="crit-page">
        <template v-if="s === 'ink'">
            <section class="still-box host-current" data-k="current">
                <component :is="Still" v-if="Still" :nodes="NODES" :aspect="10 / 6" :degree="2" fit="slice" />
            </section>
            <section class="still-box" data-k="bare">
                <component :is="Still" v-if="Still" :nodes="NODES" :aspect="10 / 6" :degree="3" fit="meet" />
            </section>
        </template>

        <template v-else-if="s === 'expand'">
            <div ref="frameEl" class="frame" data-k="frame">
                <ExpandableContainer v-model:open="open" :origin="frameEl" @settle="onSettle">
                    <div class="plate-body"><span class="label" data-k="label">Fund balance by year</span></div>
                </ExpandableContainer>
            </div>
        </template>

        <template v-else-if="s === 'swipe'">
            <div class="dock-row" data-k="plain">
                <GlassDock run="plain" collapse="open" collapsed-label="Plain">
                    <DockControl v-for="t in SEATS" :key="t" :aria-label="t">{{ t.slice(5) }}</DockControl>
                </GlassDock>
            </div>
            <div class="dock-row" data-k="scroll">
                <GlassDock collapse="open" collapsed-label="Default">
                    <DockControl v-for="t in SEATS" :key="t" :aria-label="t">{{ t.slice(5) }}</DockControl>
                </GlassDock>
            </div>
            <div style="height: 3000px" />
        </template>

        <template v-else-if="s === 'fold'">
            <div class="dock-row" data-k="plain">
                <GlassDock run="plain" collapse="closed" collapsed-label="Plain">
                    <DockControl v-for="t in SEATS" :key="t" :aria-label="t">{{ t.slice(5) }}</DockControl>
                </GlassDock>
            </div>
        </template>

        <template v-else-if="s === 'pager'">
            <button class="before" data-k="before">Before</button>
            <div class="pager-row" data-k="pager">
                <PagerDots v-model:active="active" :count="SLIDES.length" :slide-label="slideLabel" />
            </div>
        </template>
    </main>
</template>

<style>
.crit-page {
    padding: 24px 16px;
    min-height: 100dvh;
    background: var(--background);
    color: var(--foreground);
}
.still-box {
    width: min(600px, 100%);
    aspect-ratio: 10 / 6;
    position: relative;
    margin-bottom: 16px;
}
.still-box > * {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}
.host-current {
    color: color-mix(in oklab, var(--foreground) 14%, transparent);
}
.dark .host-current {
    color: color-mix(in oklab, var(--foreground) 18%, transparent);
}
.dock-row {
    position: relative;
    height: 120px;
    width: min(560px, 100%);
    margin-bottom: 24px;
}
.frame {
    width: 320px;
    height: 180px;
    margin: 160px 0 0 40px;
    max-width: calc(100% - 56px);
}
.plate-body {
    width: 100%;
    height: 100%;
    display: grid;
    place-items: center;
    background: var(--card, #eee);
}
.label {
    font-size: 18px;
    line-height: 24px;
}
.pager-row {
    display: flex;
    justify-content: flex-end;
    margin-top: 300px;
}
</style>
