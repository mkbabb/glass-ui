<script setup lang="ts">
import { onMounted, ref } from "vue";
import { SortableHandle, SortableItem, SortableList } from "@glass/components/sortable-list";
const rows = ref([
    { id: "a", label: "Draft the spec" },
    { id: "b", label: "Review the changes" },
    { id: "c", label: "Pair on the notes" },
    { id: "d", label: "Run the test plan" },
    { id: "e", label: "Send the letter" },
]);
onMounted(() => {
    window.__m = { order: () => rows.value.map((r) => r.id).join("") };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div style="inline-size: 26rem">
            <SortableList :items="rows" :get-id="(t) => t.id" :get-label="(t) => t.label" label="Tasks" @reorder="rows = $event">
                <SortableItem v-for="t in rows" :key="t.id" :id="t.id" :data-row="t.id">
                    <SortableHandle class="m-handle"><span>Grip</span></SortableHandle>
                    <span>{{ t.label }}</span>
                </SortableItem>
            </SortableList>
        </div>
    </div>
</template>
