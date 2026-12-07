<script setup lang="ts">
// Rows 137, 138, 139 (the scroller and the tabs), 140, 146 (the range's end), O-104 (1):
// every focusable atom on one ground, read for its keyboard ring. ?g=page|card|tint|sheet.
import { onMounted, ref } from "vue";
import { Button } from "@glass/components/button";
import { Chip } from "@glass/components/chip";
import { Switch } from "@glass/components/switch";
import { Checkbox } from "@glass/components/checkbox";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";
import { Input } from "@glass/components/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Slider } from "@glass/components/slider";
import { SortableHandle, SortableItem, SortableList } from "@glass/components/sortable-list";
import { Timeline } from "@glass/components/timeline";
import { DataTable } from "@glass/components/data-table";
import { SegmentedTabs } from "@glass/components/tabs";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { FadingScroll } from "@glass/components/fading-scroll";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { PagerDots } from "@glass/components/pager-dots";

const g = new URLSearchParams(location.search).get("g") ?? "page";
const on = ref(false);
const sw = ref(false);
const chk = ref(false);
const radio = ref("a");
const text = ref("Words");
const pick = ref("one");
const level = ref([40]);
const range = ref([30, 70]);
const hue = ref([50]);
const tab = ref("a");
const tabu = ref("a");
const tg = ref("a");
const page = ref(0);
const open = ref(false);
const rows = ref([
    { id: "x", label: "First row" },
    { id: "y", label: "Second row" },
]);
const segs = [
    { key: "a", label: "Plan", state: "completed" as const },
    { key: "b", label: "Build", state: "active" as const },
    { key: "c", label: "Ship" },
];
const cols = [
    { key: "name", label: "Name", sortable: true },
    { key: "year", label: "Year", sortable: true },
];
const books = [
    { _id: "1", name: "Emma", year: 1815 },
    { _id: "2", name: "Persuasion", year: 1817 },
];
const sort = ref<{ key: string; direction: "asc" | "desc" } | undefined>(undefined);
onMounted(() => {
    window.__m = { g: () => g };
});
</script>
<template>
    <div class="m-page" :data-g="g" data-ready>
        <p class="m-text">Ground: {{ g }}</p>
        <div :class="['r-ground', 'r-' + g, g === 'card' && 'glass-resting', g === 'sheet' && 'glass-overlay']">
            <div class="r-grid">
                <Button id="a-btn" emphasis="secondary">Secondary</Button>
                <Button id="a-quiet" emphasis="quiet">Quiet</Button>
                <Chip id="a-chip" mode="selectable" v-model="on">Chip</Chip>
                <Switch id="a-switch" v-model="sw" aria-label="Switch" />
                <Checkbox id="a-check" v-model="chk" aria-label="Check" />
                <RadioGroup id="a-radio" v-model="radio" aria-label="Radio" class="r-row">
                    <RadioGroupItem value="a" aria-label="A" />
                    <RadioGroupItem value="b" aria-label="B" />
                </RadioGroup>
                <Input id="a-input" v-model="text" aria-label="Field" style="inline-size: 10rem" />
                <Select v-model="pick">
                    <SelectTrigger id="a-select" aria-label="Pick" style="inline-size: 10rem"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="one">One</SelectItem>
                        <SelectItem value="two">Two</SelectItem>
                    </SelectContent>
                </Select>
                <div style="inline-size: 12rem"><Slider id="a-slider" v-model="level" aria-label="Level" /></div>
                <div style="inline-size: 12rem"><Slider id="a-range" v-model="range" aria-label="Range" /></div>
                <div style="inline-size: 12rem"><Slider id="a-spectrum" v-model="hue" variant="spectrum" aria-label="Hue" style="--glass-slider-track-background: linear-gradient(90deg, red, yellow, lime, cyan, blue, magenta, red)" /></div>
                <div id="a-sortable" style="inline-size: 12rem">
                    <SortableList :items="rows" :get-id="(t) => t.id" :get-label="(t) => t.label" label="Rows" @reorder="rows = $event">
                        <SortableItem v-for="t in rows" :key="t.id" :id="t.id">
                            <SortableHandle />
                            <span>{{ t.label }}</span>
                        </SortableItem>
                    </SortableList>
                </div>
                <div id="a-timeline" style="inline-size: 16rem"><Timeline :segments="segs" current="b" label="Release" /></div>
                <div id="a-table" style="inline-size: 18rem"><DataTable :columns="cols" :rows="books" row-key="_id" aria-label="Books" :sort="sort" @update:sort="sort = $event" /></div>
                <SegmentedTabs id="a-tabs" v-model="tab" :options="[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]" motion="off" aria-label="Tabs" />
                <SegmentedTabs id="a-tabsu" v-model="tabu" variant="underline" :options="[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]" motion="off" aria-label="Underline tabs" />
                <ToggleGroup id="a-toggle" v-model="tg" type="single" aria-label="Toggle">
                    <ToggleGroupItem value="a">A</ToggleGroupItem>
                    <ToggleGroupItem value="b">B</ToggleGroupItem>
                </ToggleGroup>
                <FadingScroll id="a-fading" axis="x" aria-label="Strip" style="inline-size: 10rem">
                    <div style="display: flex; gap: 8px; inline-size: 24rem; padding: 6px 0"><span v-for="n in 8" :key="n">Item {{ n }}</span></div>
                </FadingScroll>
                <div id="a-dark"><DarkModeToggle /></div>
                <div id="a-coll">
                    <Collapsible v-model:open="open">
                        <CollapsibleTrigger>Details</CollapsibleTrigger>
                        <CollapsibleContent>Hidden words.</CollapsibleContent>
                    </Collapsible>
                </div>
                <div id="a-pager"><PagerDots v-model:active="page" :count="4" aria-label="Pages" /></div>
            </div>
        </div>
    </div>
</template>
<style>
.r-ground { padding: 28px; border-radius: 24px; }
.r-grid { display: grid; grid-template-columns: repeat(4, max-content); gap: 28px 32px; align-items: center; }
.r-row { display: flex; gap: 12px; }
.r-tint { background: color-mix(in oklab, oklch(0.8 0.15 80) 45%, var(--card)); }
.dark .r-tint { background: color-mix(in oklab, oklch(0.55 0.14 80) 40%, var(--card)); }
.r-sheet { --glass-veil-tier: var(--glass-veil-sheet); }
</style>
