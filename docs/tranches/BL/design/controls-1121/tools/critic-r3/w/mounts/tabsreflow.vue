<script setup lang="ts">
// Critic round 3: a draggable strip whose row reflows during a fling for a reason that is not a
// choice (a sibling of the strip grows, as a site's own status label might). `shift(px)` grows it.
import { onMounted, ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";
const OPTS = [
    { value: "one", label: "Overview" },
    { value: "two", label: "Details" },
    { value: "three", label: "History" },
    { value: "four", label: "Settings" },
];
const model = ref("one");
const gap = ref(40);
const commits: string[] = [];
onMounted(() => {
    window.__m = {
        model: () => model.value,
        set: (v: unknown) => (model.value = String(v)),
        commits: () => commits.slice(),
        shift: (px: unknown) => (gap.value += Number(px)),
    };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div style="display: flex; align-items: center">
            <div id="spacer" :style="{ inlineSize: `${gap}px`, flex: 'none' }" />
            <SegmentedTabs id="drag" v-model="model" :options="OPTS" motion="full" aria-label="Reflow" style="inline-size: 40rem" @update:model-value="(v: string) => commits.push(v)" />
        </div>
    </div>
</template>
