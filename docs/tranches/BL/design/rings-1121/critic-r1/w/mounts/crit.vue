<script setup lang="ts">
// The critic's cells: a selected DataTable card under keyboard focus, a Switch whose
// disabled state flips, and the rings that restate the house ring, each read per frame.
import { onMounted, ref } from "vue";
import { Button } from "@glass/components/button";
import { Switch } from "@glass/components/switch";
import { Checkbox } from "@glass/components/checkbox";
import { Input } from "@glass/components/input";
import { Slider } from "@glass/components/slider";
import { SegmentedTabs } from "@glass/components/tabs";
import { DataTable } from "@glass/components/data-table";
import { Card } from "@glass/components/card";

const sw = ref(true);
const dis = ref(false);
const chk = ref(false);
const text = ref("Words");
const level = ref([40]);
const tab = ref("a");
const sel = ref<PropertyKey>("1");
const cols = [
    { key: "name", label: "Name" },
    { key: "year", label: "Year" },
];
const books = [
    { _id: "1", name: "Emma", year: 1815 },
    { _id: "2", name: "Persuasion", year: 1817 },
];
onMounted(() => {
    window.__m = {
        disable: (v: unknown) => {
            dis.value = !!v;
        },
    };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div class="c-grid">
            <Button id="c-btn" emphasis="secondary">Secondary</Button>
            <Switch id="c-switch" v-model="sw" :disabled="dis" aria-label="Switch" />
            <Checkbox id="c-check" v-model="chk" aria-label="Check" />
            <Input id="c-input" v-model="text" aria-label="Field" style="inline-size: 10rem" />
            <div style="inline-size: 12rem"><Slider id="c-slider" v-model="level" aria-label="Level" /></div>
            <SegmentedTabs id="c-tabs" v-model="tab" :options="[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]" motion="off" aria-label="Tabs" />
            <Card id="c-card" role="option" tabindex="0" aria-selected="false" style="inline-size: 10rem; padding: 12px">Option card</Card>
        </div>
        <div id="c-table" style="inline-size: 20rem">
            <DataTable :columns="cols" :rows="books" row-key="_id" aria-label="Books" responsive :card-breakpoint="4000" selectable :selected-row-id="sel" @update:selected-row-id="sel = $event" />
        </div>
    </div>
</template>
<style>
.c-grid { display: grid; grid-template-columns: repeat(4, max-content); gap: 28px 32px; align-items: center; }
</style>
