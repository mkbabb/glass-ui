<script setup lang="ts">
// The ask-2 harness page: the two-row dock with atlas's seats, a page under it, a drawer
// at the end of the body (where glass mounts SheetContent), and a folded dock.
import { ref } from "vue";
import { DockControl, DockSeparator, GlassDock } from "@mkbabb/glass-ui/dock";
import { DockTrigger } from "@mkbabb/glass-ui/dock-trigger";
import { Select, SelectContent, SelectItem } from "@mkbabb/glass-ui/select";
import TwoRowDock from "./TwoRowDock.vue";

// `?v=plain`: one plain dock alone; `?v=nested`: the two-row dock alone; `?v=folded`: the
// folded dock alone. Unset: the whole page.
const variant = new URLSearchParams(location.search).get("v") ?? "all";
const second = ref(false);
const count = ref(2);
const show = ref("Districts");
const views = ["Statewide", "Schools and districts"];
const active = ref("Schools and districts");

declare global {
    interface Window {
        __ask2: { setSecond(on: boolean): void; setCount(n: number): void };
    }
}
window.__ask2 = {
    setSecond: (on) => (second.value = on),
    setCount: (n) => (count.value = n),
};
</script>

<template>
    <button type="button" tabindex="0" data-seat="before">Before</button>
    <div v-if="variant === 'plain'" class="dock-anchor">
        <GlassDock class="two-row-dock" shape="rounded" :collapse="false" run="plain">
            <DockControl v-for="view in views" :key="view" shape="tab" :data-seat="view">{{ view }}</DockControl>
            <DockControl shape="tab" data-seat="Menu">Menu</DockControl>
        </GlassDock>
    </div>
    <div v-if="variant === 'all' || variant === 'nested'" class="dock-anchor">
        <TwoRowDock :second="second" first-label="Page" second-label="Figure">
            <template #first>
                <DockControl
                    v-for="view in views"
                    :key="view"
                    shape="tab"
                    :data-seat="view"
                    :aria-current="view === active ? 'page' : undefined"
                    @click="active = view"
                >
                    {{ view }}
                </DockControl>
                <DockSeparator />
                <DockControl shape="tab" data-seat="Find">Find</DockControl>
                <DockControl shape="tab" data-seat="Filters">
                    Filters<span v-if="count > 0" class="count">&nbsp;{{ count }}</span>
                </DockControl>
                <DockControl shape="tab" data-seat="Menu">Menu</DockControl>
            </template>
            <template #second>
                <DockControl shape="tab" data-seat="Map">Map</DockControl>
                <DockControl shape="tab" data-seat="Year">Year 2025-26</DockControl>
                <Select v-model="show">
                    <DockTrigger for="select" data-seat="Show">Show {{ show }}</DockTrigger>
                    <SelectContent>
                        <SelectItem value="Districts">Districts</SelectItem>
                        <SelectItem value="Schools">Schools</SelectItem>
                    </SelectContent>
                </Select>
                <DockControl shape="tab" data-seat="More">More controls</DockControl>
            </template>
        </TwoRowDock>
    </div>
    <main class="page">
        <button type="button" tabindex="0" data-seat="toggle" @click="second = !second">Figure line</button>
        <button type="button" tabindex="0" data-seat="after">After</button>
        <GlassDock v-if="variant === 'all' || variant === 'folded'" class="folded-dock" collapse="closed" expand-on="press" aria-label="Folded">
            <template #collapsed><span>Tools</span></template>
            <DockControl aria-label="F1" data-seat="F1">1</DockControl>
            <DockControl aria-label="F2" data-seat="F2">2</DockControl>
            <DockControl aria-label="F3" data-seat="F3">3</DockControl>
        </GlassDock>
    </main>
    <div class="drawer" role="dialog" aria-label="Filters">
        <button type="button" tabindex="0" data-seat="drawer-first">Drawer first</button>
        <button type="button" tabindex="0" data-seat="drawer-last">Drawer last</button>
    </div>
</template>

<style>
.dock-anchor {
    position: fixed;
    inset-block-start: 8px;
    inset-inline: 24px;
    z-index: 10;
}

.two-row-dock {
    inline-size: 900px;
}
</style>
