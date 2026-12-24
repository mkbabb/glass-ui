<script setup lang="ts">
import { computed, reactive } from "vue";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { Accordion, AccordionContent, AccordionTrigger, AccordionItem } from "@glass/components/accordion";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { Input } from "@glass/components/input";
import { Checkbox } from "@glass/components/checkbox";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
const q = new URLSearchParams(location.search); const s = q.get("s");
const m = reactive<Record<string, any>>({ o: false, cfg: true, p: "a", name: "", agree: false, sel: undefined, msg: "", need: true });
const submits: any[] = [];
const send = (e: Event) => submits.push(Object.fromEntries(new FormData(e.target as HTMLFormElement)));
Object.assign(window, { __m: m, __submits: submits });
</script>
<template>
<main class="p-6 grid gap-4"><h1>Critic 3</h1>
<div v-if="s==='arrow'"><Accordion type="single" collapsible>
  <AccordionItem value="1"><AccordionTrigger data-k="t1">One</AccordionTrigger><AccordionContent><RadioGroup v-model="m.p" aria-label="Plan"><RadioGroupItem value="a" data-k="ra" aria-label="A" /><RadioGroupItem value="b" data-k="rb" aria-label="B" /></RadioGroup></AccordionContent></AccordionItem>
  <AccordionItem value="2"><AccordionTrigger data-k="t2">Two</AccordionTrigger><AccordionContent><Accordion type="single" collapsible><AccordionItem value="n"><AccordionTrigger data-k="n1">Nested</AccordionTrigger><AccordionContent>x</AccordionContent></AccordionItem></Accordion></AccordionContent></AccordionItem>
  <AccordionItem value="3"><AccordionTrigger data-k="t3">Three</AccordionTrigger><AccordionContent><p>plain</p></AccordionContent></AccordionItem>
  <AccordionItem value="4"><AccordionTrigger data-k="t4">Four</AccordionTrigger><AccordionContent><RadioGroup v-model="m.p" aria-label="Q"><RadioGroupItem value="a" data-k="rc" aria-label="C" /></RadioGroup></AccordionContent></AccordionItem></Accordion></div>
<div v-else-if="s==='selfclose'"><button id="outside">outside</button>
  <Dialog :modal="q.get('nm') === null"><DialogTrigger data-p="dlg">Dialog</DialogTrigger><DialogContent><DialogTitle>Edit</DialogTitle><button id="one">one</button>
   <Collapsible v-model:open="m.o"><CollapsibleTrigger id="more">More</CollapsibleTrigger><CollapsibleContent><button id="done" @click="m.o=false">Done</button></CollapsibleContent></Collapsible><button v-if="q.get('last') === null" id="two">two</button></DialogContent></Dialog></div>
<div v-else-if="s==='shadow'" class="grid gap-6" style="width:320px;margin-left:200px"><div v-for="c in ['shadow-lg','ring-2 ring-red-500','glass-2 rounded-lg','border border-red-500 bg-red-200 p-4','outline outline-2 outline-red-500']" :key="c"><Collapsible><CollapsibleTrigger>{{ c }}</CollapsibleTrigger><CollapsibleContent :class="c" data-c>text</CollapsibleContent></Collapsible></div></div>
<div v-else-if="s==='scroll'"><div id="sc" style="position:relative;overflow:auto;width:260px;height:200px;padding:24px;display:flex;flex-direction:column;align-items:flex-end"><Collapsible><CollapsibleTrigger>More</CollapsibleTrigger><CollapsibleContent><p style="width:200px;height:400px">text</p></CollapsibleContent></Collapsible></div>
  <div id="sr" dir="rtl" style="position:relative;overflow:auto;width:260px;height:200px;padding:24px"><Collapsible><CollapsibleTrigger>More</CollapsibleTrigger><CollapsibleContent><p>text</p></CollapsibleContent></Collapsible></div>
  <div id="sg" style="overflow:auto;width:260px;height:200px;padding:24px"><Collapsible><CollapsibleTrigger>More</CollapsibleTrigger><CollapsibleContent><p>text</p></CollapsibleContent></Collapsible></div></div>
<form v-else-if="s==='server'" class="grid gap-3 max-w-md" @submit.prevent="send"><Input name="name" v-model="m.name" aria-label="Name" data-p="in" /><Checkbox name="agree" v-model="m.agree" aria-label="Agree" data-p="cb" /><Select name="sel" v-model="m.sel" :required="m.need"><SelectTrigger data-p="sel" aria-label="S"><SelectValue placeholder="Pick" /></SelectTrigger><SelectContent><SelectItem value="a">Apple</SelectItem><SelectItem value="b">Bean</SelectItem></SelectContent></Select><button data-p="submit">Send</button><button type="reset" data-p="reset">Reset</button></form>
<div v-else-if="s==='first'"><Dialog><DialogTrigger data-p="dlg">Dialog</DialogTrigger><DialogContent><DialogTitle>Edit</DialogTitle><ConfiguratorLayer label="Top" :default-open="false"><button id="hid">hidden</button></ConfiguratorLayer><textarea id="ed" aria-label="Editor" @keydown.tab.prevent="m.msg='indent'"></textarea></DialogContent></Dialog></div>
</main></template>
