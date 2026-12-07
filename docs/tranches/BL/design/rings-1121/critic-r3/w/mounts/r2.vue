<script setup lang="ts">
// Round 2's cells: every ring that restates the house ring, read per frame as focus comes and
// goes; a selected DataTable card under keyboard focus; a Switch whose disabled state flips;
// a quiet toggle on and off under the pointer.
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
import { Card } from "@glass/components/card";
import { Command, CommandInput, CommandList, CommandItem } from "@glass/components/command";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";

const sw = ref(true);
const dis = ref(false);
const chk = ref(false);
const chip = ref(false);
const radio = ref("a");
const text = ref("Words");
const pick = ref("one");
const level = ref([40]);
const range = ref([30, 70]);
const tab = ref("a");
const tabu = ref("a");
const tg = ref("a");
const sel = ref<PropertyKey>("1");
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
    window.__m = {
        disable: (v: unknown) => {
            dis.value = !!v;
        },
    };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div id="r-grid" class="r2-grid">
            <Button id="r-btn" emphasis="secondary">Secondary</Button>
            <Button id="r-quiet-on" emphasis="quiet" aria-pressed="true" style="inline-size: 8rem">Bold</Button>
            <Button id="r-quiet-off" emphasis="quiet" aria-pressed="false" style="inline-size: 8rem">Italic</Button>
            <Chip id="r-chip" mode="selectable" v-model="chip">Chip</Chip>
            <Switch id="r-switch" v-model="sw" :disabled="dis" aria-label="Switch" />
            <Checkbox id="r-check" v-model="chk" aria-label="Check" />
            <RadioGroup id="r-radio" v-model="radio" aria-label="Radio" class="r2-row">
                <RadioGroupItem value="a" aria-label="A" />
                <RadioGroupItem value="b" aria-label="B" />
            </RadioGroup>
            <Input id="r-input" v-model="text" aria-label="Field" style="inline-size: 9rem" />
            <Select v-model="pick">
                <SelectTrigger id="r-select" aria-label="Pick" style="inline-size: 9rem"><SelectValue /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="one">One</SelectItem>
                    <SelectItem value="two">Two</SelectItem>
                </SelectContent>
            </Select>
            <div style="inline-size: 11rem"><Slider id="r-slider" v-model="level" aria-label="Level" /></div>
            <div style="inline-size: 11rem"><Slider id="r-range" v-model="range" aria-label="Range" /></div>
            <div id="r-sortable" style="inline-size: 11rem">
                <SortableList :items="rows" :get-id="(t) => t.id" :get-label="(t) => t.label" label="Rows" @reorder="rows = $event">
                    <SortableItem v-for="t in rows" :key="t.id" :id="t.id">
                        <SortableHandle />
                        <span>{{ t.label }}</span>
                    </SortableItem>
                </SortableList>
            </div>
            <div id="r-timeline" style="inline-size: 14rem"><Timeline :segments="segs" current="b" label="Release" /></div>
            <SegmentedTabs id="r-tabs" v-model="tab" :options="[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]" motion="off" aria-label="Tabs" />
            <SegmentedTabs id="r-tabsu" v-model="tabu" variant="underline" :options="[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]" motion="off" aria-label="Underline tabs" />
            <ToggleGroup id="r-toggle" v-model="tg" type="single" aria-label="Toggle">
                <ToggleGroupItem value="a">A</ToggleGroupItem>
                <ToggleGroupItem value="b">B</ToggleGroupItem>
            </ToggleGroup>
            <FadingScroll id="r-fading" axis="x" aria-label="Strip" style="inline-size: 9rem">
                <div style="display: flex; gap: 8px; inline-size: 24rem; padding: 6px 0"><span v-for="n in 8" :key="n">Item {{ n }}</span></div>
            </FadingScroll>
            <div id="r-dark"><DarkModeToggle /></div>
            <Card id="r-card" :selected="false" style="inline-size: 9rem; padding: 12px">Option card</Card>
            <div id="r-command" style="inline-size: 12rem">
                <Command>
                    <CommandInput placeholder="Find" />
                    <CommandList><CommandItem value="one">One</CommandItem></CommandList>
                </Command>
            </div>
            <div id="r-pop" class="popover-content glass-floating" tabindex="0" style="padding: 12px">Plate</div>
            <div id="r-plate" class="focus-ring glass-resting" tabindex="0" style="padding: 12px">Resting</div>
            <div id="r-acc" style="inline-size: 10rem">
                <Accordion type="single" collapsible>
                    <AccordionItem value="a">
                        <AccordionTrigger>Details</AccordionTrigger>
                        <AccordionContent>More words.</AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger id="r-menu">Menu</DropdownMenuTrigger>
                <DropdownMenuContent><DropdownMenuItem>One</DropdownMenuItem></DropdownMenuContent>
            </DropdownMenu>
            <div id="r-bar" class="input-bar" style="inline-size: 10rem"><input id="r-bar-field" class="input-bar-field" aria-label="Bar" value="12" /></div>
            <div id="r-item" class="interactive-item" tabindex="0" style="padding: 8px 12px">Item</div>
            <Button id="r-dq-on" emphasis="quiet" tone="destructive" aria-pressed="true">Delete</Button>
            <Button id="r-dq-off" emphasis="quiet" tone="destructive" aria-pressed="false">Delete</Button>
            <Button id="r-host" emphasis="primary" style="--glass-capsule-fill: hsl(210 70% 45%); color: white">Host fill</Button>
        </div>
        <div id="r-cards" style="inline-size: 20rem">
            <DataTable :columns="[{ key: 'name', label: 'Name' }, { key: 'year', label: 'Year' }]" :rows="books" row-key="_id" aria-label="Cards" responsive :card-breakpoint="4000" selectable :selected-row-id="sel" @update:selected-row-id="sel = $event" />
        </div>
        <div id="r-table" style="inline-size: 18rem"><DataTable :columns="cols" :rows="books" row-key="_id" aria-label="Books" :sort="sort" @update:sort="sort = $event" /></div>
    </div>
</template>
<style>
.r2-grid { display: grid; grid-template-columns: repeat(5, max-content); gap: 24px 28px; align-items: center; }
.r2-row { display: flex; gap: 12px; }
</style>
