<script setup lang="ts">
import { defineComponent, h, reactive } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { Input } from "@glass/components/input";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";
// k=1 gives `:unmount-on-hide="false"`; without it nothing is passed.
const q = new URLSearchParams(location.search); const s = q.get("s"), part = q.get("part") ?? "coll";
const keep: any = q.get("k") ? { unmountOnHide: false } : {};
const m = reactive<Record<string, any>>({ o: q.get("open") !== null, a: q.get("open") !== null ? "x" : undefined, in: true, p: "a", dlg: false, off: false });
Object.assign(window, { __m: m });
const shut = () => { m.o = false; m.a = undefined; };
const Part = defineComponent({ props: { trig: Object }, setup: (p, { slots }) => () =>
  part === "coll" ? h(Collapsible, { ...keep, disabled: m.off, open: m.o, "onUpdate:open": (v: boolean) => (m.o = v) }, () => [h(CollapsibleTrigger, { "data-k": "t", ...p.trig }, () => "More"), h(CollapsibleContent, {}, slots.default)])
  : part === "acc" ? h(Accordion, { ...keep, type: "single", collapsible: true, modelValue: m.a, "onUpdate:modelValue": (v: any) => (m.a = v) }, () => h(AccordionItem, { value: "x", disabled: m.off }, () => [h(AccordionTrigger, { "data-k": "t", ...p.trig }, () => "More"), h(AccordionContent, {}, slots.default)]))
  : h(ConfiguratorLayer, { ...keep, label: "More", open: m.o, "onUpdate:open": (v: any) => (m.o = v) }, slots.default) });
</script>
<template>
<main class="p-6 grid gap-4"><h1>Critic 4</h1>
<div v-if="s === 'link'"><a href="#email" data-k="link">Go to Email</a><div style="height:1200px"></div><Part><p>words</p><Input id="email" aria-label="Email" data-k="email" /><button data-k="done" @click="shut">Done</button></Part></div>
<div v-else-if="s === 'ownid'"><Part :trig="{ id: 'mine' }"><button data-k="done" @click="shut">Done</button></Part></div>
<div v-else-if="s === 'disabled'" tabindex="-1" data-k="box"><Part><button data-k="done" @click="m.off = true; shut()">Done</button></Part></div>
<div v-else-if="s === 'nested'"><Part><Collapsible v-bind="keep" v-model:open="m.in"><CollapsibleTrigger data-k="ti">Inner</CollapsibleTrigger><CollapsibleContent><button data-k="done" @click="m.in = false; shut()">Done</button></CollapsibleContent></Collapsible></Part></div>
<div v-else-if="s === 'both'"><Dialog v-model:open="m.dlg"><DialogTrigger data-k="open">Open</DialogTrigger><DialogContent><DialogTitle>Edit</DialogTitle><button data-k="one">one</button><Part><button data-k="done" @click="shut(); m.dlg = false">Done</button></Part></DialogContent></Dialog></div>
<div v-else-if="s === 'dump'" id="dump"><Collapsible v-model:open="m.o"><CollapsibleTrigger data-k="t1">A</CollapsibleTrigger><CollapsibleContent class="p-4 border">one</CollapsibleContent></Collapsible>
  <Collapsible><CollapsibleTrigger data-k="t2">B</CollapsibleTrigger><CollapsibleContent force-mount>two</CollapsibleContent></Collapsible>
  <Collapsible disabled><CollapsibleTrigger>C</CollapsibleTrigger><CollapsibleContent>three</CollapsibleContent></Collapsible>
  <Accordion type="multiple"><AccordionItem v-for="i in 3" :key="i" :value="`${i}`" :disabled="i === 2"><AccordionTrigger :data-k="`h${i}`">H{{ i }}</AccordionTrigger><AccordionContent :force-mount="i === 3"><RadioGroup v-model="m.p" aria-label="P"><RadioGroupItem value="a" aria-label="A" /></RadioGroup></AccordionContent></AccordionItem></Accordion>
  <ConfiguratorLayer label="L" :default-open="false"><Input aria-label="In" /></ConfiguratorLayer></div>
</main></template>
