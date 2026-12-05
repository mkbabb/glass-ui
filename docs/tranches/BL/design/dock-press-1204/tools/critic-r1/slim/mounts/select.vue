<script setup lang="ts">
// A dock with a Select seat (as a figure's dials dock seats one at phone width), resting at
// its seal; a pick folds the dock on a coarse pointer, or on every pick with `?fold`.
import { nextTick, onMounted, ref, useTemplateRef } from "vue";
import { House, Moon } from "@lucide/vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import DockTrigger from "@glass/components/dock/DockTrigger.vue";
import { Select, SelectContent, SelectItem, SelectValue } from "@glass/components/select";

const RANGES = ["day", "week", "month", "year"];
const range = ref("week");
const dockRef = useTemplateRef<InstanceType<typeof GlassDock>>("dock");
const foldAlways = new URLSearchParams(window.location.search).has("fold");

async function onPick(value: unknown) {
    window.__mark(`select:${String(value)}`);
    await new Promise((r) => setTimeout(r, 0));
    await nextTick();
    const dock = dockRef.value;
    if ((window.__log.coarse || foldAlways) && dock?.expanded && !dock.isHeld) {
        dock.collapse();
        window.__mark("collapse");
    }
}
onMounted(() => {
    window.__dock = {
        collapse: () => dockRef.value?.collapse(),
        expand: () => dockRef.value?.expand(),
    };
});
</script>

<template>
    <div class="select-page">
        <GlassDock ref="dock" data-testid="dock" shape="pill" collapse="closed" fit-content>
            <DockControl data-testid="home" aria-label="Home"><House aria-hidden="true" /></DockControl>
            <Select v-model="range" @update:model-value="onPick">
                <DockTrigger for="select" data-testid="sections" aria-label="Range">
                    <SelectValue class="text-small" />
                </DockTrigger>
                <SelectContent>
                    <SelectItem v-for="r in RANGES" :key="r" :value="r" :data-section="r">{{ r }}</SelectItem>
                </SelectContent>
            </Select>
            <DockControl data-testid="theme" aria-label="Dark mode"><Moon aria-hidden="true" /></DockControl>
            <template #collapsed>
                <span class="seal" aria-hidden="true">R</span>
            </template>
        </GlassDock>
    </div>
</template>

<style scoped>
.select-page {
    display: flex;
    justify-content: center;
    padding: 0.5rem 0.625rem;
}
.seal {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
}
</style>
