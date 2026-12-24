<script setup lang="ts">
// layout="detached", as fourier-analysis mounts it (VisualizationView.vue:609), with its own two
// style blocks over it, or none. `form` is its workspace's: sheet, rail, or none for glass's own.
import "../fourier/workspace.css";
import "../fourier/rail.css";
import { Configurator } from "@glass/components/configurator";
const q = new URLSearchParams(location.search);
const h = q.get("h") ?? "auto", form = q.get("form") ?? "none", pane = q.get("pane") ?? "canvas", view = q.get("view") ?? "viz", gap = q.get("gap");
const host = form === "none" ? "" : `workspace-host ${view}-workspace`;
</script>
<template>
    <div :class="host" :data-form="form === 'none' ? undefined : form" :data-pane="pane"
        style="--page-gutter: 1rem; display: flex; flex-direction: column" :style="{ '--configurator-detached-gap': gap ?? undefined, blockSize: h === 'auto' ? 'auto' : `${h}px` }">
        <Configurator scroll-mode="auto" layout="detached" :class="`${view}-configurator glass-opaque ${form === 'none' && h !== 'auto' ? 'fill' : ''}`">
            <template #stage><div data-stage style="block-size: 100%; background: var(--muted)" /></template>
            <template #controls><p v-for="i in 14" :key="i">Control {{ i }}</p></template>
        </Configurator>
    </div>
</template>
<style>
.fill { flex: 1; min-block-size: 0; }
</style>
