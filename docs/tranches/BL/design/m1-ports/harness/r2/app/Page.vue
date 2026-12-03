<script setup lang="ts">
// Round 2's page, one scenario per load (?r2=1&s=):
//   ink     M-8: a StillConstellation in three hosts, beside a reference drawn with atlas's
//           line's two stroke rules (the line's StillConstellation.vue, u/sp-integ-glass):
//           a host that sets only `color` (StoryGround), one that sets both tokens
//           (Atmosphere), and a bare one
//   expand  M-11: an ExpandableContainer opened from its frame, with a label whose painted
//           box is read per frame, and a Dialog opened from a button (when the tree's Dialog
//           takes an origin)
//   pager   M-25: PagerDots with slideLabel at the screen's right edge
//   field   M-12: an inline Command field after a Select trigger, for a keyboard focus
import { defineAsyncComponent, ref, shallowRef, watch, type Component } from "vue";
import ExpandableContainer from "@glass/components/expandable-container/ExpandableContainer.vue";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@glass/components/dialog";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "ink";

declare global {
    interface Window {
        __r2: Record<string, unknown> & { settles: string[] };
    }
}
window.__r2 = { settles: [] };

const stillMods = import.meta.glob("../../src/components/constellation/StillConstellation.vue");
const stillLoader = Object.values(stillMods)[0];
const Still: Component | null = stillLoader
    ? defineAsyncComponent(stillLoader as () => Promise<Component>)
    : null;
window.__r2.hasStill = !!stillLoader;
const NODES: [number, number][] = [];
for (let i = 0; i < 60; i++) {
    const gx = i % 10;
    const gy = Math.floor(i / 10);
    NODES.push([(gx + 0.5 + 0.3 * Math.sin(i * 1.7)) / 10, (gy + 0.5 + 0.3 * Math.cos(i * 2.3)) / 6]);
}
const HOSTS = ["current", "tokens", "bare"] as const;
const WEIGHTS = [1 / 6, 1 / 2, 5 / 6];

const open = ref(false);
const frameEl = shallowRef<HTMLElement | null>(null);
const dialogOpen = ref(false);
const opener = shallowRef<HTMLElement | null>(null);
watch(open, (v) => (window.__r2.open = v));
function onSettle(state: string) {
    window.__r2.settles.push(state);
}
window.__r2.setOpen = (v: boolean) => (open.value = v);
window.__r2.setDialog = (v: boolean) => (dialogOpen.value = v);

const SLIDES = ["Materials", "Methods", "Results", "Discussion", "Appendix"];
const active = ref(0);
watch(active, (v) => (window.__r2.active = v), { immediate: true });
const slideLabel = (i: number) => SLIDES[i] ?? "";

const DISTRICTS = ["Wake", "Durham", "Orange", "Chatham"];
const finderTerm = ref("");
const year = ref<string | undefined>(undefined);
</script>

<template>
    <main class="r2-page">
        <template v-if="s === 'ink'">
            <section v-for="k in HOSTS" :key="k" class="still-box" :class="`host-${k}`" :data-k="k">
                <component :is="Still" v-if="Still" :nodes="NODES" :aspect="10 / 6" :degree="3" fit="meet" />
                <svg class="line-ref" viewBox="0 0 100 60" aria-hidden="true">
                    <path v-for="(w, i) in WEIGHTS" :key="i" class="line-edges" d="M10 10L40 30" :stroke-opacity="w" />
                    <path class="line-nodes" d="M10 10h0" />
                </svg>
            </section>
        </template>

        <template v-else-if="s === 'expand'">
            <div ref="frameEl" class="frame" data-k="frame">
                <ExpandableContainer v-model:open="open" :origin="frameEl" @settle="onSettle">
                    <div class="plate-body"><span class="label" data-k="label">Fund balance by year</span></div>
                </ExpandableContainer>
            </div>
            <button ref="opener" class="opener" data-k="opener" @click="dialogOpen = true">Open note</button>
            <Dialog v-model:open="dialogOpen" :origin="opener">
                <DialogContent>
                    <DialogTitle>Note</DialogTitle>
                    <DialogDescription>From its opener.</DialogDescription>
                </DialogContent>
            </Dialog>
        </template>

        <template v-else-if="s === 'pager'">
            <button class="before" data-k="before">Before</button>
            <div class="pager-row" data-k="pager">
                <PagerDots v-model:active="active" :count="SLIDES.length" :slide-label="slideLabel" />
            </div>
        </template>

        <template v-else-if="s === 'field'">
            <div class="finder" data-k="finder">
                <Select v-model="year">
                    <SelectTrigger data-k="select"><SelectValue placeholder="Year" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                    </SelectContent>
                </Select>
                <Command v-model="finderTerm">
                    <CommandInput placeholder="Find a district" />
                    <CommandList>
                        <CommandEmpty>No district matches.</CommandEmpty>
                        <CommandItem v-for="d in DISTRICTS" :key="d" :value="d">{{ d }}</CommandItem>
                    </CommandList>
                </Command>
            </div>
        </template>
    </main>
</template>

<style>
.r2-page {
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
.host-tokens {
    --constellation-node: color-mix(in oklab, var(--foreground) 22%, transparent);
    --constellation-edge: color-mix(in oklab, var(--foreground) 7%, transparent);
}
.dark .host-tokens {
    --constellation-node: color-mix(in oklab, var(--foreground) 26%, transparent);
    --constellation-edge: color-mix(in oklab, var(--foreground) 8%, transparent);
}
/* atlas's line, StillConstellation.vue: the two stroke rules as written there. */
.line-edges {
    fill: none;
    stroke: var(--constellation-edge, currentColor);
    stroke-width: 1;
}
.line-nodes {
    fill: none;
    stroke: var(--constellation-node, currentColor);
    stroke-width: 2.5;
    stroke-linecap: round;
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
.opener {
    margin: 24px 0 0 40px;
}
.pager-row {
    display: flex;
    justify-content: flex-end;
    margin-top: 300px;
}
.finder {
    display: grid;
    gap: 12px;
    width: min(360px, 100%);
}
</style>
