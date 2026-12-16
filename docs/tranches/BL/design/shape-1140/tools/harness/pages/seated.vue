<script setup lang="ts">
// The seated cells: one set of controls bare, one in a GlassDock, one in an open
// Popover. Each set holds a SegmentedTabs, a ToggleGroup, an Input, a Slider and a
// Select trigger. Round 2 adds an unchecked checkbox, radio and switch to each set, and
// a fourth set on a glass Card, which seats nothing: the perimeter ink on a glass plate.
// The Card comes last, so the open Popover lies over the page, as in round 1, and never
// over the Card or the dock.
import { ref } from "vue";
import { GlassDock } from "@glass/components/dock";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Button } from "@glass/components/button";
import { SegmentedTabs } from "@glass/components/tabs";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { Input } from "@glass/components/input";
import { Slider } from "@glass/components/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Card } from "@glass/components/card";
import { Checkbox } from "@glass/components/checkbox";
import { Switch } from "@glass/components/switch";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";

const three = [
    { value: "a", label: "Day" },
    { value: "b", label: "Week" },
    { value: "c", label: "Month" },
];
const t1 = ref("b");
const t2 = ref("b");
const t3 = ref("b");
const g1 = ref("b");
const g2 = ref("b");
const g3 = ref("b");
const v1 = ref([40]);
const v2 = ref([40]);
const v3 = ref([40]);
const s1 = ref("a");
const s2 = ref("a");
const s3 = ref("a");
const t4 = ref("b");
const g4 = ref("b");
const v4 = ref([40]);
const s4 = ref("a");
</script>

<template>
    <div class="grid gap-6">
        <div class="flex flex-wrap items-center gap-3" data-set="bare">
            <SegmentedTabs v-model="t1" :options="three" aria-label="Range" />
            <ToggleGroup v-model="g1" type="single" aria-label="Mode"><ToggleGroupItem value="a">Alpha</ToggleGroupItem><ToggleGroupItem value="b">Beta</ToggleGroupItem><ToggleGroupItem value="c">Gamma</ToggleGroupItem></ToggleGroup>
            <Input model-value="Field" aria-label="Field" style="inline-size: 9rem" />
            <div style="inline-size: 9rem"><Slider v-model="v1" :max="100" aria-label="Level" /></div>
            <Select v-model="s1"><SelectTrigger aria-label="Pick" style="inline-size: 8rem"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a">Apple</SelectItem><SelectItem value="b">Pear</SelectItem></SelectContent></Select>
            <Checkbox aria-label="Check" data-bit="checkbox" /><RadioGroup default-value="a" aria-label="Pick one" style="display: flex"><RadioGroupItem value="a" aria-label="A" /><RadioGroupItem value="b" aria-label="B" data-bit="radio" /></RadioGroup><Switch aria-label="Switch" data-bit="switch" />
        </div>
        <div data-set="dock" style="display: flex">
            <GlassDock :collapse="false" fit-content aria-label="Seated">
                <SegmentedTabs v-model="t2" :options="three" aria-label="Range" />
                <ToggleGroup v-model="g2" type="single" aria-label="Mode"><ToggleGroupItem value="a">Alpha</ToggleGroupItem><ToggleGroupItem value="b">Beta</ToggleGroupItem><ToggleGroupItem value="c">Gamma</ToggleGroupItem></ToggleGroup>
                <Input model-value="Field" aria-label="Field" style="inline-size: 9rem" />
                <div style="inline-size: 9rem"><Slider v-model="v2" :max="100" aria-label="Level" /></div>
                <Select v-model="s2"><SelectTrigger aria-label="Pick" style="inline-size: 8rem"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a">Apple</SelectItem><SelectItem value="b">Pear</SelectItem></SelectContent></Select>
                <Checkbox aria-label="Check" data-bit="checkbox" /><RadioGroup default-value="a" aria-label="Pick one" style="display: flex"><RadioGroupItem value="a" aria-label="A" /><RadioGroupItem value="b" aria-label="B" data-bit="radio" /></RadioGroup><Switch aria-label="Switch" data-bit="switch" />
            </GlassDock>
        </div>
        <div style="block-size: 380px">
            <Popover :default-open="true">
                <PopoverTrigger as-child><Button emphasis="secondary">Options</Button></PopoverTrigger>
                <PopoverContent class="seat-pop" side="bottom" align="start" style="inline-size: auto; max-inline-size: none">
                    <div class="grid gap-3" data-set="popover">
                        <SegmentedTabs v-model="t3" :options="three" aria-label="Range" />
                        <ToggleGroup v-model="g3" type="single" aria-label="Mode"><ToggleGroupItem value="a">Alpha</ToggleGroupItem><ToggleGroupItem value="b">Beta</ToggleGroupItem><ToggleGroupItem value="c">Gamma</ToggleGroupItem></ToggleGroup>
                        <Input model-value="Field" aria-label="Field" style="inline-size: 9rem" />
                        <div style="inline-size: 9rem"><Slider v-model="v3" :max="100" aria-label="Level" /></div>
                        <Select v-model="s3"><SelectTrigger aria-label="Pick" style="inline-size: 8rem"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a">Apple</SelectItem><SelectItem value="b">Pear</SelectItem></SelectContent></Select>
                        <div class="flex items-center gap-2"><Checkbox aria-label="Check" data-bit="checkbox" /><RadioGroup default-value="a" aria-label="Pick one" style="display: flex"><RadioGroupItem value="a" aria-label="A" /><RadioGroupItem value="b" aria-label="B" data-bit="radio" /></RadioGroup><Switch aria-label="Switch" data-bit="switch" /></div>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
        <Card data-cell="seat-card"><div class="grid gap-3" data-set="card" style="padding: 16px; justify-items: start">
            <SegmentedTabs v-model="t4" :options="three" aria-label="Range" />
            <ToggleGroup v-model="g4" type="single" aria-label="Mode"><ToggleGroupItem value="a">Alpha</ToggleGroupItem><ToggleGroupItem value="b">Beta</ToggleGroupItem><ToggleGroupItem value="c">Gamma</ToggleGroupItem></ToggleGroup>
            <Input model-value="Field" aria-label="Field" style="inline-size: 9rem" />
            <div style="inline-size: 9rem"><Slider v-model="v4" :max="100" aria-label="Level" /></div>
            <Select v-model="s4"><SelectTrigger aria-label="Pick" style="inline-size: 8rem"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a">Apple</SelectItem><SelectItem value="b">Pear</SelectItem></SelectContent></Select>
            <div class="flex items-center gap-2"><Checkbox aria-label="Check" data-bit="checkbox" /><RadioGroup default-value="a" aria-label="Pick one" style="display: flex"><RadioGroupItem value="a" aria-label="A" /><RadioGroupItem value="b" aria-label="B" data-bit="radio" /></RadioGroup><Switch aria-label="Switch" data-bit="switch" /></div>
        </div></Card>
    </div>
</template>
