<script setup lang="ts">
// Row 173: InfiniteScroll's loading row with a slotted skeleton grid (no width of its own, as a
// site writes one), and a second list with the default ring. `land()` brings the first page.
import { onMounted, ref } from "vue";
import { InfiniteScroll } from "@glass/components/infinite-scroll";
const loading = ref(true);
const landed = ref(false);
onMounted(() => {
    window.__m = { land: () => { landed.value = true; loading.value = false; } };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div id="slotted" style="inline-size: 26rem">
            <InfiniteScroll :is-loading="loading" :has-more="true">
                <div v-if="landed" id="grid" class="lr-grid"><div v-for="i in 3" :key="i" class="lr-card" /></div>
                <template #loading>
                    <div id="sk" class="lr-grid"><div v-for="i in 3" :key="i" class="lr-tile" /></div>
                </template>
            </InfiniteScroll>
        </div>
        <div id="ringed" style="inline-size: 26rem">
            <InfiniteScroll :is-loading="true" :has-more="true" />
        </div>
    </div>
</template>
<style>
.lr-grid { display: grid; grid-template-columns: repeat(3, minmax(4rem, 1fr)); gap: 12px; }
.lr-tile, .lr-card { aspect-ratio: 4 / 3; border-radius: 12px; background: #8884; }
</style>
