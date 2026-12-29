<script setup lang="ts">
import { reactive, ref } from "vue";
import { Chip } from "@glass/components/chip";
import { Button } from "@glass/components/button";
import { SegmentedTabs } from "@glass/components/tabs";
const lists = reactive<Record<string, string[]>>({ plain: ["a", "b", "c"], own: ["a", "b", "c"], ownrule: ["a", "b", "c"], none: ["a"], group: ["a", "b", "c"], slow: ["a"] });
const on = reactive<Record<string, boolean>>({});
const log = ((window as any).__log = [] as unknown[]);
function drop(k: string, x: string) {
    const el = document.querySelector(`[data-t="${k}-${x}"]`);
    log.push({ k, x, op: el && getComputedStyle(el).opacity, at: performance.now(), focus: document.activeElement?.tagName });
    lists[k]!.splice(lists[k]!.indexOf(x), 1);
}
function slow() { log.push({ k: "slow", at: performance.now() }); setTimeout(() => lists.slow!.splice(0, 1), 150); }
const tab = ref("a");
const n = ref(0);
</script>
<template>
<main style="padding:24px;display:grid;gap:24px;justify-items:start">
  <div class="row"><Chip v-for="x in lists.plain" :key="x" removable :remove-label="`Remove ${x}`" :data-t="`plain-${x}`" @remove="drop('plain', x)">{{ x }}</Chip></div>
  <TransitionGroup tag="div" class="row" name="own"><Chip v-for="x in lists.own" :key="x" class="ownchip" removable :remove-label="`Remove ${x}`" :data-t="`own-${x}`" @remove="drop('own', x)">{{ x }}</Chip></TransitionGroup>
  <TransitionGroup tag="div" class="row" name="own"><Chip v-for="x in lists.ownrule" :key="x" class="ownchip rule" removable :remove-label="`Remove ${x}`" :data-t="`ownrule-${x}`" @remove="drop('ownrule', x)">{{ x }}</Chip></TransitionGroup>
  <div class="row"><Chip v-for="x in lists.none" :key="x" class="none" removable remove-label="r" :data-t="`none-${x}`" @remove="drop('none', x)">{{ x }}</Chip><Chip v-for="x in lists.slow" :key="x" removable remove-label="r" data-t="slow-a" @remove="slow">slow</Chip></div>
  <div class="row" data-r="both">
    <Chip v-for="s in (['xs','sm','md','lg'] as const)" :key="s" v-model="on[s]" selectable removable :size="s" remove-label="r" :class="`b-${s}`">Both {{ s }}</Chip>
    <Chip v-model="on.cell" selectable removable shape="cell" remove-label="r" class="b-cell">Cell label</Chip>
    <Chip v-model="on.icon" selectable removable shape="icon" remove-label="r" class="b-icon" aria-label="i"><svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="9"/></svg></Chip>
    <Chip v-model="on.dis" selectable removable disabled remove-label="r" class="b-dis">Disabled</Chip>
    <Chip v-model="on.sel" selectable class="b-sel">Sel</Chip>
  </div>
  <div class="row" dir="rtl"><Chip v-model="on.rtl" selectable removable remove-label="r" class="b-rtl">Rtl label</Chip></div>
  <div style="inline-size:140px"><Chip v-model="on.long" selectable removable remove-label="r" class="b-long">A very long label that has to wrap in here</Chip></div>
  <button data-n @click="n++">n</button>
</main>
</template>
<style>
.row { display:flex; flex-wrap:wrap; gap:16px }
.ownchip { transition: transform 260ms ease, background-color 200ms; }
.own-leave-active { transition: transform 260ms ease, opacity 260ms ease !important; }
.own-leave-to { opacity:0; transform: translateX(20px); }
.rule[data-leaving] { opacity:1; scale:none; }
.none { transition:none }
</style>
