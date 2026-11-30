<script setup lang="ts">
// A sortable list of five rows, for the ghost's landing: the probe drags the first row's
// handle down two rows and reads the ghost every frame until it leaves the page.
import { ref } from "vue";
import { SortableHandle, SortableItem, SortableList } from "@glass/components/sortable-list";

const items = ref(["Alder", "Birch", "Cedar", "Dogwood", "Elm"].map((label, i) => ({ id: `r${i}`, label })));
</script>

<template>
    <div class="r7-sort" data-r2-ready style="padding: 48px; max-width: 420px">
        <SortableList
            :items="items"
            :get-id="(item: { id: string }) => item.id"
            :get-label="(item: { label: string }) => item.label"
            aria-label="Trees"
            @reorder="items = $event"
        >
            <SortableItem v-for="item in items" :key="item.id" :id="item.id" :data-row="item.id">
                <SortableHandle />
                {{ item.label }}
            </SortableItem>
        </SortableList>
    </div>
</template>
