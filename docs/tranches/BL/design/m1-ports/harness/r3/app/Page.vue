<script setup lang="ts">
// Build round 3's page, one scenario per load (?r3=1&s=):
//   palette  M-12: a CommandDialog opened at mount with 40 rows, so the list stands at its
//            bound. &list=glass keeps glass's bound; &list=0618 gives the list daraksha's
//            own unlayered bound, min(0.618 of the screen's height, 26rem), as its
//            Contents.vue does.
//   vrail    M-25: a vertical PagerDots with slideLabel, at the screen's right edge
//            (&edge=right) or its left edge (&edge=left).
import { ref, watch } from "vue";
import { CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "palette";
const list = params.get("list") ?? "glass";
const edge = params.get("edge") ?? "right";

declare global {
    interface Window {
        __r3: Record<string, unknown>;
    }
}
window.__r3 = {};

const ROWS = Array.from({ length: 40 }, (_, i) => `District ${String(i + 1).padStart(2, "0")}`);
const paletteOpen = ref(s === "palette");
const term = ref("");

const SLIDES = ["Materials", "Methods", "Results", "Discussion", "Appendix"];
const active = ref(0);
watch(active, (v) => (window.__r3.active = v), { immediate: true });
const slideLabel = (i: number) => SLIDES[i] ?? "";
</script>

<template>
    <main class="r3-page">
        <template v-if="s === 'palette'">
            <CommandDialog v-model:open="paletteOpen" v-model="term">
                <CommandInput placeholder="Find a district" />
                <CommandList :class="list === '0618' ? 'r3-golden-list' : undefined">
                    <CommandEmpty>No district matches.</CommandEmpty>
                    <CommandItem v-for="r in ROWS" :key="r" :value="r">{{ r }}</CommandItem>
                </CommandList>
            </CommandDialog>
        </template>

        <template v-else-if="s === 'vrail'">
            <div class="vrail" :data-edge="edge" data-k="vrail">
                <PagerDots v-model:active="active" orientation="vertical" :count="SLIDES.length" :slide-label="slideLabel" />
            </div>
        </template>
    </main>
</template>

<style>
.r3-page {
    padding: 24px 16px;
    min-height: 100dvh;
    background: var(--background);
    color: var(--foreground);
}
/* daraksha's own list bound (src/scripture/Contents.vue), unlayered as a consumer's is. */
.r3-golden-list {
    max-block-size: min(calc(0.618 * 100dvh), 26rem);
}
.vrail {
    position: fixed;
    inset-block-start: 50%;
    translate: 0 -50%;
}
.vrail[data-edge="right"] {
    inset-inline-end: 8px;
}
.vrail[data-edge="left"] {
    inset-inline-start: 8px;
}
</style>
