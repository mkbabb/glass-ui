<script setup lang="ts">
import { Card } from "@glass/components/card";
import { Metric } from "@glass/components/metric";
import { MetricRow, MetricStack } from "../side/metric";
const split = [["Tier 1", "1,204 of 1,310"], ["Tier 2", "86 of 90"], ["Everything else in the day", "3 of 41"]];
</script>
<template>
    <div style="display: grid; gap: 24px; padding: 24px; max-inline-size: 640px">
        <Card data-m="gaggle" tier="resting" style="padding: 20px; inline-size: 280px"><MetricStack><MetricRow v-for="r in split" :key="r[0]"><Metric posture="row" size="sm" :label="r[0]" :value="r[1]" /></MetricRow></MetricStack></Card>
        <Card data-m="gaggle-wide" tier="resting" style="padding: 20px"><MetricStack><MetricRow v-for="r in split" :key="r[0]"><Metric posture="row" size="sm" :label="r[0]" :value="r[1]" /></MetricRow></MetricStack></Card>
        <Card data-m="invitation" style="padding: 20px"><MetricStack class="ledger"><MetricRow><Metric label="Sent" :value="41" size="lg" posture="row" /></MetricRow><MetricRow><Metric label="Replied" :value="17" size="lg" posture="row" /></MetricRow></MetricStack></Card>
        <div data-m="gregg"><MetricStack role="list"><MetricRow v-for="r in [['Wake County', '955'], ['Rest of North Carolina', '212'], ['Another state', '52']]" :key="r[0]" role="listitem"><Metric :value="r[1]" :label="r[0]" posture="row" size="lg" /></MetricRow></MetricStack></div>
        <div data-m="compact"><MetricStack density="compact"><MetricRow><Metric label="Sent" :value="41" posture="row" /></MetricRow><MetricRow><Metric label="Replied" :value="17" posture="row" /></MetricRow></MetricStack></div>
    </div>
</template>
