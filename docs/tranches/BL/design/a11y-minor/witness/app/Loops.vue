<script setup lang="ts">
import { reactive } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Button } from "@glass/components/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { Input } from "@glass/components/input";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { SheetContent } from "@glass/components/sheet";
const o = new URLSearchParams(location.search).get("o") ?? "";
const m = reactive<Record<string, any>>({ o: false, acc: undefined, up: false });
Object.assign(window, { __m: m });
const modal = !o.endsWith("-free");
</script>
<template>
<div class="grid gap-4"><button data-k="outside">Outside</button>
<Dialog v-if="o === 'layer'"><DialogTrigger data-p="open">Open</DialogTrigger><DialogContent><DialogTitle>Edit</DialogTitle><button data-k="one">one</button>
  <ConfiguratorLayer :unmount-on-hide="false" v-model:open="m.o" label="Layer"><button data-k="hid">hidden</button></ConfiguratorLayer></DialogContent></Dialog>
<Dialog v-else-if="o === 'chart'"><DialogTrigger data-p="open">Open</DialogTrigger><DialogContent><DialogTitle>Chart</DialogTitle><button data-k="one">one</button><svg width="80" height="40" role="group" aria-label="Chart"><rect data-k="last" tabindex="0" role="img" aria-label="Bar" width="30" height="30" /></svg></DialogContent></Dialog>
<Dialog v-else-if="o.startsWith('dialog')" :modal="modal"><DialogTrigger data-p="open">Open</DialogTrigger><DialogContent><DialogTitle>Edit</DialogTitle><button data-k="one">one</button><Input data-k="two" aria-label="Two" />
  <Collapsible :unmount-on-hide="false" v-model:open="m.o"><CollapsibleTrigger data-k="last">Advanced</CollapsibleTrigger><CollapsibleContent><button data-k="hid">hidden</button><p id="needle">quartzite borealis</p></CollapsibleContent></Collapsible></DialogContent></Dialog>
<Dialog v-else-if="o.startsWith('sheet')" :modal="modal"><DialogTrigger data-p="open">Open</DialogTrigger><SheetContent><DialogTitle>Filters</DialogTitle><button data-k="one">one</button><Input data-k="two" aria-label="Two" />
  <Accordion :unmount-on-hide="false" type="single" collapsible v-model="m.acc"><AccordionItem value="x"><AccordionTrigger data-k="last">Advanced</AccordionTrigger><AccordionContent><Input data-k="hid" aria-label="Hidden" /><p id="needle">quartzite borealis</p></AccordionContent></AccordionItem></Accordion></SheetContent></Dialog>
<Popover v-else-if="o.startsWith('popover')" :modal="modal"><PopoverTrigger data-p="open">Open</PopoverTrigger><PopoverContent aria-label="P">
  <Collapsible :unmount-on-hide="false" v-model:open="m.up"><CollapsibleContent><Input data-k="hidup" aria-label="Up" /></CollapsibleContent><CollapsibleTrigger data-k="first">Above</CollapsibleTrigger></Collapsible><button data-k="one">one</button>
  <Collapsible :unmount-on-hide="false" v-model:open="m.o"><CollapsibleTrigger data-k="last">Advanced</CollapsibleTrigger><CollapsibleContent><button data-k="hid">hidden</button><p id="needle">quartzite borealis</p></CollapsibleContent></Collapsible></PopoverContent></Popover>
<ExpandableContainer v-else-if="o === 'expand'"><div class="p-6"><button data-k="one">one</button>
  <Collapsible :unmount-on-hide="false" v-model:open="m.o"><CollapsibleTrigger data-k="last">Advanced</CollapsibleTrigger><CollapsibleContent><button data-k="hid">hidden</button><p id="needle">quartzite borealis</p></CollapsibleContent></Collapsible></div></ExpandableContainer>
</div>
</template>
