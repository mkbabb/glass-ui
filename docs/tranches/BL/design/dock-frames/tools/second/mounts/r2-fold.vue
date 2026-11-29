<script setup lang="ts">
// A dock that folds, with a face swap inside it (DockCrossfade, as the demo's chrome
// story authors it), word seats, glass's DarkModeToggle, and a folded summary whose
// content the probe changes (window.__r2.setSummary).
import { ref } from "vue";
import { GlassDock, DockControl, DockCrossfade, DockLayer } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { Redo2, Undo2 } from "@lucide/vue";

const summary = ref("Page one");
const face = ref("app");
(window as unknown as { __r2: unknown }).__r2 = {
    setSummary: (s: string) => (summary.value = s),
    setFace: (f: string) => (face.value = f),
};
</script>

<template>
    <div class="r2-page">
        <GlassDock data-testid="r2-fold" aria-label="fold" collapse="closed" collapsed-label="Open the bar">
            <template #collapsed>
                <span v-if="summary" class="r2-sum text-small" data-testid="r2-sum">{{ summary }}</span>
            </template>
            <DockCrossfade :active="face" reserve="inline">
                <DockLayer id="app" label="App">
                    <div class="flex items-center">
                        <DockControl aria-label="File" data-testid="r2-word"><span class="text-small">File</span></DockControl>
                        <DockControl aria-label="Edit"><span class="text-small">Edit</span></DockControl>
                        <DockControl aria-label="View"><span class="text-small">View</span></DockControl>
                        <DarkModeToggle size="dock" data-testid="r2-theme" />
                    </div>
                </DockLayer>
                <DockLayer id="page" label="Page">
                    <div class="flex items-center">
                        <DockControl aria-label="Undo"><Undo2 aria-hidden="true" /></DockControl>
                        <DockControl aria-label="Redo"><Redo2 aria-hidden="true" /></DockControl>
                    </div>
                </DockLayer>
            </DockCrossfade>
        </GlassDock>
    </div>
</template>

<style scoped>
.r2-page {
    display: flex;
    justify-content: center;
    padding-top: 96px;
}
.r2-sum {
    padding-inline: 0.5rem;
}
</style>
