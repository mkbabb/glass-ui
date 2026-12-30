<script setup lang="ts">
import { ref } from "vue";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
const open = ref(true);
</script>
<template>
    <!-- Home Assistant floor_fold.ts and pages.css:296-310, word for word -->
    <div class="hp" data-size="desktop"><Collapsible v-model:open="open" class="hp-floor"><CollapsibleTrigger data-k="fold">Up</CollapsibleTrigger>
        <CollapsibleContent class="hp-floor-body" force-mount data-k="region"><article v-for="i in 5" :key="i" class="hp-card" style="height: 60px">room {{ i }}</article></CollapsibleContent></Collapsible></div>
</template>
<style>
.hp-floor-body { color: inherit; }
.hp-floor-body[data-state="closed"] { content-visibility: hidden; block-size: 0; transition: content-visibility var(--spring-present-duration) allow-discrete; }
.hp:not([data-size="phone"]) .hp-floor-body { transition: none; animation: none; }
</style>
