<script setup lang="ts">
// PagerDots over twenty pages, so the window slides, for rapid hops.
import { onMounted, ref } from "vue";
import { PagerDots } from "@glass/components/pager-dots";
const active = ref(4);
onMounted(() => {
    window.__m = { set: (v: unknown) => (active.value = Number(v)), active: () => active.value };
});
</script>
<template>
    <div class="m-page" data-ready>
        <PagerDots id="pager" v-model:active="active" :count="20" :window-fit="7" aria-label="Pages" />
    </div>
</template>
