<script setup lang="ts">
// The critic's pager cells. ?mode=shrink: 18 dots in a 200 px box, the rail at max-inline-size 100%.
// ?mode=count: 18 dots with the #count slot, at 9/18, stepped to 10/18 by __m.step().
import { ref } from "vue";
import { PagerDots } from "@glass/components/pager-dots";
const q = new URLSearchParams(location.search);
const mode = q.get("mode") ?? "shrink";
const active = ref(Number(q.get("at") ?? 8));
window.__m = { step: () => (active.value += 1) };
</script>

<template>
    <div class="m-page" data-ready>
        <div v-if="mode === 'shrink'" data-w-box style="inline-size: 200px">
            <PagerDots v-model:active="active" :count="18" style="max-inline-size: 100%" data-w-pager />
        </div>
        <PagerDots v-else v-model:active="active" :count="18" data-w-pager>
            <template #count="{ active: a, count: n }">{{ a + 1 }}/{{ n }}</template>
        </PagerDots>
    </div>
</template>
