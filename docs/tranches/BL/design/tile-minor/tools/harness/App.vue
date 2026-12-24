<script setup lang="ts">
import { computed, Fragment, h, nextTick, ref, TransitionGroup } from "vue";
import { Card } from "@glass/components/card";
import { FadingScroll } from "@glass/components/fading-scroll";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Slider } from "@glass/components/slider";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
const P = [
    { v: "smooth", n: "Smooth", m: "0.5 s · ζ 0.86" }, { v: "snappy", n: "Snappy", m: "0.3 s · ζ 0.9" },
    { v: "bouncy", n: "Bouncy", m: "0.6 s · ζ 0.5" }, { v: "gentle", n: "Gentle", m: "0.9 s · ζ 1" },
];
const C = [["Sine", ["ease-in-sine", "ease-out-sine", "ease-in-out-sine"]], ["Cubic", ["ease-in-cubic", "ease-out-cubic", "ease-in-out-cubic"]]] as const;
const LONG = ["Joyfully accepts with a guest and both of the children", "Regretfully declines this time"];
const main = ref("smooth"), curve = ref("ease-in-sine"), withSlider = ref("smooth"), many = ref(["smooth"]);
const tip = ref("smooth"), seat = ref("smooth"), long = ref(LONG[0]), icon = ref("a"), none = ref<string>(), order = ref(P.map((p) => p.v));
const off = ref(false), bad = ref(false), french = ref(false), shut = ref(false), folded = ref("h1");
const moved = ref(["m1", "m2", "m3"]), seat1 = ref("m1"), seat2 = ref("m1"), Wrap = (_: unknown, { slots }: any) => h("div", { class: "flex gap-2" }, slots.default());
const RAW: [string, () => any][] = [["null", () => h(Fragment, null, [null, "Yes"])], ["words", () => h(Fragment, null, [3, " guests"])], ["long", () => h(Fragment, null, [null, [LONG[0]]])]];
const Raw = (p: { shape?: "line" }) => h(ToggleGroup, { type: "single", shape: p.shape, "aria-label": "Raw" } as any, () => RAW.map(([k, label]) => h(ToggleGroupItem, { key: k, value: k, "data-t": k }, label)));
const replies = computed(() => (french.value ? [{ v: "a", l: "Oui" }, { v: "b", l: "Non" }] : [{ v: "a", l: "Yes" }, { v: "b", l: "No" }]));
const amount = ref([40]);
Object.assign(window as any, { __set: async (v: string) => { main.value = v; await nextTick(); }, __bad: async (v: boolean) => { bad.value = v; await nextTick(); }, __french: async (v: boolean) => { french.value = v; await nextTick(); }, __shut: async (v: boolean) => { shut.value = v; await nextTick(); }, __move: async () => { moved.value = ["m2", "m1", "m3"]; await nextTick(); }, __off: async (v: boolean) => { off.value = v; await nextTick(); }, __reverse: async () => { order.value = [...order.value].reverse(); await nextTick(); } });
const grid = "grid w-full grid-cols-2 gap-2";
</script>

<template>
    <TooltipProvider><main style="padding: 24px; display: grid; gap: 24px; max-inline-size: 720px">
        <Card data-s="main"><ToggleGroup v-model="main" type="single" shape="cell" :class="grid" :disabled="off" :invalid="bad" aria-label="Presets">
            <ToggleGroupItem v-for="p in P" :key="p.v" :value="p.v" class="flex-col" :data-t="p.v"><span data-n>{{ p.n }}</span><span data-m class="text-caption text-muted-foreground">{{ p.m }}</span></ToggleGroupItem>
        </ToggleGroup></Card>
        <Card data-s="disabled"><ToggleGroup model-value="smooth" type="single" shape="cell" :class="grid" disabled aria-label="Off">
            <ToggleGroupItem v-for="p in P.slice(0, 2)" :key="p.v" :value="p.v" class="flex-col" :data-t="p.v"><span data-n>{{ p.n }}</span><span data-m class="text-caption text-muted-foreground">{{ p.m }}</span></ToggleGroupItem>
        </ToggleGroup></Card>
        <section data-s="page"><ToggleGroup model-value="smooth" type="single" shape="cell" :class="grid" aria-label="On the page">
            <ToggleGroupItem v-for="p in P.slice(0, 2)" :key="p.v" :value="p.v" class="flex-col" :data-t="p.v"><span data-n>{{ p.n }}</span><span data-m class="text-caption text-muted-foreground">{{ p.m }}</span></ToggleGroupItem>
        </ToggleGroup></section>
        <Card v-for="tone in ['oklch(0.75 0.17 300)', 'oklch(0.9 0.18 100 / 0.4)']" :key="tone" data-s="tone"><ToggleGroup model-value="smooth" type="single" shape="cell" :class="grid" :style="{ '--selection-tone': tone }" aria-label="Toned">
            <ToggleGroupItem v-for="p in P.slice(0, 2)" :key="p.v" :value="p.v" class="flex-col" :data-t="p.v"><span data-n>{{ p.n }}</span><span data-m class="text-caption text-muted-foreground">{{ p.m }}</span></ToggleGroupItem>
        </ToggleGroup></Card>
        <Card data-s="invalid"><ToggleGroup model-value="smooth" type="single" shape="cell" invalid :class="grid" aria-label="Invalid">
            <ToggleGroupItem v-for="p in P.slice(0, 2)" :key="p.v" :value="p.v" class="flex-col" :data-t="p.v"><span data-n>{{ p.n }}</span><span data-m class="text-caption text-muted-foreground">{{ p.m }}</span></ToggleGroupItem>
        </ToggleGroup></Card>
        <Card data-s="curves"><FadingScroll axis="y" style="max-block-size: 320px; contain: paint"><ToggleGroup v-model="curve" type="single" size="sm" shape="cell" class="w-full flex-col items-stretch" aria-label="Curves">
            <section v-for="[f, names] in C" :key="f"><h3 class="text-subheading">{{ f }}</h3><div class="grid grid-cols-2 gap-2">
                <ToggleGroupItem v-for="n in names" :key="n" :value="n" class="flex-col" style="content-visibility: auto" :data-t="n"><svg viewBox="0 0 100 40" style="inline-size: 100%" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M0 40C50 40 50 0 100 0" /></svg><span data-n>{{ n }}</span></ToggleGroupItem>
            </div></section>
        </ToggleGroup></FadingScroll></Card>
        <Card data-s="slider"><ToggleGroup v-model="withSlider" type="single" shape="cell" class="grid w-full gap-2" aria-label="Presets with a slider">
            <div v-for="p in P.slice(0, 3)" :key="p.v" class="grid grid-cols-2 items-center gap-3"><ToggleGroupItem :value="p.v" class="flex-col" :data-t="p.v"><span data-n>{{ p.n }}</span><span data-m class="text-caption">{{ p.m }}</span></ToggleGroupItem><Slider v-model="amount" :min="0" :max="100" :aria-label="`${p.n} amount`" /></div>
        </ToggleGroup></Card>
        <Card data-s="multiple"><ToggleGroup v-model="many" type="multiple" shape="cell" :class="grid" aria-label="Several">
            <ToggleGroupItem v-for="p in P" :key="p.v" :value="p.v" class="flex-col" :data-t="p.v"><span data-n>{{ p.n }}</span><span data-m class="text-caption">{{ p.m }}</span></ToggleGroupItem>
        </ToggleGroup></Card>
        <Card data-s="tooltip"><ToggleGroup v-model="tip" type="single" shape="cell" :class="grid" aria-label="With hints">
            <Tooltip v-for="p in P.slice(0, 2)" :key="p.v"><TooltipTrigger as-child><ToggleGroupItem :value="p.v" class="flex-col" :data-t="p.v"><span data-n>{{ p.n }}</span><span data-m class="text-caption">{{ p.m }}</span></ToggleGroupItem></TooltipTrigger><TooltipContent>{{ p.m }}</TooltipContent></Tooltip>
        </ToggleGroup></Card>
        <Card data-s="none"><ToggleGroup v-model="none" type="single" shape="cell" :class="grid" aria-label="Nothing chosen">
            <ToggleGroupItem v-for="v in order" :key="v" :value="v" class="flex-col" :data-t="v"><span data-n>{{ v }}</span><span data-m class="text-caption">two</span></ToggleGroupItem>
        </ToggleGroup></Card>
        <div data-s="line" style="inline-size: 220px"><ToggleGroup v-model="long" type="single" shape="line" aria-label="Reply">
            <ToggleGroupItem v-for="o in LONG" :key="o" :value="o" :data-t="o.split(' ')[0]">{{ o }}</ToggleGroupItem>
        </ToggleGroup></div>
        <div data-s="line-icon" style="inline-size: 220px"><ToggleGroup v-model="icon" type="single" shape="line" aria-label="Reply with an icon">
            <ToggleGroupItem value="a" data-t="a"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="currentColor" /></svg><span>{{ LONG[0] }}</span></ToggleGroupItem>
            <ToggleGroupItem value="b" data-t="b">Agjy</ToggleGroupItem>
        </ToggleGroup></div>
        <div data-s="relabel"><ToggleGroup type="single" shape="line" aria-label="Relabelled"><ToggleGroupItem v-for="o in replies" :key="o.v" :value="o.v">{{ o.l }}</ToggleGroupItem></ToggleGroup></div>
        <div data-s="branch" style="inline-size: 220px"><ToggleGroup type="single" shape="line" aria-label="A template's text"><ToggleGroupItem value="a"><template v-if="LONG.length">{{ LONG[0] }}</template></ToggleGroupItem></ToggleGroup></div>
        <div v-for="shape in ['line', undefined] as const" :key="shape ?? 'unset'" :data-s="`raw-${shape ?? 'unset'}`" style="inline-size: 220px"><Raw :shape="shape" /></div>
        <Card data-s="wrapped"><ToggleGroup v-model="seat1" type="single" aria-label="In a wrapper"><Wrap><ToggleGroupItem v-for="v in moved" :key="v" :value="v" :data-t="v">{{ v }}</ToggleGroupItem></Wrap></ToggleGroup></Card>
        <Card data-s="animated"><ToggleGroup v-model="seat2" type="single" shape="cell" aria-label="In a TransitionGroup"><TransitionGroup tag="div" class="flex gap-2"><ToggleGroupItem v-for="v in moved" :key="v" :value="v" :data-t="v">{{ v }}</ToggleGroupItem></TransitionGroup></ToggleGroup></Card>
        <Card data-s="folded"><ToggleGroup v-model="folded" type="single" shape="cell" class="grid w-full gap-2" aria-label="A family folded away">
            <div class="grid grid-cols-2 gap-2"><ToggleGroupItem v-for="v in ['h1', 'h2']" :key="v" :value="v" :data-t="v"><span data-n>{{ v }}</span></ToggleGroupItem></div>
            <div v-show="!shut" class="grid grid-cols-2 gap-2"><ToggleGroupItem v-for="v in ['h3', 'h4']" :key="v" :value="v" :data-t="v"><span data-n>{{ v }}</span></ToggleGroupItem></div>
        </ToggleGroup></Card>
        <Card data-s="tinted"><ToggleGroup model-value="smooth" type="single" shape="cell" :class="grid" style="--toggle-tint: oklch(0.6 0.2 25)" aria-label="Tinted">
            <ToggleGroupItem v-for="p in P.slice(0, 2)" :key="p.v" :value="p.v" class="flex-col" :data-t="p.v"><span data-n>{{ p.n }}</span><span data-m class="text-caption text-muted-foreground">{{ p.m }}</span></ToggleGroupItem>
        </ToggleGroup></Card>
        <div data-s="today" style="inline-size: 220px"><ToggleGroup v-model="long" type="single" aria-label="Reply, unset">
            <ToggleGroupItem v-for="o in LONG" :key="o" :value="o" :data-t="o.split(' ')[0]">{{ o }}</ToggleGroupItem><ToggleGroupItem value="s" data-t="s">Agjy</ToggleGroupItem>
        </ToggleGroup></div>
        <Popover><PopoverTrigger data-t="open">Open</PopoverTrigger><PopoverContent><div data-s="seated"><ToggleGroup v-model="seat" type="single" shape="cell" :class="grid" aria-label="In a popover">
            <ToggleGroupItem v-for="p in P.slice(0, 2)" :key="p.v" :value="p.v" class="flex-col" :data-t="p.v"><span data-n>{{ p.n }}</span><span data-m class="text-caption">{{ p.m }}</span></ToggleGroupItem>
        </ToggleGroup></div></PopoverContent></Popover>
    </main></TooltipProvider>
</template>
