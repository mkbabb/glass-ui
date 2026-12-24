<script setup lang="ts">
// A bar that collapses on scroll, at the head of a column that scrolls.
import { ref } from "vue";
import { useScrollChrome } from "@glass/composables/motion/core";
defineProps<{ which: string }>();
const port = ref<HTMLElement | null>(null);
const bar = ref<HTMLElement | null>(null);
useScrollChrome(port, { collapseOnScroll: true, chromeRef: bar });
</script>
<template>
    <div ref="port" data-testid="port" class="b-port">
        <header ref="bar" data-testid="bar" class="b-bar scroll-chrome glass-resting">Reading</header>
        <p v-for="n in 60" :key="n" class="b-line">Line {{ n }}</p>
    </div>
</template>
<style>
main { padding: 0; margin: 0; }
.b-port { height: 600px; width: min(100vw, 720px); margin: 40px auto; overflow-y: auto; }
.b-bar { position: sticky; top: 12px; margin: 12px; height: 56px; border-radius: 10px; display: flex; align-items: center; padding: 0 16px; z-index: 1; }
.b-line { margin: 0 24px; height: 60px; }
</style>
