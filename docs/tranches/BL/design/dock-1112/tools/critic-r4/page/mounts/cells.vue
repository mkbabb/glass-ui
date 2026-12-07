<script setup lang="ts">
// The round-4 critic's cells (the lane's round-4 page, with drag4), one per load (`cell=`):
// cap-<shape>-<h|v>-<999|none>  a capsule dock (pill, rounded, card), three seats that fit,
//               with or without a host's unlayered `border-radius: 999px`
// ovf-<shape>-<h|v>-<999|none>  the same with twelve seats in a 300 px box: the run
//               overflows, so the cut cap runs on the dock's own plate
// plain-<shape>-<h|v>-none  the overflowing dock with no capsule
// cedit4        an open dock whose run holds every editing-host form, a `False` island
//               and an `inherit` span inside a host, a `False` span alone, an `inherit`
//               span alone, a span whose value is no keyword, a text field and a details
//               summary
// nest          a pill capsule dock inside a card capsule dock's run
// drag4         an open dock whose run holds a draggable span, an image and a readout
//               a site lets the reader select, between two seats
import { computed } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const props = defineProps<{ cell: string }>();
const cap = computed(() => {
    const [kind, shape, axis, corner] = props.cell.split("-");
    return {
        ovf: kind === "ovf" || kind === "plain",
        plain: kind === "plain",
        shape: shape as "pill" | "rounded" | "card",
        vertical: axis === "v",
        host: corner === "999",
    };
});
</script>

<template>
    <main class="c-page">
        <section
            v-if="cell.startsWith('cap-') || cell.startsWith('ovf-') || cell.startsWith('plain-')"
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

        <section v-else-if="cell === 'cedit4'">
            <button type="button" data-testid="before">Before</button>
            <GlassDock collapse="open" collapsed-label="Edit" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold" data-testid="s1">B</DockControl>
                <span contenteditable="plaintext-only" class="c-edit" data-testid="pto">plain</span>
                <span contenteditable="" class="c-edit" data-testid="empty"><b data-testid="inner">in</b>empty</span>
                <span contenteditable="TRUE" class="c-edit" data-testid="upper">UP</span>
                <span contenteditable="true" class="c-edit" data-testid="host"
                    >h<span contenteditable="False" class="c-edit" data-testid="island">isl</span
                    ><span contenteditable="inherit" class="c-edit" data-testid="within">in</span>t</span
                >
                <span contenteditable="False" class="c-edit" data-testid="falsy">no</span>
                <span contenteditable="inherit" class="c-edit" data-testid="inh">inh</span>
                <span contenteditable="yes" class="c-edit" data-testid="nokey">yes</span>
                <input type="text" class="c-field" value="field" data-testid="field" />
                <details class="c-det"><summary data-testid="sum">More</summary>x</details>
                <DockControl type="button" aria-label="Italic" data-testid="s2">I</DockControl>
            </GlassDock>
        </section>

        <section v-else-if="cell === 'drag4'">
            <button type="button" data-testid="before">Before</button>
            <GlassDock collapse="open" collapsed-label="Drag" data-testid="dock">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="Bold" data-testid="s1">B</DockControl>
                <span draggable="true" class="c-drag" data-testid="dragme">drag me</span>
                <img class="c-img" data-testid="img" alt="" width="28" height="28"
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Crect width='28' height='28' rx='6' fill='%23c84'/%3E%3C/svg%3E" />
                <span class="c-sel" data-testid="sel">value 0.4271 copy</span>
                <DockControl type="button" aria-label="Italic" data-testid="s2">I</DockControl>
            </GlassDock>
            <div class="c-drop" data-testid="drop">drop</div>
        </section>

        <section v-else-if="cell === 'nest'" class="cap-wrap">
            <GlassDock collapse="open" shape="card" collapsed-label="Outer" data-testid="outer">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="A">A</DockControl>
                <GlassDock collapse="open" shape="pill" collapsed-label="Inner" data-testid="inner">
                    <template #collapsed><span aria-hidden="true">≡</span></template>
                    <DockControl type="button" aria-label="B">B</DockControl>
                    <template #capsule>
                        <DockControl type="button" aria-label="IC">◑</DockControl>
                    </template>
                </GlassDock>
                <template #capsule>
                    <DockControl type="button" aria-label="OC">◐</DockControl>
                </template>
            </GlassDock>
            <GlassDock collapse="open" shape="pill" collapsed-label="Alone" data-testid="alone">
                <template #collapsed><span aria-hidden="true">≡</span></template>
                <DockControl type="button" aria-label="B">B</DockControl>
                <template #capsule>
                    <DockControl type="button" aria-label="AC">◑</DockControl>
                </template>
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
.cap-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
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
    padding: 0 6px;
    min-width: 3ch;
}
.c-field {
    width: 5rem;
}
.c-drag {
    padding: 0 6px;
    cursor: grab;
}
.c-sel {
    padding: 0 6px;
    user-select: text;
    white-space: nowrap;
}
.c-drop {
    margin-top: 80px;
    width: 200px;
    height: 60px;
    border: 1px dashed gray;
}
</style>
