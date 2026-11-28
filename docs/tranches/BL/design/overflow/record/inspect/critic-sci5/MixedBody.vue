<script setup lang="ts">
// The rows that shrink to a layer at 11.1.1: a ConfiguratorRow, a truncated label beside a
// button, a dt and a break-word dd, and (with `strip`) the eight-tab SegmentedTabs strip.
import { ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";
import { ConfiguratorRow } from "@glass/components/configurator";

defineProps<{ strip?: boolean }>();
const LABELS = ["Enrollment", "Expenditure", "Attendance", "Graduation", "Teachers", "Transportation", "Nutrition", "Facilities"];
const TABS8 = LABELS.map((l) => ({ value: l.toLowerCase(), label: l }));
const tab = ref("enrollment");
</script>

<template>
    <ConfiguratorRow label="Specular intensity" sub="the catch-light" name="--glass-specular-intensity-hover">
        <div style="block-size: 8px" />
    </ConfiguratorRow>
    <div style="display: flex; gap: 8px; align-items: center">
        <span data-probe="trunc" style="min-inline-size: 0; flex: 1 1 0%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis">Students with disabilities, by district and school year</span>
        <button type="button">Edit</button>
    </div>
    <dl style="margin: 0">
        <div style="display: flex; gap: 8px; overflow-wrap: break-word">
            <dt style="flex-shrink: 0">background</dt>
            <dd data-probe="dd" style="min-inline-size: 0; margin: 0">linear-gradient(90deg,#ffffff,#000000,#ff0000)</dd>
        </div>
    </dl>
    <SegmentedTabs v-if="strip" v-model="tab" :options="TABS8" aria-label="Family, in a layer" />
</template>
