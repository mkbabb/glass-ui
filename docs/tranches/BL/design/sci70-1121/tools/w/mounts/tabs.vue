<script setup lang="ts">
// R70-1: SegmentedTabs as sci sets them, for the caption step's computed size at 390 px under a
// fine and a coarse pointer, with and without sci's critical slice (?slice=1, main.ts).
import { onMounted, ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";
const v = ref("all");
const RURAL = [
    { value: "all", label: "All" },
    { value: "urban", label: "Urban" },
    { value: "rural", label: "Rural" },
];
onMounted(() => {
    window.__m = {
        read: () => {
            const tab = document.querySelector(".segmented-tab")!;
            const root = getComputedStyle(document.documentElement);
            return {
                width: window.innerWidth,
                coarse: matchMedia("(pointer: coarse)").matches,
                narrow: matchMedia("(width < 768px)").matches,
                floor: root.getPropertyValue("--type-caption-floor").trim(),
                fontSize: getComputedStyle(tab).fontSize,
            };
        },
    };
});
</script>
<template>
    <div class="m-page" data-ready>
        <SegmentedTabs v-model="v" :options="RURAL" aria-label="Rural" variant="pill" semantics="toggle" />
    </div>
</template>
