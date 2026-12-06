<script setup lang="ts">
// A dock control held on (its state light lit), disabled and enabled again by the probe.
import { ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { Layers, Palette } from "@lucide/vue";
const disabled = ref(false);
window.__m = { disable: () => (disabled.value = true), enable: () => (disabled.value = false) };
</script>

<template>
    <div class="m-page m-center" data-ready>
        <GlassDock :collapse="false">
            <DockControl type="button" aria-label="Held" data-held :active="true" :disabled="disabled"><Layers class="h-4 w-4" aria-hidden="true" /></DockControl>
            <DockControl type="button" aria-label="Other" :active="false"><Palette class="h-4 w-4" aria-hidden="true" /></DockControl>
        </GlassDock>
    </div>
</template>
