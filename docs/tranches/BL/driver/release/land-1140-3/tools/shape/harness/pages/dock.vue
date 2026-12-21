<script setup lang="ts">
// The published dock reach: a pill dock whose run overflows (its scrolled edge cuts at
// `--dock-cap-cut`) and a rounded dock at rest (`--dock-cap-rest`).
import { Plus } from "@lucide/vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const many = Array.from({ length: 14 }, (_, i) => `Tool ${i + 1}`);
</script>

<template>
    <div class="grid gap-8">
        <div data-dock="pill" style="inline-size: 260px">
            <GlassDock :collapse="false" aria-label="Pill dock">
                <DockControl v-for="t in many" :key="t" :aria-label="t"><Plus aria-hidden="true" /></DockControl>
            </GlassDock>
        </div>
        <div data-dock="rounded" style="display: flex">
            <GlassDock :collapse="false" fit-content shape="rounded" aria-label="Rounded dock">
                <DockControl aria-label="One"><Plus aria-hidden="true" /></DockControl>
                <DockControl aria-label="Two"><Plus aria-hidden="true" /></DockControl>
                <DockControl shape="tab">Tab</DockControl>
            </GlassDock>
        </div>
    </div>
</template>
