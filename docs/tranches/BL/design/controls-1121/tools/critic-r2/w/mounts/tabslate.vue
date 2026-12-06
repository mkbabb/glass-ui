<script setup lang="ts">
// Critic, round 2: a draggable strip whose owner takes the drag's choice 650 ms late,
// past the seat's 400 ms hold.
import { onMounted, ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";
const OPTS = [
    { value: "one", label: "Overview" },
    { value: "two", label: "Details" },
    { value: "three", label: "History" },
    { value: "four", label: "Settings" },
];
const late = ref("one");
function later(v: string) {
    setTimeout(() => (late.value = v), 650);
}
onMounted(() => {
    window.__m = { late: () => late.value };
});
</script>
<template>
    <div class="m-page" data-ready>
        <SegmentedTabs id="late" :model-value="late" :options="OPTS" motion="full" aria-label="Late" @update:model-value="later" />
    </div>
</template>
