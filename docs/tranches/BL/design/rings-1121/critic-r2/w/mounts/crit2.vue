<script setup lang="ts">
// The round 2 critic's extra rings: the ones the lane's page does not mount, each composing
// the house ring, plus the invalid field, selectable table rows and the Button states.
import { onMounted, ref } from "vue";
import { Button } from "@glass/components/button";
import { Chip } from "@glass/components/chip";
import { Input } from "@glass/components/input";
import { Checkbox } from "@glass/components/checkbox";
import { Switch } from "@glass/components/switch";
import { PagerDots } from "@glass/components/pager-dots";
import { DataTable } from "@glass/components/data-table";
import { Badge } from "@glass/components/badge";
import { Slider } from "@glass/components/slider";

const page = ref(1);
const sel = ref<PropertyKey>("1");
const text = ref("Bad");
const bad = ref(false);
const swOn = ref(true);
const swOff = ref(false);
const chipOn = ref(false);
const hue = ref([120]);
const books = [
    { _id: "1", name: "Emma", year: 1815 },
    { _id: "2", name: "Persuasion", year: 1817 },
];
onMounted(() => {
    window.__m = {};
});
</script>
<template>
    <div class="m-page" data-ready>
        <div id="x-grid" class="x-grid">
            <div id="x-pager"><PagerDots v-model="page" :count="5" aria-label="Pages" /></div>
            <Chip id="x-remove" mode="removable" remove-label="Remove tag">Removable</Chip>
            <Chip id="x-select" mode="selectable" v-model="chipOn">Pick</Chip>
            <Input id="x-invalid" v-model="text" invalid aria-label="Invalid field" style="inline-size: 9rem" />
            <Checkbox id="x-badcheck" v-model="bad" data-invalid aria-label="Invalid check" />
            <Switch id="x-sw-on" v-model="swOn" disabled aria-label="Disabled on" />
            <Switch id="x-sw-off" v-model="swOff" disabled aria-label="Disabled off" />
            <Button id="x-aria-dis" emphasis="secondary" aria-disabled="true">Aria disabled</Button>
            <Button id="x-dis" emphasis="secondary" disabled>Disabled</Button>
            <Button id="x-dprimary" emphasis="primary" tone="destructive">Remove</Button>
            <Button id="x-host2" emphasis="secondary" style="--glass-capsule-fill: hsl(150 50% 40%); color: white">Host 2</Button>
            <Button id="x-text" emphasis="text">Text</Button>
            <Button id="x-dq-on" emphasis="quiet" tone="destructive" aria-pressed="true">Mute</Button>
            <Badge id="x-badge-sm" size="sm">Small</Badge>
            <Badge id="x-badge-md" size="md">Medium</Badge>
            <Badge id="x-badge-lg" size="lg">Large</Badge>
            <div style="inline-size: 11rem"><Slider id="x-hue" v-model="hue" variant="spectrum" :min="0" :max="360" aria-label="Hue" /></div>
        </div>
        <div id="x-rows" style="inline-size: 22rem">
            <DataTable :columns="[{ key: 'name', label: 'Name' }, { key: 'year', label: 'Year' }]" :rows="books" row-key="_id" aria-label="Rows" selectable :selected-row-id="sel" @update:selected-row-id="sel = $event" />
        </div>
    </div>
</template>
<style>
.x-grid { display: grid; grid-template-columns: repeat(5, max-content); gap: 24px 28px; align-items: center; }
</style>
