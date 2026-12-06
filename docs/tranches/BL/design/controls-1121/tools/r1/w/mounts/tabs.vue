<script setup lang="ts">
// A draggable SegmentedTabs strip (motion full) and a plain one, for the drag-morph
// release, the cancelled drag, the pill's bounds and the drag selection reads.
import { onMounted, ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";
const OPTS = [
    { value: "one", label: "Overview" },
    { value: "two", label: "Details" },
    { value: "three", label: "History" },
    { value: "four", label: "Settings" },
];
const model = ref("one");
const plain = ref("one");
const commits: string[] = [];
onMounted(() => {
    window.__m = {
        model: () => model.value,
        set: (v: unknown) => (model.value = String(v)),
        commits: () => commits.slice(),
    };
});
function onUpdate(v: string) {
    commits.push(v);
}
</script>
<template>
    <div class="m-page" data-ready>
        <p class="m-text" id="before">Text before the strip: a drag across the strips must select none of this.</p>
        <SegmentedTabs id="drag" v-model="model" :options="OPTS" motion="full" aria-label="Drag" @update:model-value="onUpdate" />
        <SegmentedTabs id="plain" v-model="plain" :options="OPTS" motion="off" aria-label="Plain" />
        <p class="m-text" id="after">Text after the strip.</p>
    </div>
</template>
