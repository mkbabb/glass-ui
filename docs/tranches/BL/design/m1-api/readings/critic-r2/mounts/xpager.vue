<script setup lang="ts">
// The critic's bare rail (no #count): ?n=, ?o=horizontal|vertical, ?fit= (windowFit), ?at=.
import { ref } from "vue";
import { PagerDots } from "@glass/components/pager-dots";
const q = new URLSearchParams(location.search);
const n = Number(q.get("n") ?? 7);
const o = (q.get("o") ?? "horizontal") as "horizontal";
const fit = q.get("fit") ? Number(q.get("fit")) : undefined;
const active = ref(Number(q.get("at") ?? 2));
window.__m = { step: () => (active.value += 1) };
</script>

<template>
    <div class="m-page m-center" data-ready>
        <PagerDots v-model:active="active" :count="n" :orientation="o" :window-fit="fit" data-w-pager />
    </div>
</template>
