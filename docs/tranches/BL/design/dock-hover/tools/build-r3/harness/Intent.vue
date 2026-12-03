<script setup lang="ts">
// The hover intent's page (the dock hover lane's build seat, round 3): an in-flow folded dock 700 px down the page, so
// a wheel scrolls it under a still pointer, laid out as m1-asks' witness page lays its dock.
//   intent=<ms>  the dock's hoverIntent (absent: the default)
//   end=1        a persistent end, one seat ("Mode") that counts its presses on data-presses
// The scheme follows prefers-color-scheme.
import { ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const q = new URLSearchParams(location.search);
const intent = Number(q.get("intent")) || undefined;
const end = q.get("end") === "1";
const presses = ref(0);
document.documentElement.classList.toggle("dark", matchMedia("(prefers-color-scheme: dark)").matches);
</script>

<template>
    <main class="w-page" :data-presses="presses">
        <div style="height: 700px" />
        <div id="dock-row" style="display: flex; justify-content: center; padding: 12px 0">
            <GlassDock id="dock" collapse="closed" fit-content collapsed-label="Figure tools" :hover-intent="intent">
                <DockControl v-for="i in 4" :key="i" :aria-label="`Tool ${i}`">T{{ i }}</DockControl>
                <template #collapsed><span style="padding: 0 12px">Tools</span></template>
                <template v-if="end" #persistent-end>
                    <DockControl aria-label="Mode" data-seat="mode" @click="presses++">M</DockControl>
                </template>
            </GlassDock>
        </div>
        <div style="height: 2600px" />
    </main>
</template>
