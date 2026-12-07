<script setup lang="ts">
// The lane's round-3 cells (the round-2 critic's, extended), one per load (`cell=`):
// cap-<shape>-<h|v>-<999|none>  a capsule dock (pill, rounded, card), three seats that fit,
//               with or without a host's unlayered `border-radius: 999px`
// ovf-<shape>-<h|v>-<999|none>  the same with twelve seats in a 300 px box: the run
//               overflows, so the cut cap runs on the dock's own plate
// plain-<shape>-<h|v>-none  the overflowing dock with no capsule: the base's cut cap
// fit-<shape>-<h|v>-none    a dock with no capsule whose three seats fit
// cedit         an open dock whose run holds a plaintext-only editable, an editable with
//               an empty value (a bold run inside it), an upper-case TRUE, a False island
//               inside a true host, a False span alone, a text field and two seats
// frametap, presstap, shadow  round 1's frame cells, for a re-read
import { computed, onMounted, ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const props = defineProps<{ cell: string }>();
const host = ref<HTMLElement | null>(null);
const cap = computed(() => {
    const [kind, shape, axis, corner] = props.cell.split("-");
    return {
        ovf: kind === "ovf" || kind === "plain",
        plain: kind === "plain" || kind === "fit",
        shape: shape as "pill" | "rounded" | "card",
        vertical: axis === "v",
        host: corner === "999",
    };
});
onMounted(() => {
    if (props.cell !== "shadow" || !host.value) return;
    const root = host.value.attachShadow({ mode: "open" });
    root.innerHTML =
        "<iframe title='inner' style='width:300px;height:160px;border:0' srcdoc=\"<body style='margin:0;height:100vh;background:#dec'>inner</body>\"></iframe>";
});
const frameDoc = "<!doctype html><body style='margin:0;height:100vh;background:#cde'>outer</body>";
</script>

<template>
    <main class="c-page">
        <section
            v-if="cell.startsWith('cap-') || cell.startsWith('ovf-') || cell.startsWith('plain-') || cell.startsWith('fit-')"
            :class="['cap-wrap', { 'cap-host': cap.host, 'c-ovf': cap.ovf, 'c-ovf-v': cap.ovf && cap.vertical }]"
        >
            <GlassDock
                collapse="open"
                :shape="cap.shape"
                :orientation="cap.vertical ? 'vertical' : 'horizontal'"
                collapsed-label="Tools"
                data-testid="dock"
            >
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl
                    v-for="n in cap.ovf ? 12 : 3"
                    :key="n"
                    type="button"
                    :aria-label="`Seat ${n}`"
                    >{{ n }}</DockControl
                >
                <template v-if="!cap.plain" #capsule>
                    <DockControl type="button" aria-label="Theme">◐</DockControl>
                </template>
            </GlassDock>
            <button type="button" data-testid="away" class="c-away">away</button>
        </section>

        <section v-else-if="cell === 'cedit'">
            <button type="button" data-testid="before">Before</button>
            <GlassDock collapse="open" collapsed-label="Edit" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold" data-testid="s1">B</DockControl>
                <span contenteditable="plaintext-only" class="c-edit" data-testid="pto">plain</span>
                <span contenteditable="" class="c-edit" data-testid="empty"><b data-testid="inner">empty</b></span>
                <span contenteditable="true" class="c-edit" data-testid="truthy">true</span>
                <span contenteditable="TRUE" class="c-edit" data-testid="upper">upper</span>
                <span contenteditable="true" class="c-edit" data-testid="host"
                    >host <b contenteditable="False" data-testid="island">island</b></span
                >
                <span contenteditable="False" class="c-edit" data-testid="off">off</span>
                <input type="text" class="c-field" value="field" data-testid="field" />
                <DockControl type="button" aria-label="Italic" data-testid="s2">I</DockControl>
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
            <GlassDock collapse="open" collapsed-label="Tools" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold" data-testid="seat">B</DockControl>
                <DockControl type="button" aria-label="Italic">I</DockControl>
            </GlassDock>
            <div ref="host" data-testid="host"></div>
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
.cap-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.c-away {
    margin-top: 120px;
}
.c-ovf .glass-dock {
    max-inline-size: 300px;
}
.c-ovf-v .glass-dock {
    max-inline-size: none;
    max-block-size: 300px;
}
.cap-host .glass-dock {
    border-radius: 999px;
}
.c-edit {
    padding: 0 8px;
    min-width: 3ch;
}
.c-field {
    width: 6rem;
}
.c-frame {
    width: 300px;
    height: 160px;
    border: 0;
}
</style>
