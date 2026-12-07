<script setup lang="ts">
// The critic's round-1 cells, one per load (`cell=`):
// layers3   a layer switcher with three tabs (the lane's cell, as built)
// facering  a layer dock: a press on the active face between two seats, then a key
// fallback  a press dock whose open face holds no focusable seat: Tab, Enter
// font      two docks whose seats are set in a web font served late; one open, one folded
// shadow    an iframe inside a shadow root, and one outside
// frametap  an open dock and an iframe: a finger's tap on a seat, then a press into the frame
// caprnd    a capsule dock, shape rounded, with a host's border-radius: 999px
// cappill   the same dock, shape pill (the invitation's case)
import { onMounted, ref } from "vue";
import { DockControl, DockLayer, DockLayerGroup, GlassDock } from "@glass/components/dock";

const props = defineProps<{ cell: string }>();
const layer = ref("a");
const host = ref<HTMLElement | null>(null);
onMounted(() => {
    if (props.cell !== "shadow" || !host.value) return;
    const root = host.value.attachShadow({ mode: "open" });
    root.innerHTML = "<iframe title='inner' style='width:300px;height:160px;border:0' srcdoc=\"<body style='margin:0;height:100vh;background:#dec'>inner</body>\"></iframe>";
});
const frameDoc = "<!doctype html><body style='margin:0;height:100vh;background:#cde'>outer</body>";
</script>

<template>
    <main class="c-page">
        <section v-if="cell === 'layers3'">
            <GlassDock collapse="open" collapsed-label="Layers" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockLayerGroup v-model:active="layer">
                    <DockLayer id="a" label="Draw" icon="✎">
                        <DockControl type="button" aria-label="Pen">P</DockControl>
                    </DockLayer>
                    <DockLayer id="b" label="Shape" icon="◇">
                        <DockControl type="button" aria-label="Box">X</DockControl>
                    </DockLayer>
                    <DockLayer id="c" label="Text" icon="T">
                        <DockControl type="button" aria-label="Type">Y</DockControl>
                    </DockLayer>
                </DockLayerGroup>
            </GlassDock>
            <output data-testid="active">{{ layer }}</output>
        </section>

        <section v-else-if="cell === 'facering'">
            <GlassDock collapse="open" collapsed-label="Layers" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockLayerGroup v-model:active="layer">
                    <DockLayer id="a" label="Draw" icon="✎">
                        <DockControl type="button" aria-label="Pen" data-testid="s1">P</DockControl>
                        <DockControl type="button" aria-label="Brush" data-testid="s2">B</DockControl>
                        <DockControl type="button" aria-label="Fill" data-testid="s3">F</DockControl>
                    </DockLayer>
                    <DockLayer id="b" label="Shape" icon="◇">
                        <DockControl type="button" aria-label="Box">X</DockControl>
                    </DockLayer>
                </DockLayerGroup>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'fallback'">
            <button type="button" data-testid="before">Before</button>
            <GlassDock expand-on="press" collapsed-label="Status" data-testid="dock">
                <template #collapsed><span>Status</span></template>
                <span class="c-note">Saved two minutes ago</span>
                <span class="c-note">Three readers</span>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'font'" class="c-font">
            <GlassDock collapse="open" collapsed-label="Open" data-testid="open">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl shape="tab" type="button" data-testid="o1">Settings and library</DockControl>
                <DockControl shape="tab" type="button">Downloads queue</DockControl>
            </GlassDock>
            <GlassDock expand-on="press" collapsed-label="Folded" data-testid="folded">
                <template #collapsed><span>Folded dock</span></template>
                <DockControl shape="tab" type="button">Settings and library</DockControl>
                <DockControl shape="tab" type="button">Downloads queue</DockControl>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'frametap'">
            <iframe data-testid="outer" title="outer" class="c-frame" :srcdoc="frameDoc"></iframe>
            <GlassDock collapse="open" collapsed-label="Tools" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold" data-testid="seat">B</DockControl>
                <DockControl type="button" aria-label="Italic">I</DockControl>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'shadow'">
            <div ref="host" data-testid="host"></div>
            <iframe data-testid="outer" title="outer" class="c-frame" :srcdoc="frameDoc"></iframe>
        </section>

        <section v-else-if="cell === 'caprnd' || cell === 'cappill'" class="cap-host">
            <GlassDock collapse="open" :shape="cell === 'caprnd' ? 'rounded' : 'pill'" collapsed-label="Tools" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold">B</DockControl>
                <DockControl type="button" aria-label="Italic">I</DockControl>
                <DockControl type="button" aria-label="Underline">U</DockControl>
                <template #capsule>
                    <DockControl type="button" aria-label="Theme">◐</DockControl>
                </template>
            </GlassDock>
            <button type="button" data-testid="away" class="c-away">away</button>
        </section>
    </main>
</template>

<style>
@font-face {
    font-family: "LateFont";
    src: url("/late.ttf") format("truetype");
    font-display: swap;
}
.c-page {
    min-height: 100vh;
    padding: 40px 24px 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
}
.c-font .glass-dock,
.c-font .glass-dock * {
    font-family: "LateFont", sans-serif;
}
.c-note {
    padding: 0 12px;
}
.c-frame {
    width: 300px;
    height: 160px;
    border: 0;
}
.c-away {
    margin-top: 120px;
}
.cap-host .glass-dock {
    border-radius: 999px;
}
</style>
