<script setup lang="ts">
import { nextTick, ref } from "vue";
import { Card } from "@glass/components/card";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { SegmentedTabs } from "@glass/components/tabs";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
const D = ["Day", "Week", "Month"];
const O = D.map((label) => ({ label, value: label.toLowerCase() }));
const N = O.map((o) => ({ ...o, controls: "panel" }));
const TONES = ["oklch(0.75 0.17 300)", "oklch(0.9 0.18 100 / 0.4)", "oklch(0.6 0.2 25)"];
const VIVID = { p3red: "color(display-p3 1 0 0)", p3blue: "color(display-p3 0 0 1)", past: "oklch(0.7 0.4 275)" };
const main = ref("week"), bad = ref(false), seat = ref("week"), tip = ref("week");
const strip = ref<Record<string, string>>({ plain: "week", toggle: "week", tabs: "week", under: "week", panels: "week", upright: "week" });
Object.assign(window as any, { __set: async (v: string) => { main.value = v; await nextTick(); }, __bad: async (v: boolean) => { bad.value = v; await nextTick(); } });
const mine = ref<Record<string, string>>({ rest: "week", cutrest: "week", tile: "week" }); // the ones a reader picks in; the others stand still
(window as any).__mine = async (k: string, v: string) => { mine.value[k] = v; await nextTick(); };
const ys = ref<Record<string, any>>({ plain: "week", rest: "week", multi: ["week"], off: "week", offrest: "week", bad: "week", badrest: "week", bare: "week", tone: "week", ownt: "week" }), yb = ref(false), yt = ref("oklch(0.5 0.2 25)");
Object.assign(window as any, { __y: async (k: string, v: any) => { ys.value[k] = v; await nextTick(); }, __yb: async (v: boolean) => { yb.value = v; await nextTick(); }, __yt: async (v: string) => { yt.value = v; await nextTick(); } });
const el = ref<HTMLElement | null>(null);
</script>

<template>
    <TooltipProvider><main ref="el" style="padding: 24px; display: grid; gap: 24px; justify-items: start; max-inline-size: 720px">
        <Card data-s="main"><ToggleGroup v-model="main" type="single" :invalid="bad" aria-label="View"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <section data-s="page"><ToggleGroup model-value="week" type="single" aria-label="On the page"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></section>
        <Card v-for="(tone, i) in TONES" :key="tone" :data-s="`tone${i}`"><ToggleGroup model-value="week" type="single" :style="{ '--selection-tone': tone }" aria-label="Toned"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="tinted"><ToggleGroup model-value="week" type="single" :style="{ '--toggle-tint': TONES[2] }" aria-label="Tinted"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="several"><ToggleGroup :model-value="['week']" type="multiple" aria-label="Several"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="invalid"><ToggleGroup model-value="week" type="single" invalid aria-label="Invalid"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="rest-invalid"><ToggleGroup model-value="week" type="single" invalid class="site-rest" aria-label="Invalid, a site's border"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="tile-rest"><ToggleGroup v-model="mine.tile" type="single" shape="cell" class="site-rest" aria-label="Tiles, a site's border"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="tile-off"><ToggleGroup model-value="week" type="single" shape="cell" disabled aria-label="Tiles, disabled"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="own-invalid"><ToggleGroup model-value="week" type="single" aria-label="One invalid"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()" aria-invalid="true"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="tip"><ToggleGroup v-model="tip" type="single" aria-label="With hints"><Tooltip v-for="d in D" :key="d"><TooltipTrigger as-child><ToggleGroupItem :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></TooltipTrigger><TooltipContent>{{ d }}</TooltipContent></Tooltip></ToggleGroup></Card>
        <Card v-for="k in ['clear', 'flood', 'edgeless', 'round', 'cut', 'rest', 'haze', 'thin', 'two', 'cutrest', 'skip', 'mark']" :key="k" :data-s="`site-${k}`"><ToggleGroup :model-value="mine[k] ?? 'week'" @update:model-value="(v) => k in mine && v && (mine[k] = String(v))" type="single" :class="`site-${k}`" :aria-label="`A site's ${k}`"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="tile"><ToggleGroup model-value="week" type="single" shape="cell" class="grid w-full grid-cols-2 gap-2 site-clear" aria-label="Tiles"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span><span data-n class="text-caption">two</span></ToggleGroupItem></ToggleGroup></Card>
        <Popover><PopoverTrigger data-t="open">Open</PopoverTrigger><PopoverContent><div data-s="seated"><ToggleGroup v-model="seat" type="single" aria-label="In a popover"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></div><div v-for="(tone, k) in VIVID" :key="k" :data-s="`seated-${k}`" style="padding-block-start: 12px"><ToggleGroup model-value="week" type="single" :style="{ '--selection-tone': tone }" :aria-label="`${k} in a popover`"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></div></PopoverContent></Popover>
        <SegmentedTabs v-model="strip.plain" data-strip="plain" :options="O" aria-label="plain" />
        <SegmentedTabs v-model="strip.toggle" data-strip="toggle" :options="O" semantics="toggle" variant="underline" aria-label="toggle" />
        <SegmentedTabs v-model="strip.tabs" data-strip="tabs" :options="O" semantics="tabs" aria-label="tabs" />
        <SegmentedTabs v-model="strip.under" data-strip="under" :options="O" variant="underline" aria-label="under" />
        <SegmentedTabs v-model="strip.upright" data-strip="upright" :options="O" orientation="vertical" aria-label="upright" />
        <SegmentedTabs v-model="strip.panels" data-strip="panels" :options="N" semantics="tabs" aria-label="panels" />
        <p id="panel" role="tabpanel" aria-label="Panel">{{ strip.panels }}</p>
        <Card data-c="plain">Prose</Card>
        <Card data-c="button" role="button" tabindex="0">A button</Card>
        <div role="listbox" aria-label="Results"><Card v-for="i in 3" :key="i" :data-c="`option${i}`" role="option" :aria-selected="i === 1" :tabindex="i === 1 ? 0 : -1">Result {{ i }}</Card></div>
        <div role="listbox" aria-label="Under a field"><Card v-for="i in 2" :key="i" :data-c="`bare${i}`" role="option" :aria-selected="i === 1">Result {{ i }}</Card></div>
        <!-- what a site that missed the removal still writes -->
        <Card data-c="stray" v-bind="{ selected: true }">Stray</Card>
        <Card data-s="y-plain"><ToggleGroup v-model="ys.plain" type="single" class="y-plain" aria-label="y plain" ><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="y-rest"><ToggleGroup v-model="ys.rest" type="single" class="y-rest" aria-label="y rest" ><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="y-multi"><ToggleGroup v-model="ys.multi" type="multiple" class="y-multi" aria-label="y multi" ><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="y-off"><ToggleGroup v-model="ys.off" type="single" class="y-off" aria-label="y off" disabled><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="y-offrest"><ToggleGroup v-model="ys.offrest" type="single" class="y-offrest" aria-label="y offrest" disabled><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="y-bad"><ToggleGroup v-model="ys.bad" type="single" class="y-bad" aria-label="y bad" :invalid="yb"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="y-badrest"><ToggleGroup v-model="ys.badrest" type="single" class="y-badrest" aria-label="y badrest" :invalid="yb"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="y-bare"><ToggleGroup v-model="ys.bare" type="single" class="y-bare" aria-label="y bare" ><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="y-tone"><ToggleGroup v-model="ys.tone" type="single" class="y-tone" aria-label="y tone" :style="{'--selection-tone': yt}"><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="y-ownt"><ToggleGroup v-model="ys.ownt" type="single" class="y-ownt" aria-label="y ownt" ><ToggleGroupItem v-for="d in D" :key="d" :value="d.toLowerCase()" :data-t="d.toLowerCase()"><span data-n>{{ d }}</span></ToggleGroupItem></ToggleGroup></Card>
    </main></TooltipProvider>
</template>

<!-- A site's own rules, in no layer, keyed as sites key them today. -->
<style>
.site-clear [data-state="on"] { background: transparent; }
.site-flood [data-state="on"] { background: oklch(0.62 0.17 250); color: white; }
.site-edgeless [data-state="on"] { background: transparent; border-color: transparent; box-shadow: none; }
.site-rest > * { border: 1px solid oklch(0.82 0.08 85); }
.site-haze > * { border-color: transparent; }
.site-thin > * { border: 1.5px solid color-mix(in srgb, oklch(0.4 0.1 240) 22%, transparent); }
.site-two > * { border: 2px solid oklch(0.82 0.08 85); }
.site-cutrest > * { border: 1px solid oklch(0.82 0.08 85); overflow: hidden; }
.site-mark > :is([aria-checked="true"], [aria-pressed="true"]) { --control-surface-rim: transparent; }
.site-mark > :is([aria-checked="true"], [aria-pressed="true"])::before { content: none; }
.site-skip > * { border: 1px solid oklch(0.82 0.08 85); background: transparent; content-visibility: auto; }
.site-round > * { border-radius: 9999px; }
.site-cut > * { overflow: hidden; border-radius: 14px; }
.y-rest > *, .y-offrest > *, .y-badrest > * { border: 1px solid oklch(0.82 0.08 85); }
.y-bare > * { border: 0; }
.y-ownt > * { border: 1px solid oklch(0.82 0.08 85); transition: border-color 200ms, background-color 200ms; }
.y-ownt > [data-state="on"] { border-color: oklch(0.4 0.1 200); }
</style>
