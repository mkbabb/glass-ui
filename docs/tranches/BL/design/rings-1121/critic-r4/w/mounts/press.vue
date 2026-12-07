<script setup lang="ts">
// Rows 144 and 147 (with specular N1): a primary and a secondary Button pressed under reduced
// motion, a quiet toggle Button pressed and not, and a DataTable's sort header, on ?g=page|card.
import { onMounted, ref } from "vue";
import { Button } from "@glass/components/button";
import { DataTable } from "@glass/components/data-table";
const g = new URLSearchParams(location.search).get("g") ?? "page";
const pressed = ref(true);
const sort = ref<{ key: string; direction: "asc" | "desc" } | undefined>(undefined);
onMounted(() => {
    window.__m = { g: () => g };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div :class="['p-ground', g === 'card' && 'glass-resting']">
            <div class="p-row">
                <Button id="b-primary" emphasis="primary" style="inline-size: 10rem">Primary</Button>
                <Button id="b-secondary" emphasis="secondary" style="inline-size: 10rem">Secondary</Button>
                <Button id="b-quiet-on" emphasis="quiet" :aria-pressed="pressed" style="inline-size: 10rem">Bold</Button>
                <Button id="b-quiet-off" emphasis="quiet" aria-pressed="false" style="inline-size: 10rem">Italic</Button>
            </div>
            <div id="p-table" style="inline-size: 20rem">
                <DataTable :columns="[{ key: 'name', label: 'Name', sortable: true }, { key: 'year', label: 'Year', sortable: true }]" :rows="[{ _id: '1', name: 'Emma', year: 1815 }]" row-key="_id" aria-label="Books" :sort="sort" @update:sort="sort = $event" />
            </div>
        </div>
    </div>
</template>
<style>
.p-ground { padding: 28px; border-radius: 24px; display: grid; gap: 24px; inline-size: max-content; }
.p-row { display: flex; gap: 20px; align-items: center; }
</style>
