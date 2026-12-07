<script setup lang="ts">
// R70-2: static docks set as sci's /svf sets them (orientation, shape, backdrop-mode, collapse,
// fit-content, anchor), each nested surface marked [data-w] for the probe: segmented tracks and
// indicators, a Select trigger, a range Slider, a Switch, a single Slider and a quiet Button.
// ?ink=paper adds atlas's paper rule (main.ts).
import { onMounted, ref } from "vue";
import { GlassDock, DockSeparator } from "@glass/components/dock";
import { SegmentedTabs } from "@glass/components/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Slider } from "@glass/components/slider";
import { Switch } from "@glass/components/switch";
import { Button } from "@glass/components/button";
const show = ref("district");
const rural = ref("all");
const by = ref("region");
const region = ref("all");
const nslp = ref([0, 6]);
const one = ref([3]);
const on = ref(true);
const SHOW = [
    { value: "district", label: "District" },
    { value: "charter", label: "Charter" },
    { value: "both", label: "Both" },
];
const RURAL = [
    { value: "all", label: "All" },
    { value: "urban", label: "Urban" },
    { value: "rural", label: "Rural" },
];
const BY = [
    { value: "region", label: "Region" },
    { value: "unit", label: "District" },
];
onMounted(() => {
    window.__m = { ink: () => new URLSearchParams(location.search).get("ink") ?? "default" };
});
const dock = {
    orientation: "horizontal",
    shape: "pill",
    "backdrop-mode": "static",
    collapse: false,
    "fit-content": true,
    anchor: "start",
} as const;
</script>
<template>
    <div class="m-page" data-ready>
        <div class="m-row">
            <GlassDock v-bind="dock" data-w="dock-place">
                <div class="m-seat">
                    <SegmentedTabs v-model="show" :options="SHOW" aria-label="Show" variant="pill" semantics="toggle" data-w="tabs-show" />
                </div>
                <DockSeparator />
                <div class="m-seat">
                    <span class="m-label">Rural</span>
                    <SegmentedTabs v-model="rural" :options="RURAL" aria-label="Rural" variant="pill" semantics="toggle" data-w="tabs-rural" />
                </div>
            </GlassDock>
            <GlassDock v-bind="dock" data-w="dock-nslp">
                <div class="m-seat" style="min-inline-size: 15rem">
                    <span class="m-label">NSLP</span>
                    <Slider v-model="nslp" :min="0" :max="6" :step="1" aria-label="NSLP" style="inline-size: 9rem" data-w="slider-range" />
                </div>
            </GlassDock>
            <GlassDock v-bind="dock" data-w="dock-where">
                <div class="m-seat">
                    <span class="m-label">Region</span>
                    <Select v-model="region">
                        <SelectTrigger aria-label="Region" style="min-block-size: 44px; min-inline-size: 8rem" data-w="select">
                            <SelectValue placeholder="All regions" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all" text-value="All regions">All regions</SelectItem>
                            <SelectItem value="north" text-value="North">North</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <DockSeparator />
                <div class="m-seat">
                    <span class="m-label">By</span>
                    <SegmentedTabs v-model="by" :options="BY" aria-label="By" variant="pill" semantics="toggle" data-w="tabs-by" />
                </div>
            </GlassDock>
            <GlassDock v-bind="dock" data-w="dock-more">
                <div class="m-seat">
                    <span class="m-label">Names</span>
                    <Switch v-model="on" aria-label="Names" data-w="switch" />
                </div>
                <DockSeparator />
                <div class="m-seat">
                    <Slider v-model="one" :min="0" :max="6" :step="1" aria-label="Year" style="inline-size: 9rem" data-w="slider-one" />
                </div>
                <DockSeparator />
                <Button emphasis="quiet" style="min-block-size: 44px" data-w="button">Download</Button>
            </GlassDock>
        </div>
    </div>
</template>
