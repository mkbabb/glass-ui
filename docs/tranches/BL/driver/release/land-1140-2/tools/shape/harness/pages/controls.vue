<script setup lang="ts">
// Every control, mark, surface and capsule the corner census reads, once each, with the
// sizes and the wrapped and wide cases the bar arm takes.
import { ref } from "vue";
import { Plus, Star } from "@lucide/vue";
import { Button } from "@glass/components/button";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { SegmentedTabs } from "@glass/components/tabs";
import { Input } from "@glass/components/input";
import { Textarea } from "@glass/components/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Chip } from "@glass/components/chip";
import { Badge } from "@glass/components/badge";
import { Checkbox } from "@glass/components/checkbox";
import { Metric } from "@glass/components/metric";
import { Slider } from "@glass/components/slider";
import { Card } from "@glass/components/card";
import { Avatar } from "@glass/components/avatar";
import { Switch } from "@glass/components/switch";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";
import { PagerDots } from "@glass/components/pager-dots";
import { StatusDot } from "@glass/components/status-dot";

const three = [
    { value: "a", label: "Day" },
    { value: "b", label: "Week" },
    { value: "c", label: "Month" },
];
const six = ["One", "Two", "Three", "Four", "Five", "Six"].map((l) => ({ value: l, label: l }));
const tab = ref("b");
const wide = ref("Two");
const vert = ref("b");
const tg = ref("b");
const sel = ref("a");
const vol = ref([40]);
const page = ref(1);
const radio = ref("x");
const on = ref(true);
</script>

<template>
    <div class="grid gap-4" style="max-width: 1100px">
        <section class="flex flex-wrap items-center gap-3" data-group="buttons">
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg">Large</Button>
            <Button emphasis="quiet" icon-only aria-label="Add"><Plus aria-hidden="true" /></Button>
            <Button emphasis="secondary" icon-only size="lg" aria-label="Star"><Star aria-hidden="true" /></Button>
            <div style="inline-size: 7rem"><Button data-cell="wrapped-button">A label that wraps to two lines</Button></div>
        </section>
        <section class="flex flex-wrap items-center gap-3" data-group="toggles">
            <ToggleGroup v-model="tg" type="single" size="sm" aria-label="S"><ToggleGroupItem value="a">A</ToggleGroupItem><ToggleGroupItem value="b">B</ToggleGroupItem></ToggleGroup>
            <ToggleGroup v-model="tg" type="single" aria-label="M"><ToggleGroupItem value="a">Alpha</ToggleGroupItem><ToggleGroupItem value="b">Beta</ToggleGroupItem></ToggleGroup>
            <ToggleGroup v-model="tg" type="single" size="lg" aria-label="L"><ToggleGroupItem value="a">Alpha</ToggleGroupItem><ToggleGroupItem value="b">Beta</ToggleGroupItem></ToggleGroup>
            <div style="inline-size: 6rem"><ToggleGroup v-model="tg" type="single" aria-label="W"><ToggleGroupItem value="a" data-cell="wrapped-toggle">A label that wraps</ToggleGroupItem></ToggleGroup></div>
        </section>
        <section class="flex flex-wrap items-start gap-3" data-group="tabs">
            <SegmentedTabs v-model="tab" :options="three" aria-label="Range" />
            <div style="inline-size: 34rem"><SegmentedTabs v-model="wide" :options="six" aria-label="Wide" class="w-full" data-cell="wide-strip" /></div>
            <SegmentedTabs v-model="vert" :options="three" orientation="vertical" aria-label="Vertical" />
        </section>
        <section class="flex flex-wrap items-center gap-3" data-group="fields">
            <Input size="sm" model-value="Small" aria-label="Small" style="inline-size: 10rem" />
            <Input model-value="Medium" aria-label="Medium" style="inline-size: 10rem" />
            <Input size="lg" model-value="Large" aria-label="Large" style="inline-size: 10rem" />
            <Textarea model-value="Notes" rows="2" aria-label="Notes" style="inline-size: 14rem" />
            <Select v-model="sel">
                <SelectTrigger aria-label="Pick" style="inline-size: 10rem"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="a">Apple</SelectItem><SelectItem value="b">Pear</SelectItem></SelectContent>
            </Select>
        </section>
        <section class="flex flex-wrap items-center gap-3" data-group="chips">
            <Chip data-cell="chip-default">Default</Chip>
            <Chip shape="rounded" data-cell="chip-rounded">Rounded</Chip>
            <Chip shape="pill" data-cell="chip-pill">Pill</Chip>
            <Chip shape="icon" aria-label="Star" data-cell="chip-icon"><Star aria-hidden="true" /></Chip>
            <Chip shape="cell" data-cell="chip-cell">Cell<span>12</span></Chip>
            <Chip mode="removable" remove-label="Remove A" data-cell="chip-removable">Removable</Chip>
            <Chip mode="removable" shape="pill" remove-label="Remove B" data-cell="chip-removable-pill">Pill removable</Chip>
        </section>
        <section class="flex flex-wrap items-center gap-3" data-group="marks">
            <Badge>Count 3</Badge>
            <Badge variant="outline">Draft</Badge>
            <kbd class="kbd">K</kbd>
            <Checkbox id="cb1" :model-value="true" aria-label="Check" />
            <Metric label="Load" :value="12" loading />
            <Switch v-model="on" aria-label="Switch" />
            <RadioGroup v-model="radio" aria-label="Radio" class="flex gap-2"><RadioGroupItem value="x" /><RadioGroupItem value="y" /></RadioGroup>
            <StatusDot state="online" label="Online" />
            <PagerDots v-model:active="page" :count="4" aria-label="Pages" />
            <Avatar label="Grace Hopper" shape="circle" />
            <Avatar label="Ada Lovelace" shape="square" />
        </section>
        <section class="flex flex-wrap items-center gap-3" data-group="slider">
            <div style="inline-size: 16rem"><Slider v-model="vol" :max="100" aria-label="Volume" /></div>
        </section>
        <section class="grid gap-3" style="grid-template-columns: repeat(3, minmax(0, 1fr))" data-group="surfaces">
            <Card data-cell="card"><div style="padding: 12px">Card</div></Card>
            <Card corner="room" data-cell="card-room"><div style="padding: 12px">Room card</div></Card>
            <Card data-cell="card-outer"><Card data-cell="card-nested"><div style="padding: 8px">Nested</div></Card></Card>
            <Metric posture="cell" label="Queue" :value="18" :delta="-4" />
        </section>
    </div>
</template>
