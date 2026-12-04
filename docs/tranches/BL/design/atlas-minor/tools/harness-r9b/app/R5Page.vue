<script setup lang="ts">
// Round 5's touch page (MB-42 and MB-126), ?am=r5-touch&kind=<fits|wide|near|cards>&fit=0|1:
// a DataTable in the page's flow at 390, inside a 344 px region (atlas's region at 390), with
// a page tall enough to scroll above and below it.
//   fits   three columns that fit the region
//   wide   twelve 120 px columns (1,440 px in 344)
//   near   columns 7 px wider than the region (atlas's /demand table at 390)
//   cards  wide, with `responsive` (the cards below the 640 px container)
// fit=1 sets `fit` on the table.
import { computed } from "vue";
import { DataTable, type DataTableColumn } from "@glass/components/data-table";

const params = new URLSearchParams(window.location.search);
const kind = params.get("kind") ?? "fits";
const fit = params.get("fit") === "1";
const count = kind === "fits" ? 3 : kind === "near" ? 3 : 12;
const columns = computed<DataTableColumn[]>(() =>
    Array.from({ length: count }, (_, i) => ({
        key: `c${i}`,
        label: i === 0 ? "District" : `Measure ${i}`,
        // near: 120 + 2 × 115.5 = 351 px in a 344 px region.
        width: kind === "fits" ? (i === 0 ? "140px" : "100px") : kind === "near" ? (i === 0 ? "120px" : "115.5px") : "120px",
        rowHeader: i === 0,
        align: i === 0 ? "left" : "right",
    })),
);
const rows = Array.from({ length: 24 }, (_, r) => {
    const row: Record<string, unknown> = { _id: `r${r}` };
    for (let i = 0; i < count; i++) row[`c${i}`] = i === 0 ? `District ${r + 1}` : ((r + 3) * 37 * i) % 1009;
    return row;
});
</script>

<template>
    <main class="r5-touch">
        <div class="r5-pad">above</div>
        <section id="region" class="r5-region" :data-kind="kind">
            <DataTable
                :columns="columns"
                :rows="rows"
                :fit="fit"
                :responsive="kind === 'cards'"
                aria-label="Measures"
            />
        </section>
        <div class="r5-pad">below</div>
    </main>
</template>

<style>
.r5-touch {
    padding: 0 23px;
}
.r5-pad {
    block-size: 900px;
}
.r5-region {
    inline-size: 344px;
}
.r5-region .table-container th,
.r5-region .table-container td {
    white-space: nowrap;
}
/* The same widths as the columns declare, so a tree whose DataTable has no `width` lays the
   table out as the cure does. */
.r5-region[data-kind="near"] :is(th, td):first-child {
    inline-size: 120px;
}
.r5-region[data-kind="near"] :is(th, td):not(:first-child) {
    inline-size: 115.5px;
}
.r5-region:is([data-kind="wide"], [data-kind="cards"]) :is(th, td) {
    inline-size: 120px;
}
</style>
