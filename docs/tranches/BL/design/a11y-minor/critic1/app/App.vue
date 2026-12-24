<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { Accordion, AccordionContent, AccordionTrigger, AccordionItem } from "@glass/components/accordion";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { Input } from "@glass/components/input";
import { Switch } from "@glass/components/switch";
import { Checkbox } from "@glass/components/checkbox";
import { Slider } from "@glass/components/slider";
import { Skeleton } from "@glass/components/skeleton";
import { SegmentedTabs } from "@glass/components/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { DeckSlide, DeckStage, useDeck } from "@glass/components/deck";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableCaption } from "@glass/components/table";
import { PagerDots } from "@glass/components/pager-dots";
const s = new URLSearchParams(location.search).get("s");
const m = reactive<Record<string, any>>({ on: true, vol: [20], tab: "b", name: "x", inner: "", email: "", o1: false, o2: false, cfg: true, far: undefined, gal: 0, sel: "a" });
const submits: any[] = [];
const send = (e: Event) => submits.push(Object.fromEntries(new FormData(e.target as HTMLFormElement)));
Object.assign(window, { __m: m, __submits: submits });
const deck = useDeck(3, { label: (i) => "S" + i });
const opts = [{ label: "Alpha", value: "a" }, { label: "Beta long", value: "b" }, { label: "Gamma", value: "c" }];
</script>
<template>
<main class="p-6 grid gap-4 max-w-3xl"><h1>Critic</h1>
<form v-if="s==='req'" @submit.prevent="send"><Input name="name" v-model="m.name" aria-label="Name" />
  <Collapsible v-model:open="m.o1"><CollapsibleTrigger data-p="t">More</CollapsibleTrigger><CollapsibleContent data-p="c"><Input name="email" required v-model="m.email" aria-label="Email" data-p="email" /></CollapsibleContent></Collapsible>
  <button data-p="submit">Send</button></form>
<form v-else-if="s==='bool'"><Switch name="on" v-model="m.on" aria-label="On" data-p="sw" /><button type="reset" data-p="reset">Reset</button></form>
<form v-else-if="s==='slide'"><Slider name="vol" v-model="m.vol" aria-label="Vol" data-p="sl" /><button type="reset" data-p="reset">Reset</button></form>
<div v-else-if="s==='cfg'"><ConfiguratorLayer v-model:open="m.cfg" label="Field" data-p="cfg"><p id="needle">Diffusion radius</p><Skeleton shimmer class="h-8 w-full" /><div class="animate-spin size-4 border">o</div></ConfiguratorLayer></div>
<div v-else-if="s==='meas'"><Collapsible v-model:open="m.o1"><CollapsibleTrigger data-p="t">More</CollapsibleTrigger><CollapsibleContent data-p="c"><SegmentedTabs v-model="m.tab" :options="opts" aria-label="Tabs" data-p="tabs" /><Slider v-model="m.vol" aria-label="Vol" data-p="sl" /><PagerDots v-model:active="m.gal" :count="5" data-p="dots" /></CollapsibleContent></Collapsible></div>
<div v-else-if="s==='far'"><div style="height:1400px">top</div><Accordion type="single" collapsible v-model="m.far"><AccordionItem value="a"><AccordionTrigger>First</AccordionTrigger><AccordionContent><p v-for="i in 60" :key="i">filler line {{ i }}</p><p id="needle">quartzite borealis</p><p v-for="i in 40" :key="'b'+i">tail line {{ i }}</p></AccordionContent></AccordionItem></Accordion><div style="height:1400px">bottom</div></div>
<div v-else-if="s==='table'"><Table><TableCaption>Cap</TableCaption><TableHeader><TableRow><TableHead data-p="th">Name</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Ada</TableCell></TableRow></TableBody></Table></div>
<div v-else-if="s==='ctl'"><div style="height:1400px">top</div><div hidden="until-found"><p v-for="i in 60" :key="i">filler line {{ i }}</p><p id="needle">quartzite borealis</p><p v-for="i in 40" :key="'b'+i">tail line {{ i }}</p></div><div style="height:1400px">bottom</div></div>
<div v-else-if="s==='deck'"><DeckStage :deck="deck" register="turn" aria-label="Slides"><DeckSlide v-for="i in 3" :key="i" :index="i-1"><PagerDots v-if="i===1" v-model:active="m.gal" :count="3" aria-label="Photos" data-p="photos" /></DeckSlide></DeckStage></div>
<div v-else-if="s==='sel'" class="grid gap-3"><div v-for="k in ['plain','xs','css']" :key="k" :class="'w-'+k"><Select v-model="m.sel"><SelectTrigger :data-p="k" :class="k+'-sel'" aria-label="S"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a">Apple</SelectItem></SelectContent></Select></div></div>
</main></template>
<style>
.xs-sel { --control-h-md: var(--control-h-xs); }
.css-sel { height: 32px; }
</style>
