<script setup lang="ts">
import { nextTick, ref, shallowRef } from "vue";
import * as G from "@glass/index";
import { Input } from "@glass/components/input";
import { PagerDots } from "@glass/components/pager-dots";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { routeTransition } from "@glass/composables/motion/core";
defineProps<{ scene: string }>();
const w = window as any; const nf = ref(12), page = shallowRef(0), show = ref(false), dot = ref(0), sel = ref(false);
w.set = (k: string, v: unknown) => { ({ nf, show, page } as any)[k].value = v; return nextTick(); };
w.get = (k: string) => ({ nf, page } as any)[k].value;
const el = () => document.querySelector<HTMLElement>("article[data-page]");
const mutate = async () => { page.value = 1 - page.value; await nextTick(); };
w.go = (how: string, dir: number) => {
  w.__done = false;
  if (how === "helper") { const t = routeTransition({ nav: "lateral", direction: dir, source: el(), target: el, mutate } as any); void t.finished.then(() => (w.__done = true)); }
  else { document.documentElement.style.setProperty("--route-direction", String(dir)); const t = (document as any).startViewTransition({ update: mutate, types: ["lateral"] }); void t.finished.then(() => (w.__done = true)); }
};
</script>
<template>
  <main v-if="scene === 'nf'" style="padding:60px"><G.NumberField v-model="nf" :min="0" :max="15" data-t="number" style="width:200px"><G.NumberFieldStep direction="decrement" /><G.NumberFieldInput aria-label="n" /><G.NumberFieldStep direction="increment" /></G.NumberField></main>
  <main v-else-if="scene === 'press'" style="padding:40px;display:grid;gap:24px;width:500px">
    <G.Button data-t="btn">Go</G.Button>
    <ExpandableContainer data-t="exp" style="min-height:120px"><p data-t="para">Some text to read</p><Input model-value="x" aria-label="in" data-t="expin" /></ExpandableContainer>
    <G.Card :selected="sel" data-t="card"><G.CardContent><Input model-value="y" aria-label="in2" data-t="cardin" /></G.CardContent></G.Card>
    <PagerDots data-t="dots" :count="5" :model-value="dot" :active-index="dot" :active="dot" />
  </main>
  <main v-else-if="scene === 'dockin'" style="padding:80px"><div v-if="show" class="dock-in" data-t="d" style="width:200px;height:60px;background:#888">in</div></main>
  <main v-else-if="scene.startsWith('route')" style="padding:24px">
    <article v-if="page === 0" key="0" data-page="0" :style="{ background:'rgb(255,0,0)', width:'320px', height:'200px', viewTransitionName: scene === 'routecss' ? 'gl-route-window' : undefined }" />
    <article v-else key="1" data-page="1" :style="{ background:'rgb(0,0,255)', width:'600px', height:'300px', marginTop:'80px', viewTransitionName: scene === 'routecss' ? 'gl-route-window' : undefined }" />
  </main>
</template>
