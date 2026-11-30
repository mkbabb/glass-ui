<script setup lang="ts">
// Round 4 critic's page: ?sp=4&m=dark|light&g=busy|plain. Hosts whose ::before box is made
// on an element that already exists: shown by v-show, given a rung class, or given the
// glass material by an emphasis change. window.__c4Show(on), __c4Rung(on), __c4Emph(on)
// move them through Vue. Every measured host carries a data-w name.
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { Card } from "@glass/components/card";
import { GlassDock, DockControl } from "@glass/components/dock";

const params = new URLSearchParams(window.location.search);
const ground = params.get("g") === "plain" ? "plain" : "busy";
const show = ref(false);
const rung = ref(false);
const emph = ref(false);
const w = window as unknown as Record<string, (on: boolean) => void>;
w.__c4Show = (on) => { show.value = on; };
w.__c4Rung = (on) => { rung.value = on; };
w.__c4Emph = (on) => { emph.value = on; };
</script>

<template>
    <main class="sp-page" :data-ground="ground">
        <section class="sp-row">
            <div v-show="show" class="glass-resting c4-pane" data-w="c4-vshow-pane"></div>
            <div :class="['c4-pane', rung && 'glass-resting']" data-w="c4-class-pane"></div>
            <Card v-show="show" class="c4-pane" data-w="c4-vshow-card"><div class="c4-body">Card</div></Card>
        </section>
        <section class="sp-row">
            <Button v-show="show" data-w="c4-vshow-btn">Shown</Button>
            <Button v-show="show" aria-pressed="true" data-w="c4-vshow-held">Shown held</Button>
            <Button :emphasis="emph ? 'secondary' : 'quiet'" data-w="c4-emph-btn">Emphasis</Button>
            <Button :emphasis="emph ? 'secondary' : 'quiet'" aria-pressed="true" data-w="c4-emph-held">Emphasis held</Button>
        </section>
        <section class="sp-row">
            <GlassDock v-show="show" :collapse="false" fit-content aria-label="Shown dock" data-w="c4-dock">
                <DockControl :active="true" aria-label="Seat" data-w="c4-vshow-seat">
                    <svg class="sp-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7" /></svg>
                </DockControl>
                <DockControl aria-label="Seat 2" data-w="c4-vshow-seat-plain">
                    <svg class="sp-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7" /></svg>
                </DockControl>
            </GlassDock>
        </section>
    </main>
</template>

<style>
.c4-pane {
    width: 240px;
    height: 160px;
    border-radius: 24px;
}
.c4-body {
    padding: 16px;
}
</style>
