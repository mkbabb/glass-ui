<script setup lang="ts">
// The guard's own test dock (GlassDock.press-keepalive.test.ts): mounted open, two buttons,
// and a press on Origin folds the dock in its own pointerdown. The page counts each button's
// activations. `?on=up` folds the dock in Origin's pointerup instead (a critic cell).
import { onMounted, useTemplateRef } from "vue";
import { GlassDock } from "@glass/components/dock";

const dockRef = useTemplateRef<InstanceType<typeof GlassDock>>("dock");
const mark = (kind: string) => window.__mark(kind);
const onUp = new URLSearchParams(window.location.search).get("on") === "up";
// The critic's switch: `?orient=vertical` stands the dock upright (its run pans on y).
const orientation = new URLSearchParams(window.location.search).get("orient") === "vertical" ? "vertical" : "horizontal";
const foldDown = () => { if (!onUp) dockRef.value?.collapse(); };
const foldUp = () => { if (onUp) dockRef.value?.collapse(); };
onMounted(() => {
    window.__dock = {
        collapse: () => dockRef.value?.collapse(),
        expand: () => dockRef.value?.expand(),
    };
});
</script>

<template>
    <div class="keep-page">
        <GlassDock ref="dock" data-testid="dock" collapse="open" :orientation="orientation">
            <button type="button" data-testid="other" class="keep-seat" @click="mark('activate:other')">Other</button>
            <button
                type="button"
                data-testid="origin"
                class="keep-seat"
                @pointerdown="foldDown"
                @pointerup="foldUp"
                @click="mark('activate:origin')"
            >
                Origin
            </button>
            <template #collapsed>
                <button type="button" data-testid="summary" class="keep-seat" @click="mark('activate:summary')">Summary</button>
            </template>
        </GlassDock>
    </div>
</template>

<style scoped>
.keep-page {
    display: flex;
    justify-content: center;
    padding: 0.5rem 0.625rem;
}
.keep-seat {
    min-inline-size: 64px;
    min-block-size: 44px;
    padding-inline: 0.75rem;
}
</style>
