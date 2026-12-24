<script setup lang="ts">
// SegmentedTabs in a box the witness sizes.
//   flip       eight labelled tabs, for the offsets, the keys and a site's measure
//   underline  eight labelled tabs on the paper material
//   paint      ten solid tabs, for the end paint by pixels
//   vertical   five in a column
import { ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";
defineProps<{ which: string }>();
const labels = ["Overview", "Figures", "Methods", "Results", "Discussion", "Sources", "Appendix", "Errata", "Notes", "Index"];
const opts = (n: number) => labels.slice(0, n).map((label, i) => ({ value: `t${i}`, label }));
const model = ref("t2");
</script>
<template>
    <section class="s-section">
        <div data-testid="box" class="s-box">
            <SegmentedTabs v-if="which === 'flip'" v-model="model" :options="opts(8)" semantics="tabs" aria-label="Sections" />
            <SegmentedTabs v-else-if="which === 'underline'" v-model="model" :options="opts(8)" variant="underline" aria-label="Paper" />
            <SegmentedTabs v-else-if="which === 'vertical'" v-model="model" :options="opts(5)" orientation="vertical" aria-label="Column" />
            <SegmentedTabs v-else v-model="model" :options="opts(10)" class="paint-strip" aria-label="Solid">
                <template #option="{ option }"><span class="s-solid">{{ option.label }}</span></template>
            </SegmentedTabs>
        </div>
        <output data-testid="model">{{ model }}</output>
    </section>
</template>
<style>
.s-section { margin: 60px 24px 0; width: fit-content; display: grid; gap: 24px; }
.s-box { width: 320px; display: flex; }
.paint-strip .segmented-tab { padding: 0; }
.s-solid { display: block; padding: 0.25rem 1rem; background: rgb(200 30 30); color: white; }
</style>
