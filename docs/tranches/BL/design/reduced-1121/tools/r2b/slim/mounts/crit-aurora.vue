<script setup lang="ts">
// Critic round 1, row 04: an Aurora's ground change (a new palette), which needs no live field.
import { ref } from "vue";
import { Aurora, DEFAULT_AURORA_CONFIG } from "@glass/components/aurora";
const other = { ...DEFAULT_AURORA_CONFIG, palette: [{ L: 0.5, C: 0.12, h: 250 }, { L: 0.62, C: 0.12, h: 200 }, { L: 0.8, C: 0.08, h: 160 }] };
const config = ref(DEFAULT_AURORA_CONFIG);
window.__m = { ground: () => (config.value = other) };
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-stage"><Aurora :config="config" /></div>
    </div>
</template>
