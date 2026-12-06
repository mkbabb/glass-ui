<script setup lang="ts">
// A DataTable whose sortable "Year" head sets headerClass="text-right" with no align, and whose "Pages"
// column sets align="right".
import { ref } from "vue";
import { DataTable, type DataTableColumn, type DataTableSort } from "@glass/components/data-table";
const rows = [
    { _id: "1", title: "Middlemarch", year: 1871, pages: 880 },
    { _id: "2", title: "Beloved", year: 1987, pages: 324 },
];
const columns: DataTableColumn[] = [
    { key: "title", label: "Title", sortable: true },
    { key: "year", label: "Year", sortable: true, headerClass: "text-right", class: "text-right" },
    { key: "pages", label: "Pages", sortable: true, align: "right" },
];
const sort = ref<DataTableSort | undefined>();
</script>

<template>
    <div class="m-page" data-ready>
        <div style="inline-size: 640px">
            <DataTable :columns="columns" :rows="rows" :sort="sort" row-key="_id" aria-label="Books" @update:sort="sort = $event" />
        </div>
    </div>
</template>
