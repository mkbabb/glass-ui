<script setup lang="ts">
import { EasingCurve } from "@glass/components/easing";
const d = "M 0 1 C 0.34 -0.56, 0.64 0, 1 0";
const s = "M 0 1 H 0.25 V 0.75 H 0.5 V 0.5 H 0.75 V 0.25 H 1 V 0";
</script>
<template>
    <div style="display: flex; flex-wrap: wrap; gap: 24px; padding: 24px">
        <div v-for="p in [0, 0.2, 0.45, 0.8, 1]" :key="p" :data-at="p" style="inline-size: 200px"><EasingCurve :strokes="[{ d }]" :progress="p" /></div>
        <div data-at="step" style="inline-size: 200px"><EasingCurve :strokes="[{ d: s }]" :progress="0.6" /></div>
        <div data-at="none" style="inline-size: 200px"><EasingCurve :strokes="[{ d }]" /></div>
    </div>
</template>
