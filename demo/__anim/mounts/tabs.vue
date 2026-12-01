<script setup lang="ts">
// SegmentedTabs in its documented states. Test ids: tabs-<cell>. Inside a cell:
// .segmented-indicator (the one moving pill or ink mark) and .segmented-tab
// (the buttons, in order; [data-active] on the selected one).
import { ref } from "vue";
import { SegmentedTabs, type SegmentedTabOption } from "@glass/components/tabs";

const four: SegmentedTabOption[] = [
    { label: "Grid", value: "grid" },
    { label: "List", value: "list" },
    { label: "Kanban", value: "kanban" },
    { label: "Timeline", value: "timeline" },
];
const uneven: SegmentedTabOption[] = [
    { label: "A", value: "a" },
    { label: "Much longer label", value: "b" },
    { label: "Mid", value: "c" },
];
const pill = ref("grid");
const pillReduced = ref("grid");
const pillUneven = ref("a");
const vertical = ref("grid");
const underline = ref("grid");
const underlineV = ref("grid");
const tabsPanel = ref("grid");
const body: Record<string, string> = {
    grid: "Grid panel: short.",
    list: "List panel: a somewhat longer line of text that wraps differently.",
    kanban: "Kanban panel.",
    timeline: "Timeline panel: three lines of text so the panel height changes when this one is selected. Line two. Line three.",
};
</script>

<template>
    <div class="anim-row">
        <div class="anim-cell">
            <span class="anim-label">tabs-pill · motion full (drag default)</span>
            <div data-testid="tabs-pill">
                <SegmentedTabs v-model="pill" :options="four" aria-label="pill" />
            </div>
            <span class="anim-label" data-testid="tabs-pill-value">{{ pill }}</span>
        </div>
        <div class="anim-cell">
            <span class="anim-label">tabs-pill-reduced · motion reduced (click only)</span>
            <div data-testid="tabs-pill-reduced">
                <SegmentedTabs v-model="pillReduced" :options="four" motion="reduced" aria-label="pill reduced" />
            </div>
        </div>
        <div class="anim-cell">
            <span class="anim-label">tabs-pill-uneven · widths differ</span>
            <div data-testid="tabs-pill-uneven">
                <SegmentedTabs v-model="pillUneven" :options="uneven" aria-label="uneven" />
            </div>
        </div>
    </div>
    <div class="anim-row">
        <div class="anim-cell">
            <span class="anim-label">tabs-vertical</span>
            <div data-testid="tabs-vertical">
                <SegmentedTabs v-model="vertical" :options="four" orientation="vertical" aria-label="vertical" />
            </div>
        </div>
        <div class="anim-cell">
            <span class="anim-label">tabs-underline</span>
            <div data-testid="tabs-underline">
                <SegmentedTabs v-model="underline" :options="four" variant="underline" aria-label="underline" />
            </div>
        </div>
        <div class="anim-cell">
            <span class="anim-label">tabs-underline-vertical</span>
            <div data-testid="tabs-underline-vertical">
                <SegmentedTabs
                    v-model="underlineV"
                    :options="four"
                    variant="underline"
                    orientation="vertical"
                    aria-label="underline vertical"
                />
            </div>
        </div>
    </div>
    <div class="anim-cell" style="width: 520px">
        <span class="anim-label">tabs-panel · semantics tabs, with a content panel (the swap)</span>
        <div data-testid="tabs-panel">
            <SegmentedTabs v-model="tabsPanel" :options="four" semantics="tabs" aria-label="panel" />
        </div>
        <p data-testid="tabs-panel-body" style="max-width: 460px; margin: 0">{{ body[tabsPanel] }}</p>
    </div>
</template>
