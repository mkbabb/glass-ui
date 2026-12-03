<script setup lang="ts">
// The ports page, round 2: one scenario per load, ?s=<scenario>.
//   chevron      a Select's chevron; host=popover|sheet (a closed Select inside an open
//                Popover or Sheet) or host=none (a Select on the page, to open)   rows 44, 52a
//   floors       a compact SelectTrigger (h-8) and a dense command field (2rem)    row 45
//   chip         a ToggleGroup with its second chip selected                       rows 52b, 59
//   indicator    SegmentedTabs at rest and under a half-scale ancestor             row 47
//   disclosure   a force-mounted closed Collapsible, mounted on a button press     row 48
//   dock-cap     a dock whose run overflows, scrolled to its start                 row 51
//   dock-static  a static dock and a live one, side by side                       row 53
//   dock-pager   a dock with a pager (and a toggle chip); n=<dots>                 rows 54, 57
//   pager-row    a pager in a flex row of width w=<px>; n=<dots>, ring=0|1         rows 54, 57, 176
//   pager-bare   a ring-off pager with its active dot at an end (end=0|1)          row 57
//   dock-compact a dock run of compact icon doors                                  row 60
//   dock-compact-run  a dock of 12 compact doors in a 300px seat, its run scrolling  row 60
//   pager-dock   a dock seat holding a 12-dot pager between two doors, at the page  row 54
//   aurora       the aurora's still ground with no 2D canvas to raster into        row 61
//   paper        two ruled surfaces, one setting its own grid knob                 row 62
//   range-ring   a two-value range and a single thumb                              row 146
//   command-ring an inline Command, focused from the keyboard                      row 146
//   palette-ring a CommandDialog opened from the keyboard, its field focused         row 146
//   carousel     a Carousel with its dots                                          row 176
//   dock-rest    a dock with a popover, closed with the pointer at rest            row 64
//   hover-note   a hover Popover with a link inside, then a button                 row 64
//   sheet-sample an open glass Sheet                                               row 64
//   tab-pill     SegmentedTabs on the page, for the selected pill against its track row 64
// Copied into <tree>/demo/__pt/ by build.sh; ?pt=1 boots it.
import { onMounted, ref } from "vue";
import { ChevronLeft, ChevronRight, Filter, Search, Settings, Star, Bell } from "@lucide/vue";
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Command, CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { SegmentedTabs } from "@glass/components/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { DockControl, GlassDock } from "@glass/components/dock";
import { PagerDots } from "@glass/components/pager-dots";
import { Aurora } from "@glass/components/aurora";
import { Slider } from "@glass/components/slider";
import { Carousel, CarouselContent, CarouselItem } from "@glass/components/carousel";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "chevron";
const host = params.get("host") ?? "none";
const n = Number(params.get("n") ?? "5");
const w = Number(params.get("w") ?? "300");
const ringOn = params.get("ring") !== "0";
const end = params.get("end") ?? "0";
const year = ref<string | undefined>(undefined);
const YEARS = ["2022", "2023", "2024", "2025"];
const chip = ref("durham");
const tab = ref("week");
const TABS = [
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
];
const DISTRICTS = ["Wake", "Durham", "Orange", "Chatham", "Johnston", "Harnett"];
const q = ref("");
const page = ref(end === "1" ? n - 1 : 0);
const range = ref([20, 80]);
const single = ref([40]);
const open = ref(true);
const noteOpen = ref(false);
const paletteOpen = ref(false);
const popOpen = ref(false);
const mountDisclosure = ref(false);
const SLIDES = ["Cream", "Carmine", "Kelp", "Slate", "Saffron", "Fog", "Moss"];

// The aurora's still ground takes its gradient stack when no 2D canvas can be made; the
// stub stands in for an engine (or a locked-down page) whose `getContext("2d")` is null.
if (s === "aurora") {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, kind: string, ...rest: unknown[]) {
        if (kind === "2d") return null;
        return (orig as (...a: unknown[]) => unknown).call(this, kind, ...rest);
    } as typeof orig;
}

declare global {
    interface Window {
        __pt: { marks: Record<string, unknown> };
        __ptMount?: () => void;
    }
}
window.__pt = { marks: {} };
window.__ptMount = () => (mountDisclosure.value = true);
(window as unknown as { __ptClose: () => void }).__ptClose = () => (popOpen.value = false);

onMounted(() => {
    if (s === "indicator") {
        // the indicator's inline box on every frame from mount, for the first placement
        const frames: { t: number; w: string; tr: string }[] = [];
        const t0 = performance.now();
        const tick = () => {
            const el = document.querySelector<HTMLElement>('[data-k="half"] .segmented-indicator');
            if (el) frames.push({ t: Math.round(performance.now() - t0), w: getComputedStyle(el).width, tr: getComputedStyle(el).translate });
            if (performance.now() - t0 < 900) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        window.__pt.marks.frames = frames;
    }
});
</script>

<template>
    <main class="p-8 min-h-screen" data-testid="stage">
        <template v-if="s === 'chevron'">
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

        <section v-else-if="s === 'indicator'" class="flex flex-col gap-10">
            <div data-k="plain" class="max-w-md">
                <SegmentedTabs v-model="tab" :options="TABS" aria-label="Range" />
            </div>
            <div data-k="half" class="max-w-md" style="scale: 0.5; transform-origin: 0 0">
                <SegmentedTabs v-model="tab" :options="TABS" aria-label="Range, small" />
            </div>
        </section>

        <section v-else-if="s === 'disclosure'" class="max-w-md flex flex-col gap-4">
            <button type="button" data-k="mount" @click="mountDisclosure = true">Mount</button>
            <Collapsible v-if="mountDisclosure" :default-open="false">
                <CollapsibleTrigger>Details</CollapsibleTrigger>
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

        <section v-else-if="s === 'dock-static'" class="flex flex-col gap-10 items-start">
            <GlassDock :collapse="false" backdrop-mode="static" aria-label="Static" data-k="static">
                <DockControl aria-label="Search"><Search aria-hidden="true" /></DockControl>
                <DockControl aria-label="Filter"><Filter aria-hidden="true" /></DockControl>
            </GlassDock>
            <GlassDock :collapse="false" aria-label="Live" data-k="live">
                <DockControl aria-label="Search"><Search aria-hidden="true" /></DockControl>
                <DockControl aria-label="Filter"><Filter aria-hidden="true" /></DockControl>
            </GlassDock>
            <span data-k="tok-dock" style="color: var(--glass-border-dock)">dock</span>
            <span data-k="tok-floating" style="color: var(--glass-border-floating)">floating</span>
        </section>

        <section v-else-if="s === 'dock-pager'" class="flex flex-col gap-10 items-start" data-k="seat">
            <GlassDock :collapse="false" fit-content aria-label="Pages" data-k="dock">
                <DockControl aria-label="Previous page" @click="page = Math.max(0, page - 1)"><ChevronLeft aria-hidden="true" /></DockControl>
                <PagerDots v-model:active="page" :count="n" :ring="false" aria-label="Pages" data-k="pager" />
                <DockControl aria-label="Next page" @click="page = Math.min(n - 1, page + 1)"><ChevronRight aria-hidden="true" /></DockControl>
            </GlassDock>
            <GlassDock :collapse="false" fit-content aria-label="View" data-k="dock2">
                <ToggleGroup v-model="chip" type="single" aria-label="District">
                    <ToggleGroupItem value="wake">Wake</ToggleGroupItem>
                    <ToggleGroupItem value="durham" data-k="dock-chip">Durham</ToggleGroupItem>
                </ToggleGroup>
            </GlassDock>
        </section>

        <section v-else-if="s === 'pager-row'">
            <div data-k="row" :style="{ display: 'flex', alignItems: 'center', gap: '8px', width: `${w}px`, outline: '1px dashed gray' }">
                <button type="button">Back</button>
                <PagerDots v-model:active="page" :count="n" :ring="ringOn" aria-label="Pages" data-k="pager" />
                <button type="button">Next</button>
            </div>
        </section>

        <section v-else-if="s === 'pager-sized'">
            <PagerDots v-model:active="page" :count="n" :ring="false" aria-label="Pages" data-k="pager" :style="{ width: `${w}px` }" />
        </section>

        <section v-else-if="s === 'pager-bare'" class="p-8">
            <PagerDots v-model:active="page" :count="n" :ring="false" aria-label="Pages" data-k="pager" />
        </section>

        <section v-else-if="s === 'dock-compact'">
            <GlassDock :collapse="false" aria-label="Doors" data-k="dock">
                <DockControl compact aria-label="Filters" data-k="door"><Filter aria-hidden="true" /></DockControl>
                <DockControl compact aria-label="Search"><Search aria-hidden="true" /></DockControl>
                <DockControl compact aria-label="Alerts"><Bell aria-hidden="true" /></DockControl>
                <DockControl compact aria-label="Settings" data-k="last"><Settings aria-hidden="true" /></DockControl>
            </GlassDock>
        </section>

        <section v-else-if="s === 'dock-compact-run'" style="max-width: 300px">
            <GlassDock :collapse="false" aria-label="Doors" data-k="dock">
                <DockControl v-for="i in 12" :key="i" compact :aria-label="`Door ${i}`" :data-k="i === 1 ? 'first' : i === 12 ? 'last' : undefined"><Filter aria-hidden="true" /></DockControl>
            </GlassDock>
        </section>

        <section v-else-if="s === 'pager-dock'" data-k="seat">
            <GlassDock :collapse="false" aria-label="Pages" data-k="dock">
                <DockControl aria-label="Previous page" @click="page = Math.max(0, page - 1)"><ChevronLeft aria-hidden="true" /></DockControl>
                <PagerDots v-model:active="page" :count="n" :ring="false" aria-label="Pages" data-k="pager" />
                <DockControl aria-label="Next page" @click="page = Math.min(n - 1, page + 1)"><ChevronRight aria-hidden="true" /></DockControl>
            </GlassDock>
        </section>

        <section v-else-if="s === 'aurora'" style="position: relative; width: 320px; height: 200px" data-k="aurora-box">
            <Aurora render-mode="css" />
        </section>

        <section v-else-if="s === 'paper'" class="flex gap-6">
            <div class="paper-grid" data-k="grid-own" style="--paper-grid-opacity: 0.4; width: 160px; height: 120px"></div>
            <div class="paper-grid" data-k="grid-root" style="width: 160px; height: 120px"></div>
        </section>

        <section v-else-if="s === 'range-ring'" class="flex flex-col gap-10 max-w-md">
            <button type="button" data-k="before">Before</button>
            <Slider v-model="range" :min="0" :max="100" aria-label="Enrollment" data-k="range" />
            <Slider v-model="single" :min="0" :max="100" aria-label="Opacity" data-k="single" />
        </section>

        <section v-else-if="s === 'command-ring'" class="max-w-md">
            <button type="button" data-k="before">Before</button>
            <Command class="glass-floating mt-6" data-k="cmd">
                <CommandInput v-model="q" placeholder="District" />
                <CommandList>
                    <CommandItem v-for="d in DISTRICTS" :key="d" :value="d" :text-value="d">{{ d }}</CommandItem>
                </CommandList>
            </Command>
        </section>

        <section v-else-if="s === 'palette-ring'" class="max-w-md">
            <button type="button" data-k="before" @click="paletteOpen = true">Search</button>
            <CommandDialog v-model:open="paletteOpen">
                <CommandInput v-model="q" placeholder="District" />
                <CommandList>
                    <CommandItem v-for="d in DISTRICTS" :key="d" :value="d" :text-value="d">{{ d }}</CommandItem>
                </CommandList>
            </CommandDialog>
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

        <section v-else-if="s === 'hover-note'" class="flex flex-col gap-6 items-start p-10">
            <button type="button" data-k="before">Before</button>
            <Popover v-model:open="noteOpen" trigger="hover">
                <PopoverTrigger as-child><a href="#note" data-k="note-trigger">Enrollment</a></PopoverTrigger>
                <PopoverContent>
                    <p class="p-3">Students on the roll in October. <a href="#src" data-k="note-link">Source</a></p>
                </PopoverContent>
            </Popover>
            <button type="button" data-k="after">After</button>
        </section>

        <Dialog v-else-if="s === 'sheet-sample'" v-model:open="open">
            <SheetContent side="right" data-k="sheet">
                <DialogHeader>
                    <DialogTitle>Settings</DialogTitle>
                    <DialogDescription>Three groups.</DialogDescription>
                </DialogHeader>
                <p class="px-6">Body text.</p>
            </SheetContent>
        </Dialog>

        <section v-else-if="s === 'tab-pill'" class="max-w-md p-6" data-k="tabs">
            <SegmentedTabs v-model="tab" :options="TABS" aria-label="Range" />
        </section>
    </main>
</template>
