<script setup lang="ts">
// The M1 ports page, one scenario per load (?s=):
//   still    a StillConstellation (when the tree has one) above a live Constellation, with
//            a tall spacer so the live one can be scrolled out of view and back
//   run      two expanded GlassDocks with many seats, run="plain" and the default
//   intent   two collapsed GlassDocks, hover-intent 300 and the default
//   expand   an ExpandableContainer opened from its in-flow frame (origin), and a Dialog
//            opened from the same frame
//   palette  a CommandDialog, and an inline Command field beside a Select trigger
//   pager    PagerDots with slideLabel, the rail at the screen's right edge
// Components a tree lacks are loaded by glob, so the page builds on every tree.
import { defineAsyncComponent, ref, shallowRef, watch, type Component } from "vue";
import { Constellation } from "@glass/components/constellation";
import { GlassDock, DockControl } from "@glass/components/dock";
import ExpandableContainer from "@glass/components/expandable-container/ExpandableContainer.vue";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@glass/components/dialog";
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@glass/components/command";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "still";

declare global {
    interface Window {
        __m1: Record<string, unknown> & { settles: string[]; picks: string[] };
    }
}
window.__m1 = { settles: [], picks: [] };

const stillMods = import.meta.glob("../../src/components/constellation/StillConstellation.vue");
const stillLoader = Object.values(stillMods)[0];
const Still: Component | null = stillLoader
    ? defineAsyncComponent(stillLoader as () => Promise<Component>)
    : null;
window.__m1.hasStill = !!stillLoader;
// A fixed field: 60 points on a jittered grid, the same on every tree.
const NODES: [number, number][] = [];
for (let i = 0; i < 60; i++) {
    const gx = i % 10;
    const gy = Math.floor(i / 10);
    NODES.push([(gx + 0.5 + 0.3 * Math.sin(i * 1.7)) / 10, (gy + 0.5 + 0.3 * Math.cos(i * 2.3)) / 6]);
}

const SEATS = Array.from({ length: 14 }, (_, i) => `Seat ${i + 1}`);

const open = ref(false);
const frameEl = shallowRef<HTMLElement | null>(null);
const dialogOpen = ref(false);
const opener = shallowRef<HTMLElement | null>(null);
watch(open, (v) => (window.__m1.open = v));
function onSettle(state: string) {
    window.__m1.settles.push(state);
}
window.__m1.setOpen = (v: boolean) => (open.value = v);
window.__m1.setDialog = (v: boolean) => (dialogOpen.value = v);

const paletteOpen = ref(s === "palette");
window.__m1.setPalette = (v: boolean) => (paletteOpen.value = v);
const DISTRICTS = ["Wake", "Durham", "Orange", "Chatham", "Johnston", "Harnett", "Lee", "Moore"];
const term = ref("");
const finderTerm = ref("");
const year = ref<string | undefined>(undefined);

const SLIDES = ["Materials", "Methods", "Results", "Discussion", "Appendix"];
const active = ref(0);
watch(active, (v) => (window.__m1.active = v), { immediate: true });
const slideLabel = (i: number) => SLIDES[i] ?? "";
</script>

<template>
    <main class="m1-page">
        <template v-if="s === 'still'">
            <section class="still-box" data-k="still">
                <component
                    :is="Still"
                    v-if="Still"
                    :nodes="NODES"
                    :aspect="10 / 6"
                    :degree="3"
                    fit="meet"
                />
            </section>
            <section class="live-box" data-k="live">
                <Constellation />
            </section>
            <div style="height: 3000px" />
        </template>

        <template v-else-if="s === 'run'">
            <div class="dock-row" data-k="plain">
                <GlassDock run="plain" collapse="open" :fit-content="false" collapsed-label="Plain">
                    <DockControl v-for="t in SEATS" :key="t" :aria-label="t">{{ t.slice(5) }}</DockControl>
                </GlassDock>
            </div>
            <div class="dock-row" data-k="scroll">
                <GlassDock collapse="open" collapsed-label="Default">
                    <DockControl v-for="t in SEATS" :key="t" :aria-label="t">{{ t.slice(5) }}</DockControl>
                </GlassDock>
            </div>
        </template>

        <template v-else-if="s === 'intent'">
            <div class="dock-row" data-k="slow">
                <GlassDock :hover-intent="300" collapsed-label="Slow">
                    <DockControl aria-label="One">1</DockControl>
                    <DockControl aria-label="Two">2</DockControl>
                </GlassDock>
            </div>
            <div class="dock-row" data-k="default">
                <GlassDock collapsed-label="Default">
                    <DockControl aria-label="One">1</DockControl>
                    <DockControl aria-label="Two">2</DockControl>
                </GlassDock>
            </div>
        </template>

        <template v-else-if="s === 'expand'">
            <div ref="frameEl" class="frame" data-k="frame">
                <ExpandableContainer v-model:open="open" :origin="frameEl" @settle="onSettle">
                    <div class="plate-body">Fund balance by year</div>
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

        <template v-else-if="s === 'palette'">
            <div class="finder" data-k="finder">
                <Select v-model="year">
                    <SelectTrigger data-k="select"><SelectValue placeholder="Year" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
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
            <CommandDialog v-model:open="paletteOpen" v-model="term">
                <CommandInput placeholder="Search" />
                <CommandList>
                    <CommandEmpty>No results.</CommandEmpty>
                    <CommandGroup heading="Districts">
                        <CommandItem v-for="d in DISTRICTS" :key="d" :value="d">{{ d }}</CommandItem>
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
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
.m1-page {
    padding: 24px 16px;
    min-height: 100dvh;
    background: var(--background);
    color: var(--foreground);
}
.still-box {
    width: min(600px, 100%);
    aspect-ratio: 10 / 6;
    position: relative;
}
.still-box > svg,
.still-box > * {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}
.live-box {
    width: min(600px, 100%);
    height: 300px;
    position: relative;
    margin-top: 16px;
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
.opener {
    margin: 24px 0 0 40px;
    padding: 8px 12px;
}
.finder {
    display: grid;
    gap: 12px;
    width: min(360px, 100%);
}
.pager-row {
    display: flex;
    justify-content: flex-end;
    margin-top: 300px;
}
</style>
