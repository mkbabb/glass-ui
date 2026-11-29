<script setup lang="ts">
// The ports page: one scenario per load, ?s=<scenario>, with
//   range         three Sliders: a range named by aria-labelledby, a range named by
//                 aria-label, and a single thumb
//   sheet-slider  a range Slider inside a bottom Sheet with detents [0.5, 1]
//   sheet-option  a Command inside a bottom Sheet with detents [0.5, 1]
//   sheet-close   a Sheet with no detents whose header is position: relative
//                 (side=right|bottom)
//   command-term  an inline Command whose host clears its own term on a pick
//   chevron       a Select's chevron, host=popover|sheet (a closed Select inside an open
//                 Popover or Sheet) or host=none (a Select on the page, to open)
//   floors        a compact SelectTrigger (h-8) and a dense command field (2rem)
//   chip          a ToggleGroup with its second chip selected
// Critic round 1 adds:
//   sheet-label   a detented bottom Sheet (&det=0: no detents, the control) holding a Checkbox named by a <Label for>, and a
//                 div role="button" row with a click handler (the shape of a calendar cell)
//   sheet-close-z the sheet-close Sheet with a sticky header at z-index 10
//   cmd-seed      an inline Command bound to a value, with the host's term empty
// Copied into <tree>/demo/__pt/ by build-tree.sh; ?pt=1 boots it.
import { ref, watch } from "vue";
import { Slider } from "@glass/components/slider";
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { Checkbox } from "@glass/components/checkbox";
import { Label } from "@glass/components/label";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "range";
const side = (params.get("side") ?? "bottom") as "bottom" | "right";
const host = params.get("host") ?? "none";
const year = ref<string | undefined>(undefined);
const YEARS = ["2022", "2023", "2024", "2025"];
const chip = ref("durham");

declare global {
    interface Window {
        __pt: {
            picks: string[];
            frames: { t: number; top: number; left: number; dragging: boolean; value: number[] }[];
            sampling: boolean;
            open: boolean;
            values: Record<string, number[]>;
            term: string;
        };
    }
}
window.__pt = { picks: [], frames: [], sampling: false, open: true, values: {}, term: "", checked: false, rowClicks: 0 } as never;
const checked = ref(false);
watch(checked, (v) => ((window.__pt as never as { checked: boolean }).checked = v === true));
function rowClick() {
    (window.__pt as never as { rowClicks: number }).rowClicks += 1;
}
const seedTerm = ref("");

const open = ref(true);
watch(open, (v) => (window.__pt.open = v));

const byRef = ref([20, 80]);
const byStr = ref([2010, 2025]);
const single = ref([40]);
const inSheet = ref([20, 80]);
watch(
    [byRef, byStr, single, inSheet],
    () => {
        window.__pt.values = {
            byRef: [...byRef.value],
            byStr: [...byStr.value],
            single: [...single.value],
            inSheet: [...inSheet.value],
        };
    },
    { immediate: true, deep: true },
);

const DISTRICTS = ["Wake", "Durham", "Orange", "Chatham", "Johnston", "Harnett"];
const q = ref("");
watch(q, (v) => (window.__pt.term = v));
function pick(v: string) {
    window.__pt.picks.push(v);
}
function choose(v: string) {
    window.__pt.picks.push(v);
    q.value = "";
}

// The per-frame sampler: the sheet's box and drag state, and the in-sheet slider's value.
function sample() {
    if (window.__pt.sampling) {
        const sheet = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
        const r = sheet?.getBoundingClientRect();
        window.__pt.frames.push({
            t: performance.now(),
            top: r ? r.top : NaN,
            left: r ? r.left : NaN,
            dragging: !!sheet?.hasAttribute("data-dragging"),
            value: [...inSheet.value],
        });
    }
    requestAnimationFrame(sample);
}
requestAnimationFrame(sample);
</script>

<template>
    <main class="p-8 min-h-screen" data-testid="stage">
        <section v-if="s === 'range'" class="flex flex-col gap-8 max-w-md">
            <div data-k="byRef">
                <p id="enr-label">Enrollment</p>
                <Slider v-model="byRef" :min="0" :max="100" aria-labelledby="enr-label" />
            </div>
            <div data-k="byStr">
                <Slider v-model="byStr" :min="2000" :max="2030" aria-label="Funding years" />
            </div>
            <div data-k="single">
                <Slider v-model="single" :min="0" :max="100" aria-label="Opacity" />
            </div>
        </section>

        <Dialog v-else-if="s === 'sheet-slider'" v-model:open="open">
            <SheetContent side="bottom" :detents="[0.5, 1]">
                <DialogHeader>
                    <DialogTitle>Filters</DialogTitle>
                    <DialogDescription>Enrollment range.</DialogDescription>
                </DialogHeader>
                <div class="px-6 py-8" data-k="inSheet">
                    <Slider v-model="inSheet" :min="0" :max="100" aria-label="Enrollment" />
                </div>
            </SheetContent>
        </Dialog>

        <Dialog v-else-if="s === 'sheet-option'" v-model:open="open">
            <SheetContent side="bottom" :detents="[0.5, 1]">
                <DialogHeader>
                    <DialogTitle>Find a district</DialogTitle>
                </DialogHeader>
                <Command class="px-4">
                    <CommandInput v-model="q" placeholder="District" />
                    <CommandList>
                        <CommandItem
                            v-for="d in DISTRICTS"
                            :key="d"
                            :value="d"
                            :text-value="d"
                            @select="pick(d)"
                            >{{ d }}</CommandItem
                        >
                    </CommandList>
                </Command>
            </SheetContent>
        </Dialog>

        <Dialog v-else-if="s === 'sheet-close'" v-model:open="open">
            <SheetContent :side="side">
                <DialogHeader style="position: relative">
                    <DialogTitle>Settings</DialogTitle>
                    <DialogDescription>Three groups.</DialogDescription>
                </DialogHeader>
                <p class="px-6">Body text.</p>
            </SheetContent>
        </Dialog>

        <template v-else-if="s === 'chevron'">
            <Popover v-if="host === 'popover'" :open="true">
                <PopoverTrigger>Filters</PopoverTrigger>
                <PopoverContent>
                    <Select v-model="year">
                        <SelectTrigger data-k="sel"><SelectValue placeholder="Year" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem v-for="y in YEARS" :key="y" :value="y">{{ y }}</SelectItem>
                        </SelectContent>
                    </Select>
                </PopoverContent>
            </Popover>
            <Dialog v-else-if="host === 'sheet'" v-model:open="open">
                <SheetContent side="bottom">
                    <DialogHeader>
                        <DialogTitle>Filters</DialogTitle>
                    </DialogHeader>
                    <div class="px-6 pb-8">
                        <Select v-model="year">
                            <SelectTrigger data-k="sel"><SelectValue placeholder="Year" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem v-for="y in YEARS" :key="y" :value="y">{{ y }}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </SheetContent>
            </Dialog>
            <section v-else class="max-w-xs">
                <Select v-model="year">
                    <SelectTrigger data-k="sel"><SelectValue placeholder="Year" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem v-for="y in YEARS" :key="y" :value="y">{{ y }}</SelectItem>
                    </SelectContent>
                </Select>
            </section>
        </template>

        <section v-else-if="s === 'floors'" class="flex flex-col gap-8 max-w-xs">
            <Select v-model="year">
                <SelectTrigger class="h-8" data-k="trig"><SelectValue placeholder="Year" /></SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="y in YEARS" :key="y" :value="y">{{ y }}</SelectItem>
                </SelectContent>
            </Select>
            <Command class="glass-floating" style="--dropdown-input-height: 2rem">
                <CommandInput v-model="q" placeholder="District" data-k="cmd" />
                <CommandList>
                    <CommandItem v-for="d in DISTRICTS" :key="d" :value="d" :text-value="d">{{ d }}</CommandItem>
                </CommandList>
            </Command>
        </section>

        <section v-else-if="s === 'chip'" class="max-w-md">
            <ToggleGroup v-model="chip" type="single" aria-label="District">
                <ToggleGroupItem value="wake" data-k="off">Wake</ToggleGroupItem>
                <ToggleGroupItem value="durham" data-k="on">Durham</ToggleGroupItem>
                <ToggleGroupItem value="orange">Orange</ToggleGroupItem>
            </ToggleGroup>
        </section>


        <Dialog v-else-if="s === 'sheet-label'" v-model:open="open">
            <SheetContent side="bottom" :detents="params.get('det') === '0' ? undefined : [0.5, 1]">
                <DialogHeader>
                    <DialogTitle>Filters</DialogTitle>
                </DialogHeader>
                <div class="px-6 py-6 flex flex-col gap-6">
                    <div class="flex items-center gap-3">
                        <Checkbox id="c1-cb" v-model="checked" />
                        <Label for="c1-cb" data-k="label">Include charter schools</Label>
                    </div>
                    <div role="button" tabindex="0" data-k="rowbtn" class="p-3 rounded-lg" @click="rowClick">Pick 12 March</div>
                </div>
            </SheetContent>
        </Dialog>

        <Dialog v-else-if="s === 'sheet-close-z'" v-model:open="open">
            <SheetContent :side="side">
                <DialogHeader style="position: sticky; top: 0; z-index: 10">
                    <DialogTitle>Settings</DialogTitle>
                    <DialogDescription>Three groups.</DialogDescription>
                </DialogHeader>
                <p class="px-6">Body text.</p>
            </SheetContent>
        </Dialog>

        <section v-else-if="s === 'cmd-seed'" class="max-w-md">
            <Command class="glass-floating" model-value="Wake">
                <CommandInput v-model="seedTerm" placeholder="District" data-k="seed" />
                <CommandList>
                    <CommandItem v-for="d in DISTRICTS" :key="d" :value="d" :text-value="d">{{ d }}</CommandItem>
                </CommandList>
            </Command>
        </section>

        <section v-else-if="s === 'command-term'" class="max-w-md">
            <Command class="glass-floating">
                <CommandInput v-model="q" placeholder="District" />
                <CommandList>
                    <CommandItem
                        v-for="d in ['2ndgear', 'other']"
                        :key="d"
                        :value="d"
                        :text-value="d"
                        @select="choose(d)"
                        >{{ d }}</CommandItem
                    >
                </CommandList>
            </Command>
        </section>
    </main>
</template>
