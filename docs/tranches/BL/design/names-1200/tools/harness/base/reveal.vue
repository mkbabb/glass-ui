<script setup lang="ts">
import { shallowRef } from "vue";
import { useLiquidReveal } from "@glass/composables/motion/reveal/useLiquidReveal";
const body = shallowRef<HTMLElement | null>(null);
const source = shallowRef<HTMLElement | null>(null);
const { reveal } = useLiquidReveal(body, { trigger: source, preset: "bloom" });
(window as any).__reveal = reveal;
</script>
<template>
    <div style="position: relative; block-size: 500px; padding: 24px">
        <div ref="source" style="position: absolute; left: 60px; top: 260px; inline-size: 210px; block-size: 105px" />
        <div ref="body" data-body style="position: absolute; left: 200px; top: 60px; inline-size: 240px; block-size: 120px; background: var(--card); border: 1px solid">12 of 52</div>
    </div>
</template>
