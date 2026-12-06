<script setup lang="ts">
// Critic, row 154: a drop from one list into a sibling list of the same group. The
// receiving list's rows below the insertion and a line below that list are read per frame.
import { onMounted, ref } from "vue";
import { SortableHandle, SortableItem, SortableList } from "@glass/components/sortable-list";
type Row = { id: string; label: string };
const a = ref<Row[]>([
    { id: "a1", label: "Draft the spec" },
    { id: "a2", label: "Review the changes" },
    { id: "a3", label: "Pair on the notes" },
]);
const b = ref<Row[]>([
    { id: "b1", label: "Run the test plan" },
    { id: "b2", label: "Send the letter" },
    { id: "b3", label: "File the report" },
    { id: "b4", label: "Close the issue" },
]);
function insertB(index: number, item: unknown) {
    const next = b.value.slice();
    next.splice(index, 0, item as Row);
    b.value = next;
}
onMounted(() => {
    window.__m = { a: () => a.value.map((r) => r.id).join(","), b: () => b.value.map((r) => r.id).join(",") };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div style="display: flex; gap: 48px; align-items: start">
            <div style="inline-size: 22rem">
                <SortableList id="la" :items="a" group="g" :get-id="(t) => t.id" :get-label="(t) => t.label" label="Left" @reorder="a = $event" @insert="(i, it) => { const n = a.slice(); n.splice(i, 0, it); a = n; }">
                    <SortableItem v-for="t in a" :key="t.id" :id="t.id" :data-row="t.id">
                        <SortableHandle class="m-handle"><span>Grip</span></SortableHandle>
                        <span>{{ t.label }}</span>
                    </SortableItem>
                </SortableList>
            </div>
            <div style="inline-size: 22rem">
                <SortableList id="lb" :items="b" group="g" :get-id="(t) => t.id" :get-label="(t) => t.label" label="Right" @reorder="b = $event" @insert="insertB">
                    <SortableItem v-for="t in b" :key="t.id" :id="t.id" :data-row="t.id">
                        <SortableHandle class="m-handle"><span>Grip</span></SortableHandle>
                        <span>{{ t.label }}</span>
                    </SortableItem>
                </SortableList>
                <p id="below" class="m-text">The line under the right list.</p>
            </div>
        </div>
    </div>
</template>
