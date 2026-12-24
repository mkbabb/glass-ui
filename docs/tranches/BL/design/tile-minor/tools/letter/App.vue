<script setup lang="ts">
import { ref } from "vue";
import Strip from "./Strip.vue";
import Today from "./Today.vue";
const a = ref("ease-out-back");
Object.assign(window as any, { __pick: (v: string) => (a.value = v), __get: () => a.value });
</script>
<template>
    <main style="padding: 24px; display: grid; gap: 24px; --motion-accent: oklch(0.45 0.15 300); --card-edge: #0003">
        <div v-for="w in [300, 640]" :key="w" :style="{ inlineSize: `${w}px`, display: 'grid', gap: '16px' }">
            <Today :data-w="w" data-k="today" :selected-id="a" @select="(t) => (a = t.id)" />
            <Strip :data-w="w" data-k="tile" :selected-id="a" @select="(t) => (a = t.id)" />
        </div>
    </main>
</template>
