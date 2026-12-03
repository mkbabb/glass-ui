<script setup lang="ts">
// The round-3 build seat's page: one scenario per load, ?s=<scenario>.
//   chev        a Select and an Accordion caret                                  row 52a
//   punch       a selectable Chip, toggled                                       row 52a
//   cast        a cartoon cast whose press ramp a button sets                    row 52a
//   cel         a cel entrance with its cast, mounted on a press                 row 52a
//   range       a two-value range and a single thumb, after a button             rows 146, 52a
//   chip-pick   a ToggleGroup whose first chip is picked by a press              row 52b
import { ref } from "vue";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Slider } from "@glass/components/slider";
import { Chip } from "@glass/components/chip";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "chev";
const year = ref<string | undefined>(undefined);
const YEARS = ["2022", "2023", "2024", "2025"];
const chip = ref("durham");
const range = ref([20, 80]);
const single = ref([40]);
const picked = ref(false);
const pressT = ref(0);
const celShown = ref(false);

declare global {
    interface Window {
        __cr: Record<string, unknown>;
    }
}
window.__cr = {
    press: () => (pressT.value = pressT.value ? 0 : 1),
    cel: () => (celShown.value = true),
};
</script>

<template>
    <main class="p-8 min-h-screen" data-testid="stage">
        <section v-if="s === 'chev'" class="max-w-xs flex flex-col gap-8">
            <Select v-model="year">
                <SelectTrigger data-k="sel"><SelectValue placeholder="Year" /></SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="y in YEARS" :key="y" :value="y">{{ y }}</SelectItem>
                </SelectContent>
            </Select>
            <Accordion type="single" collapsible data-k="acc">
                <AccordionItem value="a">
                    <AccordionTrigger data-k="acc-trig">Details</AccordionTrigger>
                    <AccordionContent><p class="py-2">Body</p></AccordionContent>
                </AccordionItem>
            </Accordion>
        </section>

        <section v-else-if="s === 'punch'" class="p-6">
            <Chip mode="selectable" v-model="picked" data-k="chip">Durham</Chip>
        </section>

        <section v-else-if="s === 'cast'" class="p-10">
            <div
                class="glass-capsule"
                data-k="cast-host"
                :style="{ position: 'relative', width: '180px', height: '64px', '--cartoon-press-t': pressT }"
            >
                <span class="cartoon-cast" data-k="cast"></span>
            </div>
        </section>

        <section v-else-if="s === 'cel'" class="p-10">
            <div
                v-if="celShown"
                class="liquid-enter is-cel glass-capsule"
                data-k="cel"
                style="position: relative; width: 200px; height: 80px"
            >
                <span class="cartoon-cast" data-k="cel-cast"></span>
            </div>
        </section>

        <section v-else-if="s === 'range'" class="flex flex-col gap-10 max-w-md">
            <button type="button" data-k="before">Before</button>
            <Slider v-model="range" :min="0" :max="100" aria-label="Enrollment" data-k="range" />
            <Slider v-model="single" :min="0" :max="100" aria-label="Opacity" data-k="single" />
        </section>

        <section v-else-if="s === 'chip-pick'" class="max-w-md p-6">
            <ToggleGroup v-model="chip" type="single" aria-label="District">
                <ToggleGroupItem value="wake" data-k="wake">Wake</ToggleGroupItem>
                <ToggleGroupItem value="durham">Durham</ToggleGroupItem>
                <ToggleGroupItem value="orange">Orange</ToggleGroupItem>
            </ToggleGroup>
        </section>
    </main>
</template>
