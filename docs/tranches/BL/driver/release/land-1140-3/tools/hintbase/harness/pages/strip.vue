<script setup lang="ts">
// The strip cells' page, one section per `which`, each strip in a box the witness sizes
// (`[data-testid=box]`):
//   flip       eight labelled tabs with a site's class, for the offsets and the site's
//              scrollWidth across the overflow flip
//   paint      ten solid tabs with no padding, so the port's content runs edge to edge
//              and the feather and the track's end paint read by pixels
//   underline  eight labelled tabs on the paper material
//   drag       five tabs that drag (full motion)
//   vertical   a vertical strip
import { ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";

defineProps<{ which: string }>();

const labels = ["Overview", "Figures", "Methods", "Results", "Discussion", "Sources", "Appendix", "Errata", "Notes", "Index"];
const opts = (n: number) => labels.slice(0, n).map((label, i) => ({ value: `t${i}`, label }));
const flip = ref("t2");
const paint = ref("t4");
const under = ref("t2");
const drag = ref("t1");
const vert = ref("t1");
</script>

<template>
    <section class="s-section">
        <div v-if="which === 'flip'" data-testid="box" class="s-box">
            <SegmentedTabs v-model="flip" :options="opts(8)" semantics="tabs" class="site-strip" aria-label="Sections" />
        </div>
        <div v-else-if="which === 'paint'" data-testid="box" class="s-box">
            <SegmentedTabs v-model="paint" :options="opts(10)" class="paint-strip" aria-label="Solid">
                <template #option="{ option }">
                    <span class="s-solid">{{ option.label }}</span>
                </template>
            </SegmentedTabs>
        </div>
        <div v-else-if="which === 'underline'" data-testid="box" class="s-box">
            <SegmentedTabs v-model="under" :options="opts(8)" variant="underline" aria-label="Paper" />
        </div>
        <div v-else-if="which === 'drag'" data-testid="box" class="s-box">
            <SegmentedTabs v-model="drag" :options="opts(5)" motion="full" aria-label="Drag" />
        </div>
        <div v-else-if="which === 'vertical'" data-testid="box" class="s-box">
            <SegmentedTabs v-model="vert" :options="opts(5)" orientation="vertical" aria-label="Column" />
        </div>
        <output data-testid="model">{{ { flip, paint, under, drag, vert } }}</output>
    </section>
</template>

<style>
.s-section {
    margin: 120px auto 0;
    width: fit-content;
    display: grid;
    gap: 24px;
}
.s-box {
    width: 320px;
    display: flex;
}
.paint-strip .segmented-tab {
    padding: 0;
}
.s-solid {
    display: block;
    padding: 0.25rem 1rem;
    background: rgb(200 30 30);
    color: white;
}
</style>
