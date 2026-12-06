<script setup lang="ts">
// Row 161: a drag across each surface (the dock, a Slider, a Tabs list, a sortable
// handle) with page text either side, read for a selection.
import { onMounted, ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { SegmentedTabs } from "@glass/components/tabs";
import { Slider } from "@glass/components/slider";
import { SortableHandle, SortableItem, SortableList } from "@glass/components/sortable-list";
const tab = ref("a");
const page = ref("home");
const level = ref([50]);
const rows = ref([
    { id: "x", label: "First row" },
    { id: "y", label: "Second row" },
    { id: "z", label: "Third row" },
]);
onMounted(() => {
    window.__m = {};
});
</script>
<template>
    <div class="m-page" data-ready>
        <p class="m-text">Text above the dock.</p>
        <div id="dock-wrap" style="position: relative; block-size: 72px; inline-size: 40rem">
            <GlassDock :collapse="false" fit-content aria-label="Site" style="position: absolute; inset-inline-start: 0; inset-block-start: 0">
                <div class="contents" role="group" aria-label="Pages">
                    <DockControl v-for="p in ['home', 'reports', 'people']" :key="p" shape="tab" :aria-current="page === p ? 'page' : undefined" @click="page = p">
                        <span class="seat-face">{{ p }} page</span>
                    </DockControl>
                </div>
                <input id="dock-field" class="m-field" value="dock field words" aria-label="Field" style="inline-size: 9rem; padding: 4px 8px" />
            </GlassDock>
        </div>
        <p class="m-text">Text between the dock and the tabs.</p>
        <SegmentedTabs id="tabs" v-model="tab" :options="[{ value: 'a', label: 'Overview' }, { value: 'b', label: 'Details' }, { value: 'c', label: 'History' }]" motion="off" aria-label="Tabs" />
        <p class="m-text">Text between the tabs and the slider.</p>
        <div style="inline-size: 24rem"><Slider id="slider" v-model="level" aria-label="Level" /></div>
        <p class="m-text">Text between the slider and the list.</p>
        <div style="inline-size: 24rem">
            <SortableList :items="rows" :get-id="(t) => t.id" :get-label="(t) => t.label" label="Rows" @reorder="rows = $event">
                <SortableItem v-for="t in rows" :key="t.id" :id="t.id">
                    <SortableHandle class="m-handle"><span>Grip</span></SortableHandle>
                    <span>{{ t.label }}</span>
                </SortableItem>
            </SortableList>
        </div>
        <p class="m-text">Text below the list.</p>
    </div>
</template>
