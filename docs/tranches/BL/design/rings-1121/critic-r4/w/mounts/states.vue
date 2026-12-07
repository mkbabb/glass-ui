<script setup lang="ts">
// Row 142 (LF-25): a disabled Switch and Checkbox beside enabled ones, off and on, on a ground
// (?g=page|card). The cell reads each disabled control against its enabled neighbour.
import { onMounted } from "vue";
import { Switch } from "@glass/components/switch";
import { Checkbox } from "@glass/components/checkbox";
const g = new URLSearchParams(location.search).get("g") ?? "page";
onMounted(() => {
    window.__m = { g: () => g };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div :class="['s-ground', g === 'card' && 'glass-resting']">
            <div class="s-row">
                <Switch id="s-off" :model-value="false" aria-label="Off" />
                <Switch id="s-off-d" :model-value="false" disabled aria-label="Off, disabled" />
                <Switch id="s-on" :model-value="true" aria-label="On" />
                <Switch id="s-on-d" :model-value="true" disabled aria-label="On, disabled" />
            </div>
            <div class="s-row">
                <Checkbox id="c-off" :model-value="false" aria-label="Off" />
                <Checkbox id="c-off-d" :model-value="false" disabled aria-label="Off, disabled" />
                <Checkbox id="c-on" :model-value="true" aria-label="On" />
                <Checkbox id="c-on-d" :model-value="true" disabled aria-label="On, disabled" />
            </div>
        </div>
    </div>
</template>
<style>
.s-ground { padding: 28px; border-radius: 24px; display: grid; gap: 24px; inline-size: max-content; }
.s-row { display: flex; gap: 32px; align-items: center; }
</style>
