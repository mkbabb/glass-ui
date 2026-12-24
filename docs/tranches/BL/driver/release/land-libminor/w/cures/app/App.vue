<script setup lang="ts">
import { defineComponent, h, reactive } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Button } from "@glass/components/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { DockLayer, DockLayerGroup, GlassDock } from "@glass/components/dock";
import { Input } from "@glass/components/input";
import { SegmentedTabs } from "@glass/components/tabs";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
const q = new URLSearchParams(location.search), s = q.get("s"), part = q.get("part") ?? "coll", held = q.has("held");
const m = reactive<Record<string, any>>({ tab: "a", layer: "a", o: false, a: undefined, pick: "a" });
Object.assign(window, { __m: m });
const keep: any = { unmountOnHide: false };
const Part = defineComponent((_, { slots }) => () =>
    part === "coll" ? h(Collapsible, { ...keep, open: m.o, "onUpdate:open": (v: boolean) => held || (m.o = v) }, () => [h(CollapsibleTrigger, { "data-k": "t" }, () => "More"), h(CollapsibleContent, {}, slots.default)])
    : part === "acc" ? h(Accordion, { ...keep, type: "single", collapsible: true, modelValue: m.a ?? "", "onUpdate:modelValue": (v: any) => held || (m.a = v) }, () => h(AccordionItem, { value: "x" }, () => [h(AccordionTrigger, { "data-k": "t" }, () => "More"), h(AccordionContent, {}, slots.default)]))
    : h(ConfiguratorLayer, { ...keep, label: "More", open: m.o, "onUpdate:open": (v: any) => held || (m.o = v) }, slots.default));
const tabs = [{ label: "Alpha", value: "a" }, { label: "Beta long", value: "b" }, { label: "Gamma", value: "c" }];
</script>
<template>
<main class="p-6 grid gap-6"><h1>Cures</h1>
<div v-if="s === 'tabs'" class="w-80"><SegmentedTabs v-model="m.tab" :options="tabs" motion="full" aria-label="Tabs" data-k="tabs" /></div>
<div v-else-if="s === 'dock'"><GlassDock collapse="open"><DockLayerGroup v-model:active="m.layer"><DockLayer v-for="id in ['a', 'b', 'c']" :id="id" :key="id" :label="`Layer ${id}`"><button>{{ id }}</button></DockLayer></DockLayerGroup></GlassDock></div>
<div v-else-if="s === 'link'"><a href="#email" data-k="link">Go to Email</a><div style="height: 1200px"></div><Part><p>words</p><Input id="email" aria-label="Email" data-k="email" /></Part></div>
<div v-else-if="s === 'crowd'" class="grid gap-20 p-10"><div v-for="k in ['drawn', 'hidden', 'clipped', 'inert', 'inertbox']" :key="k" class="flex" style="gap: 4px"><Button class="size-7" icon-only :data-k="k" aria-label="one">x</Button><span :inert="k === 'inertbox'"><Button class="size-7" icon-only aria-label="two" :inert="k === 'inert'" :style="k === 'hidden' ? 'visibility: hidden' : k === 'clipped' ? 'clip-path: inset(50%)' : ''">y</Button></span></div></div>
<div v-else-if="s === 'reach'" class="grid gap-6"><div v-for="k in ['plain', 'group', 'around']" :key="k" class="clip" :data-k="k" :style="k === 'around' ? '--focus-ring-offset: 6px' : ''"><ToggleGroup v-model="m.pick" type="single" shape="line" aria-label="Pick" :style="k === 'group' ? '--focus-ring-offset: 6px' : ''"><ToggleGroupItem value="a">One</ToggleGroupItem><ToggleGroupItem value="b">Two</ToggleGroupItem></ToggleGroup></div></div>
</main></template>
