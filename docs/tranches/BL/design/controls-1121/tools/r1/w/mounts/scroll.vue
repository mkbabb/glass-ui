<script setup lang="ts">
// InfiniteScroll with its loading and end states driven by hand, for the end line's arrival.
import { onMounted, ref } from "vue";
import { InfiniteScroll } from "@glass/components/infinite-scroll";
const loading = ref(true);
const more = ref(true);
onMounted(() => {
    window.__m = { end: () => { loading.value = false; more.value = false; } };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div style="inline-size: 26rem">
            <InfiniteScroll :is-loading="loading" :has-more="more">
                <p class="m-text">Row one</p>
                <p class="m-text">Row two</p>
                <template #end><span id="end">That is everything.</span></template>
            </InfiniteScroll>
        </div>
    </div>
</template>
