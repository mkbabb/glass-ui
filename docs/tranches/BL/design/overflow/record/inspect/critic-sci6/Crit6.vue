<script setup lang="ts">
// The seventh critic's page (2026-11-28, on v10). Each cell holds an open ConfiguratorLayer in
// a container or a state the earlier pages did not read:
//   - a full-width selected Chip in a layer whose body has no inline padding (keyframes sets
//     `p-0` on its code pane's body), and the same Chip with the body's own padding;
//   - a sticky row in a layer inside a 200 px tall scroller;
//   - a button at the end of a 300 px row, focused from script and by Tab;
//   - a layer in a min-content box, in an auto table cell, in a float, and absolutely placed
//     (every shrink-to-fit sizing that reads the layer's min-content);
//   - a right-to-left column holding the 300 px box and the eight-tab strip;
//   - a layer inside a `touch-action: pan-y` box and inside a `touch-action: none` box;
//   - keyframes' Keyframes pane: a layer whose body is `flex grow flex-col space-y-0 p-0`,
//     flush in an unpadded section inside a vertical scroller, holding a well that the probe
//     shakes as keyframes.js's `shake` preset does (translateX to ±10 px).
import { ref } from "vue";
import { Chip } from "@glass/components/chip";
import { ConfiguratorLayer, ConfiguratorRow } from "@glass/components/configurator";
import { SegmentedTabs } from "@glass/components/tabs";
import MixedBody from "../__crit5/MixedBody.vue";

const LABELS = ["Enrollment", "Expenditure", "Attendance", "Graduation", "Teachers", "Transportation", "Nutrition", "Facilities"];
const TABS8 = LABELS.map((l) => ({ value: l.toLowerCase(), label: l }));
const rtlTab = ref("facilities");
const chipA = ref(true);
const chipB = ref(true);
</script>

<template>
    <main class="c6-page">
        <section class="c6-col" data-testid="k-chip-p0">
            <ConfiguratorLayer label="No padding" :default-open="true" body-class="p-0">
                <Chip v-model="chipA" mode="selectable" class="w-full">Students with disabilities</Chip>
            </ConfiguratorLayer>
        </section>
        <section class="c6-col" data-testid="k-chip-pad">
            <ConfiguratorLayer label="Padded" :default-open="true">
                <Chip v-model="chipB" mode="selectable" class="w-full">Students with disabilities</Chip>
            </ConfiguratorLayer>
        </section>
        <section class="c6-col c6-tall" data-testid="k-sticky">
            <ConfiguratorLayer label="Sticky" :default-open="true">
                <div data-probe="sticky" style="position: sticky; top: 0; background: canvas; z-index: 1">Sticky row</div>
                <div v-for="i in 14" :key="i" style="block-size: 24px">Row {{ i }}</div>
            </ConfiguratorLayer>
        </section>
        <section class="c6-col" data-testid="k-focus">
            <ConfiguratorLayer label="Focus" :default-open="true">
                <button type="button" data-probe="near">Near</button>
                <div style="display: flex; inline-size: 300px; gap: 8px">
                    <span style="flex: 1 1 auto">A row of 300 px</span>
                    <button type="button" data-probe="far">Far</button>
                </div>
            </ConfiguratorLayer>
        </section>
        <section data-testid="k-mincontent" class="c6-mincontent">
            <ConfiguratorLayer label="Min-content" :default-open="true"><MixedBody /></ConfiguratorLayer>
        </section>
        <section data-testid="k-table" class="c6-tablebox">
            <table style="inline-size: 200px; border-collapse: collapse">
                <tbody>
                    <tr>
                        <td style="padding: 0">
                            <ConfiguratorLayer label="Table cell" :default-open="true"><MixedBody /></ConfiguratorLayer>
                        </td>
                    </tr>
                </tbody>
            </table>
        </section>
        <section data-testid="k-float" class="c6-floatbox">
            <div style="float: left">
                <ConfiguratorLayer label="Float" :default-open="true"><MixedBody /></ConfiguratorLayer>
            </div>
        </section>
        <section data-testid="k-abs" class="c6-absbox">
            <div style="position: absolute; inset-inline-start: 0; inset-block-start: 0">
                <ConfiguratorLayer label="Absolute" :default-open="true"><MixedBody /></ConfiguratorLayer>
            </div>
        </section>
        <section class="c6-col" dir="rtl" data-testid="k-rtl">
            <ConfiguratorLayer label="Right to left" :default-open="true">
                <div style="inline-size: 300px; block-size: 36px; border: 1px solid currentColor">300 px</div>
                <SegmentedTabs v-model="rtlTab" :options="TABS8" aria-label="Family, right to left" />
                <ConfiguratorRow label="Specular intensity" sub="the catch-light" name="--glass-specular-intensity-hover">
                    <div style="block-size: 8px" />
                </ConfiguratorRow>
            </ConfiguratorLayer>
        </section>
        <section class="c6-box" style="touch-action: pan-y" data-testid="k-pany">
            <ConfiguratorLayer label="Pan-y box" :default-open="true">
                <div data-probe="row" style="block-size: 64px; border: 1px dashed currentColor">A row</div>
            </ConfiguratorLayer>
        </section>
        <section class="c6-box" style="touch-action: none" data-testid="k-none">
            <ConfiguratorLayer label="None box" :default-open="true">
                <div data-probe="row" style="block-size: 64px; border: 1px dashed currentColor">A row</div>
            </ConfiguratorLayer>
        </section>
        <section class="c6-port" data-testid="k-shake">
            <section>
                <ConfiguratorLayer label="Spring Keyframes" :default-open="true" body-class="flex grow flex-col space-y-0 p-0">
                    <div data-probe="well" class="relative" style="block-size: 120px; background: color-mix(in oklab, currentColor 10%, transparent)">well</div>
                </ConfiguratorLayer>
            </section>
        </section>
        <div class="c6-tail" aria-hidden="true" />
    </main>
</template>

<style>
.c6-page {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 32px;
    padding: 16px;
    overflow-x: clip;
}
.c6-col {
    inline-size: 200px;
    max-block-size: 360px;
    overflow-y: auto;
}
.c6-tall {
    max-block-size: none;
    block-size: 200px;
}
.c6-mincontent {
    inline-size: min-content;
}
.c6-tablebox,
.c6-floatbox {
    inline-size: 200px;
    overflow-y: auto;
    max-block-size: 360px;
}
.c6-floatbox::after {
    content: "";
    display: block;
    clear: both;
}
.c6-absbox {
    position: relative;
    inline-size: 200px;
    block-size: 280px;
    overflow-y: auto;
}
.c6-box {
    inline-size: 300px;
}
.c6-port {
    inline-size: 300px;
    max-block-size: 360px;
    overflow-y: auto;
}
.c6-tail {
    block-size: 120vh;
}
</style>
