<script setup lang="ts">
import { computed, reactive } from "vue";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { Accordion, AccordionContent, AccordionTrigger, AccordionItem } from "@glass/components/accordion";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Input } from "@glass/components/input";
import { Switch } from "@glass/components/switch";
import { Checkbox } from "@glass/components/checkbox";
import { NumberField, NumberFieldInput } from "@glass/components/number-field";
import { SegmentedTabs } from "@glass/components/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Slider } from "@glass/components/slider";
import { TypewriterText } from "@glass/components/typewriter";
const s = new URLSearchParams(location.search).get("s");
const m = reactive<Record<string, any>>({ need: true, on: false, agree: false, name: "", sel: undefined, tab: "b", o: false, a: undefined, b: undefined, cfg: false, dlg: false, vol: [50], hit: 0, c: "us", r: "NC" });
const submits: any[] = [];
const send = (e: Event) => submits.push(Object.fromEntries(new FormData(e.target as HTMLFormElement)));
Object.assign(window, { __m: m, __submits: submits });
const opts = [{ label: "Alpha", value: "a" }, { label: "Beta long", value: "b" }, { label: "Gamma", value: "c" }];
</script>
<template>
<main class="p-6 grid gap-4"><h1>Critic 2</h1>
<div v-if="s==='trap'"><button id="outside">outside</button>
  <Dialog><DialogTrigger data-p="dlg">Dialog</DialogTrigger><DialogContent><DialogTitle>Edit</DialogTitle><button id="one">one</button><button id="two">two</button>
    <Collapsible v-model:open="m.o"><CollapsibleTrigger id="three">Advanced</CollapsibleTrigger><CollapsibleContent><button id="hid">hidden</button></CollapsibleContent></Collapsible></DialogContent></Dialog>
  <Dialog><DialogTrigger data-p="sheet">Sheet</DialogTrigger><SheetContent><DialogTitle>Edit</DialogTitle><button id="one">one</button>
    <Accordion type="single" collapsible><AccordionItem value="x"><AccordionTrigger id="three">Advanced</AccordionTrigger><AccordionContent><button id="hid">hidden</button></AccordionContent></AccordionItem></Accordion></SheetContent></Dialog>
  <Popover modal><PopoverTrigger data-p="pop">Popover</PopoverTrigger><PopoverContent aria-label="P"><button id="one">one</button>
    <Collapsible><CollapsibleTrigger id="three">Advanced</CollapsibleTrigger><CollapsibleContent><button id="hid">hidden</button></CollapsibleContent></Collapsible></PopoverContent></Popover>
</div>
<form v-else-if="s==='stale'" class="grid gap-3 max-w-md" @submit.prevent="send">
  <Switch name="on" v-model="m.on" :required="m.need" aria-label="On" data-p="sw" />
  <Checkbox name="agree" v-model="m.agree" :required="m.need" aria-label="Agree" data-p="cb" />
  <Select name="sel" v-model="m.sel" :required="m.need"><SelectTrigger data-p="sel" aria-label="S"><SelectValue placeholder="Pick" /></SelectTrigger><SelectContent><SelectItem value="a">Apple</SelectItem></SelectContent></Select>
  <Input name="name" v-model="m.name" :required="m.need" aria-label="Name" data-p="in" />
  <button data-p="submit">Send</button></form>
<div v-else-if="s==='width'" style="width:260px"><p>Side</p><Collapsible v-model:open="m.o" data-p="coll"><CollapsibleTrigger data-p="t">More</CollapsibleTrigger><CollapsibleContent data-p="c"><SegmentedTabs v-model="m.tab" :options="opts" aria-label="Tabs" data-p="tabs" /></CollapsibleContent></Collapsible></div>
<div v-else-if="s==='nest'"><div style="height:1400px">top</div><Collapsible v-model:open="m.a"><CollapsibleTrigger>A</CollapsibleTrigger><CollapsibleContent><p v-for="i in 40" :key="i">outer {{ i }}</p><Accordion type="single" collapsible v-model="m.b"><AccordionItem value="q"><AccordionTrigger>Q</AccordionTrigger><AccordionContent><p v-for="i in 40" :key="i">inner {{ i }}</p><p id="needle">quartzite borealis</p><p v-for="i in 40" :key="'b'+i">tail {{ i }}</p></AccordionContent></AccordionItem></Accordion></CollapsibleContent></Collapsible><div style="height:1400px">bottom</div></div>
<form v-else-if="s==='nestreq'" @submit.prevent="send"><Collapsible v-model:open="m.a"><CollapsibleTrigger>A</CollapsibleTrigger><CollapsibleContent><ConfiguratorLayer v-model:open="m.cfg" label="In"><Input name="e" required v-model="m.name" aria-label="E" data-p="in" /></ConfiguratorLayer></CollapsibleContent></Collapsible><button data-p="submit">Send</button></form>
<div v-else-if="s==='tw'" class="grid gap-2"><div style="width:300px" class="text-h3"><TypewriterText text="A phrase that wraps over more than one line in a narrow box" data-p="tw" /></div><h2 class="text-h2" data-p="tw2w"><TypewriterText :words="[{text:'Fast'},{text:'A much longer second phrase'}]" data-p="tw2" /></h2></div>
<form v-else-if="s==='num'" @submit.prevent="send"><NumberField v-model="m.n" name="n" aria-label="N"><NumberFieldInput data-p="n" /></NumberField><Checkbox name="u" default-value aria-label="U" data-p="u" /><Switch name="w" :model-value="false" aria-label="W" data-p="w" /><button type="reset" data-p="reset">Reset</button></form>
<div v-else-if="s==='near'" class="grid gap-1" style="width:300px"><button data-p="above" class="block h-5">Above</button><Slider size="sm" v-model="m.vol" aria-label="V" data-p="sl" /><button data-p="below" class="block h-5" @click="m.hit++">Below</button></div>
<div v-else-if="s==='item'"><Accordion type="multiple" unmount-on-hide><AccordionItem value="p"><AccordionTrigger>P</AccordionTrigger><AccordionContent>pear</AccordionContent></AccordionItem><AccordionItem value="q" :unmount-on-hide="false"><AccordionTrigger>Q</AccordionTrigger><AccordionContent>quince</AccordionContent></AccordionItem></Accordion></div>
<form v-else-if="s==='dep'"><Select name="c" :model-value="m.c" @update:model-value="(v:any)=>{m.c=v;m.r=''}"><SelectTrigger data-p="c" aria-label="C"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="us">US</SelectItem><SelectItem value="uk">UK</SelectItem></SelectContent></Select><Input name="r" v-model="m.r" aria-label="Region" data-p="r" /><button type="reset" data-p="reset">Reset</button></form>
</main></template>
