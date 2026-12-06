<script setup lang="ts">
// Round 2's thumb cell: a spectrum Slider, whose thumb reads `--corner-shape-thumb`.
import { ref } from "vue";
import { Slider } from "@glass/components/slider";
const value = ref([40]);
</script>

<template>
    <div data-ready style="padding: 48px; inline-size: 320px">
        <Slider v-model="value" variant="spectrum" :min="0" :max="100" />
    </div>
</template>
