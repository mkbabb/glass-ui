<script setup lang="ts">
import { defineComponent, h, onMounted, reactive } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { DataTable } from "@glass/components/data-table";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { HandMark } from "@glass/components/handmark";
import { Input } from "@glass/components/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { SheetContent } from "@glass/components/sheet";
import { TextMark } from "@glass/components/text-mark";
// k=1: `:unmount-on-hide="false"`; without it nothing is passed, as on a site that takes the minor and changes nothing.
const q = new URLSearchParams(location.search); const r = q.get("r"), part = q.get("part"), o = q.get("o") ?? "page";
const keep = q.get("k") ? { unmountOnHide: false as const } : {};
const m = reactive<Record<string, any>>({ o: q.get("open") !== null, acc: q.get("open") !== null ? ["1", "2"] : [], one: "x", p: "a", c: false, mounted: 0, name: "x", v: "a" });
const cols = ["Title", "Author", "Year", "Pages", "Publisher"].map((label) => ({ key: label.toLowerCase(), label }));
const books = [{ _id: "1", title: "Middlemarch", author: "George Eliot", year: "1871", pages: "880", publisher: "Blackwood" }];
const submits: any[] = [];
const send = (e: Event) => submits.push(Object.fromEntries(new FormData(e.target as HTMLFormElement)));
Object.assign(window, { __m: m, __submits: submits });
const Counted = defineComponent(() => { onMounted(() => m.mounted++); return () => h("a", { href: "#x", "data-k": "in" }, "inner"); });
/** The part under test, last in whatever holds it, with a control inside that closes it. */
const Region = defineComponent(() => {
  const done = () => h("button", { "data-k": "done", onClick: () => { m.o = false; m.one = undefined; } }, "Done");
  return () => part === "coll" ? h(Collapsible, { ...keep, open: m.o, "onUpdate:open": (v: boolean) => (m.o = v) }, () => [h(CollapsibleTrigger, { "data-k": "t" }, () => "More"), h(CollapsibleContent, {}, done)])
    : part === "acc" ? h(Accordion, { ...keep, type: "single", collapsible: true, modelValue: m.one, "onUpdate:modelValue": (v: any) => (m.one = v) }, () => h(AccordionItem, { value: "x" }, () => [h(AccordionTrigger, { "data-k": "t" }, () => "More"), h(AccordionContent, {}, done)]))
    : part === "bare" ? h(Collapsible, { ...keep, open: m.o }, () => h(CollapsibleContent, {}, done))
    : h(ConfiguratorLayer, { ...keep, label: "More", open: m.o, "onUpdate:open": (v: any) => (m.o = v) }, done);
});
</script>
<template>
<div class="grid gap-4"><button data-k="outside">Outside</button>
<div v-if="r === 'rest'" class="grid gap-4">
  <Collapsible v-bind="keep" v-model:open="m.c" data-p="coll"><CollapsibleTrigger data-k="t1">One</CollapsibleTrigger><CollapsibleContent data-p="collc" class="mt-3 border p-4"><Counted /></CollapsibleContent></Collapsible>
  <Accordion v-bind="keep" type="single" collapsible><AccordionItem value="1"><AccordionTrigger data-k="t2">Two</AccordionTrigger><AccordionContent data-p="accc"><Counted /></AccordionContent></AccordionItem></Accordion>
  <Collapsible v-bind="keep"><CollapsibleTrigger data-k="t3">Three</CollapsibleTrigger><CollapsibleContent force-mount data-p="forcec"><Counted /></CollapsibleContent></Collapsible>
  <ConfiguratorLayer v-bind="keep" label="Four" :default-open="false" data-p="layer"><Counted /></ConfiguratorLayer>
  <button data-k="after">After</button></div>
<form v-else-if="r === 'form'" class="grid gap-4" @submit.prevent="send"><Input name="name" v-model="m.name" aria-label="Name" />
  <Collapsible v-if="part === 'coll'" v-bind="keep"><CollapsibleTrigger>More</CollapsibleTrigger><CollapsibleContent><Input name="note" model-value="kept" aria-label="Note" /><Input name="email" required aria-label="Email" /></CollapsibleContent></Collapsible>
  <Accordion v-else-if="part === 'acc'" v-bind="keep" type="single" collapsible><AccordionItem value="1"><AccordionTrigger>More</AccordionTrigger><AccordionContent><Input name="note" model-value="kept" aria-label="Note" /><Input name="email" required aria-label="Email" /></AccordionContent></AccordionItem></Accordion>
  <ConfiguratorLayer v-else v-bind="keep" label="More" :default-open="false"><Input name="note" model-value="kept" aria-label="Note" /><Input name="email" required aria-label="Email" /></ConfiguratorLayer>
  <button data-k="send">Send</button></form>
<Accordion v-else-if="r === 'arrow'" v-bind="q.get('item') === null ? keep : {}" type="multiple" v-model="m.acc">
  <AccordionItem value="1" v-bind="keep"><AccordionTrigger data-k="t1">One</AccordionTrigger><AccordionContent><RadioGroup v-model="m.p" aria-label="Plan"><RadioGroupItem value="a" data-k="ra" aria-label="A" /><RadioGroupItem value="b" data-k="rb" aria-label="B" /></RadioGroup></AccordionContent></AccordionItem>
  <AccordionItem value="2"><AccordionTrigger data-k="t2">Two</AccordionTrigger><AccordionContent><Accordion v-bind="keep" type="single" collapsible><AccordionItem value="n"><AccordionTrigger data-k="n1">Nested</AccordionTrigger><AccordionContent>x</AccordionContent></AccordionItem></Accordion></AccordionContent></AccordionItem>
  <AccordionItem value="3"><AccordionTrigger data-k="t3">Three</AccordionTrigger><AccordionContent><p>plain</p></AccordionContent></AccordionItem>
  <AccordionItem value="4" v-bind="keep"><AccordionTrigger data-k="t4">Four</AccordionTrigger><AccordionContent><RadioGroup v-model="m.p" aria-label="Q"><RadioGroupItem value="a" data-k="rc" aria-label="C" /></RadioGroup></AccordionContent></AccordionItem></Accordion>
<Accordion v-else-if="r === 'mixed'" type="multiple" :default-value="['1']">
  <AccordionItem value="1"><AccordionTrigger data-k="t1">One</AccordionTrigger><AccordionContent><Collapsible v-bind="keep"><CollapsibleTrigger data-k="ct">Fold</CollapsibleTrigger><CollapsibleContent><RadioGroup v-model="m.p" aria-label="Plan"><RadioGroupItem value="a" data-k="ra" aria-label="A" /></RadioGroup></CollapsibleContent></Collapsible></AccordionContent></AccordionItem>
  <AccordionItem value="2"><AccordionTrigger data-k="t2">Two</AccordionTrigger><AccordionContent>x</AccordionContent></AccordionItem></Accordion>
<template v-else-if="r === 'close'">
  <Dialog v-if="o === 'dialog' || o === 'dialog-free'" :modal="o === 'dialog'"><DialogTrigger data-k="open">Open</DialogTrigger><DialogContent><DialogTitle>Edit</DialogTitle><button data-k="one">one</button><Region /></DialogContent></Dialog>
  <Dialog v-else-if="o === 'sheet'"><DialogTrigger data-k="open">Open</DialogTrigger><SheetContent><DialogTitle>Edit</DialogTitle><button data-k="one">one</button><Region /></SheetContent></Dialog>
  <Popover v-else-if="o === 'popover'" modal><PopoverTrigger data-k="open">Open</PopoverTrigger><PopoverContent aria-label="P"><button data-k="one">one</button><Region /></PopoverContent></Popover>
  <Region v-else /></template>
<DropdownMenu v-else-if="r === 'menu'"><DropdownMenuTrigger data-k="open">Open</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem data-k="i1">One</DropdownMenuItem><Collapsible v-bind="keep"><CollapsibleContent><DropdownMenuItem data-k="hid">Hidden</DropdownMenuItem></CollapsibleContent></Collapsible><DropdownMenuItem data-k="i2">Two</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
<RadioGroup v-else-if="r === 'radio'" v-model="m.p" aria-label="Plan"><RadioGroupItem value="a" data-k="i1" aria-label="A" /><Collapsible v-bind="keep"><CollapsibleContent><RadioGroupItem value="h" data-k="hid" aria-label="H" /></CollapsibleContent></Collapsible><RadioGroupItem value="b" data-k="i2" aria-label="B" /></RadioGroup>
<Command v-else-if="r === 'command'"><CommandInput data-k="ci" placeholder="Find" /><CommandList><CommandItem value="one" data-k="i1">One</CommandItem><Collapsible v-bind="keep"><CollapsibleContent><CommandItem value="hid" data-k="hid">Hidden</CommandItem></CollapsibleContent></Collapsible><CommandItem value="two" data-k="i2">Two</CommandItem></CommandList></Command>
<Select v-else-if="r === 'select'" v-model="m.v"><SelectTrigger data-k="open" aria-label="S"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a" data-k="i1">One</SelectItem><Collapsible v-bind="keep"><CollapsibleContent><SelectItem value="h" data-k="hid">Hidden</SelectItem></CollapsibleContent></Collapsible><SelectItem value="b" data-k="i2">Two</SelectItem></SelectContent></Select>
<ExpandableContainer v-else-if="r === 'expand'"><Collapsible v-bind="keep"><CollapsibleContent><button data-k="hid">hidden</button></CollapsibleContent></Collapsible><button data-k="i1">one</button></ExpandableContainer>
<Dialog v-else-if="r === 'first'"><DialogTrigger data-k="open">Open</DialogTrigger><DialogContent><Collapsible v-bind="keep"><CollapsibleContent><button data-k="hid">hidden</button></CollapsibleContent></Collapsible><DialogTitle>Edit</DialogTitle><Input data-k="i1" aria-label="One" /></DialogContent></Dialog>
<div v-else-if="r === 'marks'" style="width: 320px"><Collapsible v-bind="keep"><CollapsibleTrigger data-k="t1">Marks</CollapsibleTrigger><CollapsibleContent><p>Some <HandMark data-p="hand">words under a hand that run past the end of one line</HandMark> and <TextMark data-p="text">more words with a rule beneath them</TextMark></p></CollapsibleContent></Collapsible></div>
<div v-else-if="r === 'table'" style="width: 330px"><Collapsible v-bind="keep"><CollapsibleTrigger data-k="t1">Table</CollapsibleTrigger><CollapsibleContent><DataTable data-p="table" :columns="cols" :rows="books" row-key="_id" fit /></CollapsibleContent></Collapsible></div>
</div>
</template>
