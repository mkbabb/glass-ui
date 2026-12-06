<script setup lang="ts">
// Critic, rows 153 and 174 on useDragMorph's second consumer: GlassDock's layer
// switcher, motion full, three layers.
import { onMounted, ref } from "vue";
import { DockControl, DockLayer, DockLayerGroup, GlassDock } from "@glass/components/dock";
const layer = ref("one");
const commits: string[] = [];
onMounted(() => {
    window.__m = { layer: () => layer.value, commits: () => commits.slice(), set: (v: unknown) => (layer.value = String(v)) };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div style="position: relative; block-size: 200px; inline-size: 40rem">
            <GlassDock :collapse="false" fit-content aria-label="Site" style="position: absolute; inset-inline-start: 0; inset-block-start: 0">
                <DockLayerGroup v-model:active="layer" motion="full" @update:active="commits.push($event)">
                    <DockLayer id="one" label="One" icon="1"><DockControl aria-label="Alpha"><span>Alpha</span></DockControl></DockLayer>
                    <DockLayer id="two" label="Two" icon="2"><DockControl aria-label="Beta"><span>Beta</span></DockControl></DockLayer>
                    <DockLayer id="three" label="Three" icon="3"><DockControl aria-label="Gamma"><span>Gamma</span></DockControl></DockLayer>
                </DockLayerGroup>
            </GlassDock>
        </div>
    </div>
</template>
