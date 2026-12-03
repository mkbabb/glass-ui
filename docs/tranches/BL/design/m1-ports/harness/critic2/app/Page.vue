<script setup lang="ts">
// Critic round 2's page, one scenario per load (?c2=1&s=):
//   palette  M-12: a CommandDialog opened at mount with 40 rows, so the list stands at its
//            bound (`--overlay-max-block`); the probe reads the plate's box against the
//            screen at several heights
//   vrail    M-25: a vertical PagerDots with slideLabel at the screen's right edge; the probe
//            hovers a middle dot and reads the name's box against its neighbours
//   expand   M-11: the round 2 page's frame and container, for a close that turns the open
//            round and a reopen that turns the close round
import { ref, shallowRef, watch } from "vue";
import ExpandableContainer from "@glass/components/expandable-container/ExpandableContainer.vue";
import { CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "palette";

declare global {
    interface Window {
        __c2: Record<string, unknown> & { settles: string[] };
    }
}
window.__c2 = { settles: [] };

const ROWS = Array.from({ length: 40 }, (_, i) => `District ${String(i + 1).padStart(2, "0")}`);
const paletteOpen = ref(s === "palette");
const term = ref("");

const SLIDES = ["Materials", "Methods", "Results", "Discussion", "Appendix"];
const active = ref(0);
watch(active, (v) => (window.__c2.active = v), { immediate: true });
const slideLabel = (i: number) => SLIDES[i] ?? "";

const open = ref(false);
const frameEl = shallowRef<HTMLElement | null>(null);
window.__c2.setOpen = (v: boolean) => (open.value = v);
function onSettle(state: string) {
    window.__c2.settles.push(state);
}
</script>

<template>
    <main class="c2-page">
        <template v-if="s === 'palette'">
            <CommandDialog v-model:open="paletteOpen" v-model="term">
                <CommandInput placeholder="Find a district" />
                <CommandList>
                    <CommandEmpty>No district matches.</CommandEmpty>
                    <CommandItem v-for="r in ROWS" :key="r" :value="r">{{ r }}</CommandItem>
                </CommandList>
            </CommandDialog>
        </template>

        <template v-else-if="s === 'vrail'">
            <div class="vrail" data-k="vrail">
                <PagerDots v-model:active="active" orientation="vertical" :count="SLIDES.length" :slide-label="slideLabel" />
            </div>
        </template>

        <template v-else-if="s === 'expand'">
            <div ref="frameEl" class="frame" data-k="frame">
                <ExpandableContainer v-model:open="open" :origin="frameEl" @settle="onSettle">
                    <div class="plate-body"><span class="label" data-k="label">Fund balance by year</span></div>
                </ExpandableContainer>
            </div>
        </template>
    </main>
</template>

<style>
.c2-page {
    padding: 24px 16px;
    min-height: 100dvh;
    background: var(--background);
    color: var(--foreground);
}
.vrail {
    position: fixed;
    inset-inline-end: 8px;
    inset-block-start: 50%;
    translate: 0 -50%;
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
</style>
