<script setup lang="ts">
import { Configurator } from "@glass/components/configurator";
const q = new URLSearchParams(location.search);
const h = q.get("h") ?? "auto";
const presets = [{ key: "one", label: "One" }, { key: "two", label: "Two" }];
const stage = q.get("stage") ?? "full";
</script>
<template>
    <div style="padding: 16px" :style="{ blockSize: h === 'auto' ? 'auto' : `${h}px`, boxSizing: 'content-box' }">
        <Configurator :presets="presets" active-preset="one" :class="h === 'auto' ? '' : 'cfg-fill'">
            <template #stage><div data-stage :style="{ blockSize: stage === 'full' ? '100%' : `${stage}px`, background: 'var(--muted)' }" /></template>
            <template #controls><p v-for="i in 14" :key="i">Control {{ i }}</p></template>
        </Configurator>
    </div>
</template>

<style>
.cfg-fill { block-size: 100%; }
</style>
