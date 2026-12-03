<script setup lang="ts">
// The round-3 critic's page: one scenario per load, ?s=<scenario>.
//   chev     a Select's caret                                   row 52a
//   pop      a selectable Chip                                  row 52a
//   rel      a single Slider, for the fill's release            row 52a
//   chip     a ToggleGroup, Durham picked, a button before it   row 52b
//   rest     a Select trigger beside the group                  row 52b
//   ring     a two-value range and a single thumb               row 146
//   dlg      a two-value range inside an open Dialog            row 146
import { ref } from "vue";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { Slider } from "@glass/components/slider";
import { Chip } from "@glass/components/chip";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@glass/components/dialog";

const s = new URLSearchParams(window.location.search).get("s") ?? "chev";
const year = ref<string | undefined>(undefined);
const chip = ref("durham");
const picked = ref(false);
const range = ref([20, 80]);
const single = ref([40]);
const open = ref(true);
declare global {
    interface Window {
        __cr: Record<string, unknown>;
    }
}
window.__cr = { range, single, open, chip };
</script>

<template>
    <main class="p-8 min-h-screen">
        <section v-if="s === 'chev'" class="max-w-xs">
            <Select v-model="year">
                <SelectTrigger data-k="sel"><SelectValue placeholder="Year" /></SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="y in ['2023', '2024', '2025']" :key="y" :value="y">{{ y }}</SelectItem>
                </SelectContent>
            </Select>
        </section>
        <section v-else-if="s === 'pop'" class="p-6">
            <Chip mode="selectable" v-model="picked" data-k="chip">Durham</Chip>
        </section>
        <section v-else-if="s === 'rel'" class="max-w-md p-6">
            <Slider v-model="single" :min="0" :max="100" aria-label="Opacity" data-k="single" />
        </section>
        <section v-else-if="s === 'chip' || s === 'rest'" class="max-w-md p-6 flex flex-col gap-6">
            <button type="button" data-k="before">Before</button>
            <ToggleGroup v-model="chip" type="single" aria-label="District">
                <ToggleGroupItem value="wake" data-k="wake">Wake</ToggleGroupItem>
                <ToggleGroupItem value="durham" data-k="durham">Durham</ToggleGroupItem>
                <ToggleGroupItem value="orange" data-k="orange">Orange</ToggleGroupItem>
            </ToggleGroup>
            <Select v-if="s === 'rest'" v-model="year">
                <SelectTrigger data-k="sel"><SelectValue placeholder="Year" /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="2024">2024</SelectItem>
                </SelectContent>
            </Select>
        </section>
        <section v-else-if="s === 'ring'" class="flex flex-col gap-10 max-w-md">
            <button type="button" data-k="before">Before</button>
            <Slider v-model="range" :min="0" :max="100" aria-label="Enrollment" data-k="range" />
            <Slider v-model="single" :min="0" :max="100" aria-label="Opacity" data-k="single" />
        </section>
        <section v-else-if="s === 'dlg'">
            <Dialog v-model:open="open">
                <DialogContent data-k="dlg">
                    <DialogTitle>Filters</DialogTitle>
                    <DialogDescription>Enrollment range</DialogDescription>
                    <div class="p-4"><Slider v-model="range" :min="0" :max="100" aria-label="Enrollment" data-k="range" /></div>
                </DialogContent>
            </Dialog>
        </section>
    </main>
</template>
