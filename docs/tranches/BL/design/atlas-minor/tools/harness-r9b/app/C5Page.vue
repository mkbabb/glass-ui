<script setup lang="ts">
// The round-5 critic's page, ?am=c5-tint: a selectable DataTable of twelve 120 px columns in
// a 344 x 400 region, so its viewport scrolls both ways. The probe scrolls it sideways, then
// hovers and selects a row, and reads each frame's tint on the row and on its first cell.
// ?am=c5-caption&rows=0|1: a responsive table with a caption under the card breakpoint.
import { ref } from "vue";
import { DataTable, type DataTableColumn } from "@glass/components/data-table";

const params = new URLSearchParams(window.location.search);
const mode = params.get("am") ?? "";
const columns: DataTableColumn[] = Array.from({ length: 12 }, (_, i) => ({
    key: `c${i}`,
    label: i === 0 ? "District" : `Measure ${i}`,
    width: "120px",
    align: i === 0 ? "left" : "right",
}));
const rowCount = mode === "c5-caption" && params.get("rows") === "0" ? 0 : 40;
const rows = ref(
    Array.from({ length: rowCount }, (_, r) => {
        const row: Record<string, unknown> = { _id: `r${r}` };
        for (let i = 0; i < 12; i++) row[`c${i}`] = i === 0 ? `District ${r + 1}` : ((r + 3) * 37 * i) % 1009;
        return row;
    }),
);
const selected = ref<PropertyKey | null>(null);
(window as unknown as { __c5Select: (id: string | null) => void }).__c5Select = (id) => {
    selected.value = id;
};
</script>

<template>
    <main class="c5-page">
        <section id="region" class="c5-region" :data-mode="mode">
            <DataTable
                v-if="mode === 'c5-tint'"
                :columns="columns"
                :rows="rows"
                selectable
                :selected-row-id="selected"
                aria-label="Measures"
            />
            <DataTable
                v-else
                :columns="columns"
                :rows="rows"
                responsive
                aria-label="Measures"
            >
                <template #caption>Measures by district</template>
            </DataTable>
        </section>
    </main>
</template>

<style>
.c5-page {
    padding: 24px;
}
.c5-region {
    inline-size: 344px;
    block-size: 400px;
    display: grid;
}
.c5-region th,
.c5-region td {
    white-space: nowrap;
}
</style>
