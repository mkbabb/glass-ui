<script setup lang="ts">
// v9's own cells, beside the critic's page (/sci4.html): a SegmentedTabs strip inside an open
// ConfiguratorLayer in a 200 px column, the first tab chosen (a sideways swipe or wheel on a
// tab: does the strip pan its tabs, or the column?) and the last tab chosen (is it in view?);
// a closed layer holding the strip and a ConfiguratorRow, opened by its trigger; and a 120 px
// column, the width of keyframes' Controls sheet, holding a ConfiguratorRow.
import { ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";
import { ConfiguratorLayer, ConfiguratorRow } from "@glass/components/configurator";

const LABELS = ["Enrollment", "Expenditure", "Attendance", "Graduation", "Teachers", "Transportation", "Nutrition", "Facilities"];
const TABS8 = LABELS.map((l) => ({ value: l.toLowerCase(), label: l }));
const t = ref<Record<string, string>>({ first: "enrollment", last: "facilities", closed: "facilities" });
</script>

<template>
    <main class="s9-page">
        <section class="s9-col" data-testid="l-first">
            <ConfiguratorLayer label="Family" :default-open="true">
                <SegmentedTabs v-model="t.first" :options="TABS8" aria-label="Family, first chosen" />
            </ConfiguratorLayer>
        </section>
        <section class="s9-col" data-testid="l-last">
            <ConfiguratorLayer label="Family" :default-open="true">
                <SegmentedTabs v-model="t.last" :options="TABS8" aria-label="Family, last chosen" />
            </ConfiguratorLayer>
        </section>
        <section class="s9-col" data-testid="l-closed">
            <ConfiguratorLayer label="Closed" :default-open="false">
                <SegmentedTabs v-model="t.closed" :options="TABS8" aria-label="Family, closed layer" />
                <ConfiguratorRow label="Specular intensity" sub="the catch-light" name="--glass-specular-intensity-hover">
                    <div style="block-size: 8px" />
                </ConfiguratorRow>
            </ConfiguratorLayer>
        </section>
        <section class="s9-col s9-col--120" data-testid="l-120">
            <ConfiguratorLayer label="Glass" :default-open="true">
                <ConfiguratorRow label="Specular intensity" sub="the catch-light" name="--glass-specular-intensity-hover">
                    <div style="block-size: 8px" />
                </ConfiguratorRow>
            </ConfiguratorLayer>
        </section>
        <div class="s9-tail" aria-hidden="true" />
    </main>
</template>

<style>
.s9-page {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 32px;
    padding: 16px;
    overflow-x: clip;
}
.s9-col {
    inline-size: 200px;
    max-block-size: 320px;
    overflow-y: auto;
}
.s9-col--120 {
    inline-size: 120px;
}
.s9-tail {
    block-size: 120vh;
}
</style>
