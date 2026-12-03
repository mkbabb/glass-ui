<script setup lang="ts">
// Round 3's critic page, one scenario per load (?c3=1&s=):
//   palette  M-12: a CommandDialog opened at mount with 40 rows. &list=glass keeps glass's
//            bound; &list=none drops it (a consumer's unlayered `max-block-size: none`).
//   vrail    M-25: a vertical PagerDots with long slide names, at the screen's right edge
//            (&pos=right) or across its middle (&pos=mid).
import { ref, watch } from "vue";
import { CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "palette";
const list = params.get("list") ?? "glass";
const pos = params.get("pos") ?? "right";

declare global {
    interface Window {
        __c3: Record<string, unknown>;
    }
}
window.__c3 = {};

const ROWS = Array.from({ length: 40 }, (_, i) => `District ${String(i + 1).padStart(2, "0")}`);
const paletteOpen = ref(s === "palette");
const term = ref("");
watch(paletteOpen, (v) => (window.__c3.open = v), { immediate: true });

const SLIDES = [
    "Enrollment by district",
    "Graduation rates by school year",
    "Teacher retention",
    "Discussion",
    "Appendix",
];
const active = ref(0);
watch(active, (v) => (window.__c3.active = v), { immediate: true });
const slideLabel = (i: number) => SLIDES[i] ?? "";
</script>

<template>
    <main class="c3-page">
        <template v-if="s === 'palette'">
            <CommandDialog v-model:open="paletteOpen" v-model="term">
                <CommandInput placeholder="Find a district" />
                <CommandList :class="list === 'none' ? 'c3-nobound' : undefined">
                    <CommandEmpty>No district matches.</CommandEmpty>
                    <CommandItem v-for="r in ROWS" :key="r" :value="r">{{ r }}</CommandItem>
                </CommandList>
            </CommandDialog>
        </template>

        <template v-else-if="s === 'vrail'">
            <div class="c3-vrail" :data-pos="pos" data-k="vrail">
                <PagerDots v-model:active="active" orientation="vertical" :count="SLIDES.length" :slide-label="slideLabel" />
            </div>
        </template>
    </main>
</template>

<style>
.c3-page {
    padding: 24px 16px;
    min-height: 100dvh;
    background: var(--background);
    color: var(--foreground);
}
/* A consumer that drops the list's bound, unlayered as a consumer's rule is. */
.c3-nobound {
    max-block-size: none;
    max-height: none;
}
.c3-vrail {
    position: fixed;
    inset-block-start: 50%;
    translate: 0 -50%;
}
.c3-vrail[data-pos="right"] {
    inset-inline-end: 8px;
}
.c3-vrail[data-pos="mid"] {
    inset-inline-start: 50%;
    translate: -50% -50%;
}
</style>
