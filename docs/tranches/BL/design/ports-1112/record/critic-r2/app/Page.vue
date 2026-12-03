<script setup lang="ts">
// The round-2 critic's page: one scenario per load, ?s=<scenario>.
//   chev        a Select (host=none|popover|sheet) and an Accordion caret      rows 44, 52a
//   floors      a compact SelectTrigger (h-8) and a dense command field        row 45
//   ind-pop     SegmentedTabs on the page, under a half-scale ancestor, and
//               inside a Popover opened on a button press (its entrance scale)  row 47
//   disc        a force-mounted closed Collapsible, mounted on a press, then
//               opened                                                         row 48
//   dock-cap    a dock whose run overflows                                     row 51
//   capsule     a dock seating a ToggleGroup, a glass Button, SegmentedTabs, an
//               active icon DockControl and a tab DockControl                  row 54
//   pager-long  a 12-dot pager in a flex row of w px and in a dock seat         row 54
//   compact     a fitting dock of 4 compact doors, and 12 compact doors in a
//               300 px seat                                                    row 60
//   paper-anc   a ruled surface under an ancestor that sets the grid's line     row 62
//   dock-hover  a hover dock (the default collapse) with three controls        row 64a
//   range       a two-value range and a single thumb, after a button            row 146
//   carousel    a Carousel with its dots                                       row 176
//   punch       a selectable Chip, toggled                                     row 52a
//   chip-pick   a ToggleGroup whose first chip is picked by a press             row 52b
//   dock-rest   a dock with a popover, closed with the pointer at rest          row 64a
import { ref } from "vue";
import { Filter, Search, Settings, Star, Bell, ChevronLeft, ChevronRight } from "@lucide/vue";
import { Dialog, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { SegmentedTabs } from "@glass/components/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { DockControl, GlassDock } from "@glass/components/dock";
import { PagerDots } from "@glass/components/pager-dots";
import { Slider } from "@glass/components/slider";
import { Button } from "@glass/components/button";
import { Chip } from "@glass/components/chip";
import { Carousel, CarouselContent, CarouselItem } from "@glass/components/carousel";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "chev";
const host = params.get("host") ?? "none";
const w = Number(params.get("w") ?? "300");
const year = ref<string | undefined>(undefined);
const YEARS = ["2022", "2023", "2024", "2025"];
const chip = ref("durham");
const tab = ref("week");
const TABS = [
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
];
const DISTRICTS = ["Wake", "Durham", "Orange", "Chatham"];
const q = ref("");
const page = ref(0);
const range = ref([20, 80]);
const single = ref([40]);
const open = ref(true);
const popOpen = ref(false);
const mountDisclosure = ref(false);
const discOpen = ref(false);
const picked = ref(false);
const SLIDES = ["Cream", "Carmine", "Kelp", "Slate", "Saffron", "Fog", "Moss"];

declare global {
    interface Window {
        __cr: Record<string, unknown>;
    }
}
window.__cr = {
    mount: () => (mountDisclosure.value = true),
    openDisc: () => (discOpen.value = true),
    openPop: () => (popOpen.value = true),
    pick: () => (picked.value = !picked.value),
    closePop: () => (popOpen.value = false),
};
</script>

<template>
    <main class="p-8 min-h-screen" data-testid="stage">
        <template v-if="s === 'chev'">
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
                    <DialogHeader><DialogTitle>Filters</DialogTitle></DialogHeader>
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
            <section v-else class="max-w-xs flex flex-col gap-8">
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
        </template>

        <section v-else-if="s === 'floors'" class="flex flex-col gap-8 max-w-xs">
            <Select v-model="year">
                <SelectTrigger class="h-8" data-k="trig"><SelectValue placeholder="Year" /></SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="y in YEARS" :key="y" :value="y">{{ y }}</SelectItem>
                </SelectContent>
            </Select>
            <Command class="glass-floating" style="--dropdown-input-height: 2rem" data-k="cmd-root">
                <CommandInput v-model="q" placeholder="District" data-k="cmd" />
                <CommandList>
                    <CommandItem v-for="d in DISTRICTS" :key="d" :value="d" :text-value="d">{{ d }}</CommandItem>
                </CommandList>
            </Command>
        </section>

        <section v-else-if="s === 'ind-pop'" class="flex flex-col gap-10">
            <div data-k="plain" class="max-w-md">
                <SegmentedTabs v-model="tab" :options="TABS" aria-label="Range" />
            </div>
            <div data-k="half" class="max-w-md" style="scale: 0.5; transform-origin: 0 0">
                <SegmentedTabs v-model="tab" :options="TABS" aria-label="Range, small" />
            </div>
            <Popover v-model:open="popOpen">
                <PopoverTrigger data-k="pop-trig">Range</PopoverTrigger>
                <PopoverContent>
                    <div class="p-3" data-k="pop">
                        <SegmentedTabs v-model="tab" :options="TABS" aria-label="Range, in a popover" />
                    </div>
                </PopoverContent>
            </Popover>
        </section>

        <section v-else-if="s === 'disc'" class="max-w-md flex flex-col gap-4">
            <button type="button" data-k="mount" @click="mountDisclosure = true">Mount</button>
            <Collapsible v-if="mountDisclosure" v-model:open="discOpen">
                <CollapsibleTrigger data-k="disc-trig">Details</CollapsibleTrigger>
                <CollapsibleContent force-mount data-k="region">
                    <p class="py-4">Three lines of detail that stay mounted while closed.</p>
                    <p class="py-4">A second line.</p>
                </CollapsibleContent>
            </Collapsible>
        </section>

        <section v-else-if="s === 'dock-cap'" style="max-width: 320px">
            <GlassDock :collapse="false" aria-label="Tools" data-k="dock">
                <DockControl v-for="i in 14" :key="i" :aria-label="`Tool ${i}`"><Star aria-hidden="true" /></DockControl>
            </GlassDock>
        </section>

        <section v-else-if="s === 'capsule'" class="flex flex-col gap-8 items-start">
            <GlassDock :collapse="false" fit-content aria-label="View" data-k="dock">
                <ToggleGroup v-model="chip" type="single" aria-label="District">
                    <ToggleGroupItem value="wake">Wake</ToggleGroupItem>
                    <ToggleGroupItem value="durham" data-k="c-toggle">Durham</ToggleGroupItem>
                </ToggleGroup>
                <Button data-k="c-button">Save</Button>
                <DockControl :active="true" aria-label="Star" data-k="c-icon"><Star aria-hidden="true" /></DockControl>
                <DockControl shape="tab" :active="true" data-k="c-tab">Week</DockControl>
            </GlassDock>
            <GlassDock :collapse="false" fit-content aria-label="Tabs" data-k="dock2">
                <SegmentedTabs v-model="tab" :options="TABS" aria-label="Range" data-k="c-seg" />
            </GlassDock>
        </section>

        <section v-else-if="s === 'pager-long'" class="flex flex-col gap-10">
            <div data-k="row" :style="{ display: 'flex', alignItems: 'center', gap: '8px', width: `${w}px` }">
                <button type="button">Back</button>
                <PagerDots v-model:active="page" :count="12" :ring="false" aria-label="Pages" data-k="pager" />
                <button type="button">Next</button>
            </div>
            <GlassDock :collapse="false" aria-label="Pages" data-k="dock">
                <DockControl aria-label="Previous page"><ChevronLeft aria-hidden="true" /></DockControl>
                <PagerDots v-model:active="page" :count="12" :ring="false" aria-label="Pages" data-k="pager2" />
                <DockControl aria-label="Next page"><ChevronRight aria-hidden="true" /></DockControl>
            </GlassDock>
        </section>

        <section v-else-if="s === 'compact'" class="flex flex-col gap-10">
            <GlassDock :collapse="false" aria-label="Doors" data-k="fit">
                <DockControl compact aria-label="Filters" data-k="f0"><Filter aria-hidden="true" /></DockControl>
                <DockControl compact aria-label="Search" data-k="f1"><Search aria-hidden="true" /></DockControl>
                <DockControl compact aria-label="Alerts" data-k="f2"><Bell aria-hidden="true" /></DockControl>
                <DockControl compact aria-label="Settings" data-k="f3"><Settings aria-hidden="true" /></DockControl>
            </GlassDock>
            <div style="max-width: 300px">
                <GlassDock :collapse="false" aria-label="More doors" data-k="cap">
                    <DockControl v-for="i in 12" :key="i" compact :aria-label="`Door ${i}`" :data-k="`d${i - 1}`"><Filter aria-hidden="true" /></DockControl>
                </GlassDock>
            </div>
        </section>

        <section v-else-if="s === 'paper-anc'" class="flex gap-6">
            <div style="--paper-grid-line: rgb(255 0 0 / 0.5); --paper-grid-line-major: rgb(255 0 0 / 0.8)">
                <div class="paper-grid" data-k="grid-anc" style="width: 160px; height: 120px"></div>
            </div>
            <div class="paper-grid" data-k="grid-root" style="width: 160px; height: 120px"></div>
        </section>

        <section v-else-if="s === 'dock-hover'" class="pt-40">
            <GlassDock aria-label="Tools" data-k="dock">
                <DockControl aria-label="Search" data-k="h0"><Search aria-hidden="true" /></DockControl>
                <DockControl aria-label="Filter"><Filter aria-hidden="true" /></DockControl>
                <DockControl aria-label="Settings"><Settings aria-hidden="true" /></DockControl>
            </GlassDock>
        </section>

        <section v-else-if="s === 'range'" class="flex flex-col gap-10 max-w-md">
            <button type="button" data-k="before">Before</button>
            <Slider v-model="range" :min="0" :max="100" aria-label="Enrollment" data-k="range" />
            <Slider v-model="single" :min="0" :max="100" aria-label="Opacity" data-k="single" />
        </section>

        <section v-else-if="s === 'carousel'">
            <Carousel v-slot="{ deck, index }" aria-label="Colours" data-k="carousel">
                <CarouselContent>
                    <CarouselItem v-for="(name, i) in SLIDES" :key="name" :index="i" :label="name" style="flex: 0 0 80%">
                        <div style="height: 160px; border-radius: 16px; background: hsl(200 40% 70%)" />
                    </CarouselItem>
                </CarouselContent>
                <div class="flex justify-center py-4">
                    <PagerDots :active="index" :count="SLIDES.length" aria-label="Slides" data-k="pager" @update:active="deck.go" />
                </div>
            </Carousel>
        </section>

        <section v-else-if="s === 'chip-pick'" class="max-w-md p-6">
            <ToggleGroup v-model="chip" type="single" aria-label="District">
                <ToggleGroupItem value="wake" data-k="wake">Wake</ToggleGroupItem>
                <ToggleGroupItem value="durham">Durham</ToggleGroupItem>
                <ToggleGroupItem value="orange">Orange</ToggleGroupItem>
            </ToggleGroup>
        </section>

        <section v-else-if="s === 'dock-rest'" class="pt-40">
            <GlassDock aria-label="Tools" data-k="dock">
                <DockControl aria-label="Search"><Search aria-hidden="true" /></DockControl>
                <Popover v-model:open="popOpen" keep-dock-open>
                    <PopoverTrigger as-child>
                        <DockControl aria-label="Filter" data-k="pop-trigger"><Filter aria-hidden="true" /></DockControl>
                    </PopoverTrigger>
                    <PopoverContent><p class="p-4" data-k="pop-body">Filters</p></PopoverContent>
                </Popover>
                <DockControl aria-label="Settings"><Settings aria-hidden="true" /></DockControl>
            </GlassDock>
        </section>

        <section v-else-if="s === 'punch'" class="p-6">
            <Chip mode="selectable" v-model="picked" data-k="chip">Durham</Chip>
        </section>
    </main>
</template>
