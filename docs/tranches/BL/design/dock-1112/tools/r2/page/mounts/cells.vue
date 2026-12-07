<script setup lang="ts">
// Round 2's cells, one per load (`cell=`):
// cap-<shape>-<h|v>-<999|none>  a capsule dock, shape pill, rounded or card, horizontal or
//               vertical, with or without a host's unlayered `border-radius: 999px`
// ring          a dock with three seats: a press on the run between two seats, then a key
// facering      a layer dock: a press on the active face between two seats, then a key
// fallback      a press dock whose open face holds no focusable seat: Tab, Enter
// frametap      an open dock and an iframe: a finger's tap on a seat, then a press into the frame
// presstap      an open press dock and an iframe: a mouse click on a seat, then into the frame
// shadow        an open dock, and an iframe inside a shadow root
// phone         a dock of tab seats, icon seats and a capsule, and a layer dock, at a phone's width
// cut-<h|v>-<cap|plain>  a dock whose run overflows (twelve seats in a narrow box), with or
//               without a capsule: the cut cap on the plate, and the capsule's run clip
import { computed, onMounted, ref } from "vue";
import { DockControl, DockLayer, DockLayerGroup, GlassDock } from "@glass/components/dock";

const props = defineProps<{ cell: string }>();
const layer = ref("a");
const host = ref<HTMLElement | null>(null);
const cap = computed(() => {
    const [, shape, axis, corner] = props.cell.split("-");
    return { shape: shape as "pill" | "rounded" | "card", vertical: axis === "v", host: corner === "999" };
});
onMounted(() => {
    if (props.cell !== "shadow" || !host.value) return;
    const root = host.value.attachShadow({ mode: "open" });
    root.innerHTML = "<iframe title='inner' style='width:300px;height:160px;border:0' srcdoc=\"<body style='margin:0;height:100vh;background:#dec'>inner</body>\"></iframe>";
});
const frameDoc = "<!doctype html><body style='margin:0;height:100vh;background:#cde'>outer</body>";
</script>

<template>
    <main class="c-page">
        <section v-if="cell.startsWith('cap-')" :class="['cap-wrap', { 'cap-host': cap.host }]">
            <GlassDock
                collapse="open"
                :shape="cap.shape"
                :orientation="cap.vertical ? 'vertical' : 'horizontal'"
                collapsed-label="Tools"
                data-testid="dock"
            >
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

        <section v-else-if="cell === 'ring'">
            <GlassDock collapse="open" collapsed-label="Tools" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold" data-testid="s1">B</DockControl>
                <DockControl type="button" aria-label="Italic">I</DockControl>
                <DockControl type="button" aria-label="Underline">U</DockControl>
            </GlassDock>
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

        <section v-else-if="cell === 'frametap' || cell === 'presstap'">
            <iframe data-testid="outer" title="outer" class="c-frame" :srcdoc="frameDoc"></iframe>
            <GlassDock
                collapse="open"
                :expand-on="cell === 'presstap' ? 'press' : undefined"
                collapsed-label="Tools"
                data-testid="dock"
            >
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold" data-testid="seat">B</DockControl>
                <DockControl type="button" aria-label="Italic">I</DockControl>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'shadow'">
            <div ref="host" data-testid="host"></div>
            <GlassDock collapse="open" collapsed-label="Tools" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold" data-testid="seat">B</DockControl>
                <DockControl type="button" aria-label="Italic">I</DockControl>
            </GlassDock>
        </section>

        <section v-else-if="cell.startsWith('cut-')" :class="['c-cut', { 'c-cut-v': cell.includes('-v-') }]">
            <GlassDock
                collapse="open"
                :orientation="cell.includes('-v-') ? 'vertical' : 'horizontal'"
                collapsed-label="Tools"
                data-testid="dock"
            >
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl v-for="n in 12" :key="n" type="button" :aria-label="`Seat ${n}`">{{ n }}</DockControl>
                <template v-if="cell.endsWith('-cap')" #capsule>
                    <DockControl type="button" aria-label="Theme">◐</DockControl>
                </template>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'phone'" class="c-phone">
            <GlassDock collapse="open" collapsed-label="Sections" data-testid="tabs">
                <template #collapsed><span>Sections</span></template>
                <DockControl shape="tab" type="button">Home</DockControl>
                <DockControl shape="tab" type="button">Library</DockControl>
                <DockControl shape="tab" type="button">Settings</DockControl>
                <DockControl type="button" aria-label="Search">⌕</DockControl>
                <DockControl type="button" aria-label="Share">⇪</DockControl>
                <template #capsule>
                    <DockControl type="button" aria-label="Theme">◐</DockControl>
                </template>
            </GlassDock>
            <GlassDock collapse="open" collapsed-label="Layers" data-testid="layers">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockLayerGroup v-model:active="layer">
                    <DockLayer id="a" label="Draw" icon="✎">
                        <DockControl type="button" aria-label="Pen">P</DockControl>
                        <DockControl type="button" aria-label="Brush">B</DockControl>
                    </DockLayer>
                    <DockLayer id="b" label="Shape" icon="◇">
                        <DockControl type="button" aria-label="Box">X</DockControl>
                    </DockLayer>
                    <DockLayer id="c" label="Text" icon="T">
                        <DockControl type="button" aria-label="Type">Y</DockControl>
                    </DockLayer>
                </DockLayerGroup>
            </GlassDock>
        </section>
    </main>
</template>

<style>
.c-page {
    min-height: 100vh;
    padding: 40px 24px 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
}
.c-phone {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    width: 100%;
}
.c-note {
    padding: 0 12px;
}
.c-frame {
    width: 300px;
    height: 160px;
    border: 0;
}
.cap-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.c-away {
    margin-top: 120px;
}
.c-cut .glass-dock {
    max-inline-size: 300px;
}
.c-cut-v .glass-dock {
    max-inline-size: none;
    max-block-size: 300px;
}
.cap-host .glass-dock {
    border-radius: 999px;
}
</style>
