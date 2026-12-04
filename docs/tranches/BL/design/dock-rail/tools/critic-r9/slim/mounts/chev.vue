<script setup lang="ts">
// The round-4 critic's chevron page: two static docks, each holding a Select on the dock's own
// trigger with its built-in DisclosureChevron. The first dock's run is unmarked (no seat claims
// `aria-current`), as a toolbar dock's is; the second's run is marked (its first seat is the
// current page). Under reduced motion the chevron is meant to hold still and cross-fade its two
// faces on the control clock (utilities/a11y-overrides.css).
import { ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { Select, SelectContent, SelectItem, SelectValue } from "@glass/components/select";
import { Home } from "@lucide/vue";

const a = ref("canvas");
const b = ref("canvas");
const VIEWS = [
    { value: "canvas", label: "Canvas" },
    { value: "outline", label: "Outline" },
    { value: "split", label: "Split" },
];
</script>

<template>
    <div class="chev-page" data-ready>
        <GlassDock :collapse="false" aria-label="Unmarked" data-testid="chev-unmarked">
            <DockControl type="button" aria-label="Home"><Home class="h-4 w-4" aria-hidden="true" /></DockControl>
            <Select v-model="a">
                <DockTrigger for="select" aria-label="View" data-testid="chev-u">
                    <SelectValue class="text-small" />
                </DockTrigger>
                <SelectContent>
                    <SelectItem v-for="v in VIEWS" :key="v.value" :value="v.value">{{ v.label }}</SelectItem>
                </SelectContent>
            </Select>
        </GlassDock>
        <GlassDock :collapse="false" aria-label="Marked" data-testid="chev-marked">
            <DockControl type="button" aria-label="Home" aria-current="page"><Home class="h-4 w-4" aria-hidden="true" /></DockControl>
            <Select v-model="b">
                <DockTrigger for="select" aria-label="View" data-testid="chev-m">
                    <SelectValue class="text-small" />
                </DockTrigger>
                <SelectContent>
                    <SelectItem v-for="v in VIEWS" :key="v.value" :value="v.value">{{ v.label }}</SelectItem>
                </SelectContent>
            </Select>
        </GlassDock>
    </div>
</template>

<style scoped>
.chev-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 240px;
    padding: 96px 48px;
}
</style>
