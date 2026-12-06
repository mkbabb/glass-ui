<script setup lang="ts">
// Critic, row 153's seat: a draggable strip whose owner refuses the drag's choice, and
// one whose owner takes it 150 ms late (a write after an async step, as a route's).
import { onMounted, ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";
const OPTS = [
    { value: "one", label: "Overview" },
    { value: "two", label: "Details" },
    { value: "three", label: "History" },
    { value: "four", label: "Settings" },
];
const late = ref("one");
const asks: string[] = [];
function refuse(v: string) {
    asks.push("refuse:" + v);
}
function later(v: string) {
    asks.push("late:" + v);
    setTimeout(() => (late.value = v), 150);
}
onMounted(() => {
    window.__m = { late: () => late.value, asks: () => asks.slice() };
});
</script>
<template>
    <div class="m-page" data-ready>
        <SegmentedTabs id="refuse" model-value="one" :options="OPTS" motion="full" aria-label="Refuse" @update:model-value="refuse" />
        <SegmentedTabs id="late" :model-value="late" :options="OPTS" motion="full" aria-label="Late" @update:model-value="later" />
    </div>
</template>
