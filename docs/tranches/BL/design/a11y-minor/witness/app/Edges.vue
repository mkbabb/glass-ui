<script setup lang="ts">
import { reactive } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Checkbox } from "@glass/components/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { DeckSlide, DeckStage, useDeck } from "@glass/components/deck";
import { Input } from "@glass/components/input";
import { PagerDots } from "@glass/components/pager-dots";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Skeleton } from "@glass/components/skeleton";
import { Slider } from "@glass/components/slider";
import { Switch } from "@glass/components/switch";
import { SegmentedTabs } from "@glass/components/tabs";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@glass/components/table";
const s = new URLSearchParams(location.search).get("edge") ?? "";
const m = reactive<Record<string, any>>({ on: true, vol: [20], tab: "b", name: "x", email: "", a: "", b: "", c: "", agree: false, open: false, acc: undefined, cfg: s !== "cfgform", far: undefined, sib: "top", photo: 0, over: 0, sel: "a" });
const submits: any[] = [];
const send = (e: Event) => submits.push(Object.fromEntries(new FormData(e.target as HTMLFormElement)));
const deck = useDeck(3, { label: (i) => "Step " + i });
Object.assign(window, { __m: m, __submits: submits, __deck: deck });
const opts = [{ label: "Alpha", value: "a" }, { label: "Beta long", value: "b" }, { label: "Gamma", value: "c" }];
const SEL = { plain: "", xs: "xs-sel", css: "css-sel", h8: "h-8", sm: "h-(--control-h-sm)", floor: "min-h-[44px]", auto: "h-auto min-h-8", cssauto: "cssauto-sel" };
</script>
<template>
<div>
<form v-if="s === 'req'" class="grid gap-4" @submit.prevent="send"><Input name="name" v-model="m.name" aria-label="Name" />
  <Collapsible :unmount-on-hide="false" v-model:open="m.open"><CollapsibleTrigger data-p="t">More</CollapsibleTrigger><CollapsibleContent data-p="c"><Input name="note" model-value="kept" aria-label="Note" /><Input name="email" required v-model="m.email" aria-label="Email" data-p="email" /></CollapsibleContent></Collapsible>
  <button data-p="submit">Send</button></form>
<form v-else-if="s === 'acc'" class="grid gap-4" @submit.prevent="send"><Accordion :unmount-on-hide="false" type="single" collapsible v-model="m.acc">
  <AccordionItem value="one"><AccordionTrigger>One</AccordionTrigger><AccordionContent><Checkbox name="agree" required v-model="m.agree" aria-label="Agree" data-p="agree" /></AccordionContent></AccordionItem>
  <AccordionItem value="two"><AccordionTrigger>Two</AccordionTrigger><AccordionContent><Input name="b" required v-model="m.b" aria-label="B" /></AccordionContent></AccordionItem></Accordion>
  <button data-p="submit">Send</button></form>
<form v-else-if="s === 'cfgform'" @submit.prevent="send"><ConfiguratorLayer :unmount-on-hide="false" v-model:open="m.cfg" label="Field" data-p="cfg"><Input name="c" required v-model="m.c" aria-label="C" data-p="cin" /></ConfiguratorLayer><button data-p="submit">Send</button></form>
<form v-else-if="s === 'held'" class="grid gap-4" @submit.prevent="send"><Collapsible :unmount-on-hide="false" :open="false"><CollapsibleTrigger>Held</CollapsibleTrigger><CollapsibleContent data-p="c"><Input name="a" required v-model="m.a" aria-label="A" data-p="ain" /></CollapsibleContent></Collapsible>
  <button data-p="submit">Send</button></form>
<form v-else-if="s === 'off'" class="grid gap-4" @submit.prevent="send"><Input name="name" v-model="m.name" aria-label="Name" /><Collapsible :unmount-on-hide="false" disabled><CollapsibleTrigger>Off</CollapsibleTrigger><CollapsibleContent><Input name="a" required v-model="m.a" aria-label="A" /></CollapsibleContent></Collapsible>
  <button data-p="submit">Send</button></form>
<form v-else-if="s === 'reset'" class="grid gap-6"><Switch name="on" v-model="m.on" aria-label="On" data-p="sw" /><Slider name="vol" v-model="m.vol" aria-label="Vol" data-p="sl" /><button type="reset" data-p="reset">Reset</button></form>
<div v-else-if="s === 'cfg'"><ConfiguratorLayer :unmount-on-hide="false" v-model:open="m.cfg" label="Field" data-p="cfg"><p id="needle">quartzite borealis</p><Skeleton shimmer class="h-8 w-full" /><div class="animate-spin size-4 border">o</div></ConfiguratorLayer></div>
<div v-else-if="s === 'meas'"><Collapsible :unmount-on-hide="false" v-model:open="m.open"><CollapsibleTrigger data-p="t">More</CollapsibleTrigger><CollapsibleContent data-p="c"><SegmentedTabs v-model="m.tab" :options="opts" aria-label="Tabs" data-p="tabs" /></CollapsibleContent></Collapsible></div>
<div v-else-if="s.startsWith('far')"><div style="height: 1400px">top</div>
  <Accordion :unmount-on-hide="false" v-if="s === 'far'" type="single" collapsible v-model="m.far"><AccordionItem value="a"><AccordionTrigger>First</AccordionTrigger><AccordionContent data-p="long"><p v-for="i in 60" :key="i">filler line {{ i }}</p><p id="needle">quartzite borealis</p><p v-for="i in 40" :key="'b' + i">tail line {{ i }}</p></AccordionContent></AccordionItem></Accordion>
  <Accordion :unmount-on-hide="false" v-else-if="s === 'farsib'" type="single" collapsible v-model="m.sib"><AccordionItem value="top"><AccordionTrigger>Top</AccordionTrigger><AccordionContent><p v-for="i in 70" :key="i">open line {{ i }}</p></AccordionContent></AccordionItem><AccordionItem value="a"><AccordionTrigger>First</AccordionTrigger><AccordionContent><p v-for="i in 60" :key="i">filler line {{ i }}</p><p id="needle">quartzite borealis</p><p v-for="i in 40" :key="'b' + i">tail line {{ i }}</p></AccordionContent></AccordionItem></Accordion>
  <Collapsible :unmount-on-hide="false" v-else-if="s === 'farcoll'" v-model:open="m.far"><CollapsibleTrigger>First</CollapsibleTrigger><CollapsibleContent><p v-for="i in 60" :key="i">filler line {{ i }}</p><p id="needle">quartzite borealis</p><p v-for="i in 40" :key="'b' + i">tail line {{ i }}</p></CollapsibleContent></Collapsible>
  <ConfiguratorLayer :unmount-on-hide="false" v-else-if="s === 'farcfg'" :default-open="false" label="First"><p v-for="i in 60" :key="i">filler line {{ i }}</p><p id="needle">quartzite borealis</p><p v-for="i in 40" :key="'b' + i">tail line {{ i }}</p></ConfiguratorLayer>
  <div v-else hidden="until-found"><p v-for="i in 60" :key="i">filler line {{ i }}</p><p id="needle">quartzite borealis</p><p v-for="i in 40" :key="'b' + i">tail line {{ i }}</p></div>
  <div style="height: 1400px">bottom</div></div>
<div v-else-if="s === 'table'"><Table><TableCaption>Caption</TableCaption><TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Ada</TableCell></TableRow></TableBody></Table></div>
<div v-else-if="s === 'deck'"><DeckStage :deck="deck" register="turn" aria-label="Slides"><DeckSlide v-for="i in 3" :key="i" :index="i - 1"><PagerDots v-if="i === 1" v-model:active="m.photo" :count="3" aria-label="Photos" data-p="photos" /></DeckSlide><PagerDots :active="deck.index.value" :count="3" aria-label="Steps" data-p="steps" @update:active="deck.go($event)" /></DeckStage></div>
<div v-else-if="s === 'sel'" class="grid gap-3"><div v-for="(c, k) in SEL" :key="k"><Select v-model="m.sel"><SelectTrigger :data-p="k" :class="c" aria-label="S"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a">Apple</SelectItem></SelectContent></Select></div></div>
</div>
</template>
<style>
.xs-sel { --control-h-md: var(--control-h-xs); }
.css-sel { height: 32px; }
.cssauto-sel { block-size: auto; min-block-size: 36px; padding: 0 8px; }
</style>
