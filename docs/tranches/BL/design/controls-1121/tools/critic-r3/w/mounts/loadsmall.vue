<script setup lang="ts">
// Critic round 3: a site's own small loading mark in InfiniteScroll's loading slot (a line of text),
// beside the default ring, in a 26rem list.
import { InfiniteScroll } from "@glass/components/infinite-scroll";
</script>
<template>
    <div class="m-page" data-ready>
        <div id="small" style="inline-size: 26rem">
            <InfiniteScroll :is-loading="true" :has-more="true">
                <div id="rows" style="block-size: 40px" />
                <template #loading><span id="lt" class="text-small">Loading more…</span></template>
            </InfiniteScroll>
        </div>
    </div>
</template>
