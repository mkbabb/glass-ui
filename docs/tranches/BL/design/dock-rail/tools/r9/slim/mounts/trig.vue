<script setup lang="ts">
// A static dock holding a Select and a DropdownMenu on the dock's own trigger, as the
// demo's chrome dock does.
import { ref } from "vue";
import { GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { Select, SelectContent, SelectItem, SelectValue } from "@glass/components/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";

const view = ref("canvas");
const VIEWS = [
    { value: "canvas", label: "Canvas" },
    { value: "outline", label: "Outline" },
    { value: "split", label: "Split" },
];
</script>

<template>
    <div class="trig-page" data-ready>
        <GlassDock :collapse="false" aria-label="Chrome" data-testid="trig-dock">
            <Select v-model="view">
                <DockTrigger for="select" aria-label="View" data-testid="trig-select">
                    <SelectValue class="text-small" />
                </DockTrigger>
                <SelectContent>
                    <SelectItem v-for="v in VIEWS" :key="v.value" :value="v.value">{{ v.label }}</SelectItem>
                </SelectContent>
            </Select>
            <DropdownMenu>
                <DockTrigger for="dropdown" data-testid="trig-dropdown">File</DockTrigger>
                <DropdownMenuContent align="start" class="w-40">
                    <DropdownMenuItem v-for="item in ['New', 'Open', 'Export']" :key="item">{{ item }}</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </GlassDock>
    </div>
</template>

<style scoped>
.trig-page {
    display: flex;
    justify-content: center;
    padding: 96px 48px;
}
</style>
