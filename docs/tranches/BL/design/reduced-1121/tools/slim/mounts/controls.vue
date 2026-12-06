<script setup lang="ts">
// Gregg's two picks and the toggle group: a chart/table pair in a dock (the active fill moves), a toggle
// group (fill, rim and label move), and a menu whose highlighted row moves (the probe presses ArrowDown).
// The third toggle item's own layered rule sets `transition: none` (.tg-still), which must stay none.
import { ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { BarChart3, Table2 } from "@lucide/vue";
const face = ref<"chart" | "table">("chart");
const pick = ref<string>("a");
const menu = ref(false);
window.__m = {
    table: () => (face.value = "table"),
    chart: () => (face.value = "chart"),
    pickB: () => (pick.value = "b"),
    pickA: () => (pick.value = "a"),
    pickC: () => (pick.value = "c"),
    menu: () => (menu.value = true),
};
</script>

<template>
    <div class="m-page m-col" data-ready>
        <GlassDock :collapse="false">
            <DockControl type="button" aria-label="Show chart" data-pair="chart" :active="face === 'chart'" @click="face = 'chart'"><BarChart3 class="h-4 w-4" aria-hidden="true" /></DockControl>
            <DockControl type="button" aria-label="Show table" data-pair="table" :active="face === 'table'" @click="face = 'table'"><Table2 class="h-4 w-4" aria-hidden="true" /></DockControl>
        </GlassDock>
        <ToggleGroup v-model="pick" type="single" aria-label="Arrangement">
            <ToggleGroupItem value="a" data-tg="a">By date</ToggleGroupItem>
            <ToggleGroupItem value="b" data-tg="b">By source</ToggleGroupItem>
            <ToggleGroupItem value="c" data-tg="c" class="tg-still">By place</ToggleGroupItem>
        </ToggleGroup>
        <DropdownMenu v-model:open="menu">
            <DropdownMenuTrigger as-child><button type="button" class="m-btn" data-menu-trigger>Arrange</button></DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem data-row="1">By date</DropdownMenuItem>
                <DropdownMenuItem data-row="2">By source</DropdownMenuItem>
                <DropdownMenuItem data-row="3">By place</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    </div>
</template>

<style>
@layer utilities {
    .tg-still {
        transition: none;
    }
}
</style>
