<script setup lang="ts">
import { ref } from "vue";
import { Accordion, AccordionContent, AccordionTrigger, AccordionItem } from "@glass/components/accordion";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { ConfiguratorLayer } from "@glass/components/configurator";
const acc = ref("a"); const many = ref<string[]>([]); const coll = ref(false); const forced = ref(false); const cfg = ref(false); const lazy = ref(false); const outer = ref(true); const inner = ref(false); const held = false;
Object.assign(window, { __state: () => ({ acc: acc.value, many: [...many.value], coll: coll.value, forced: forced.value, cfg: cfg.value, lazy: lazy.value, outer: outer.value, inner: inner.value }) });
</script>
<template>
    <Accordion :unmount-on-hide="false" v-model="acc" type="single" collapsible data-probe="acc">
        <AccordionItem value="a"><AccordionTrigger>First</AccordionTrigger><AccordionContent>granite ledger</AccordionContent></AccordionItem>
        <AccordionItem value="b"><AccordionTrigger>Second</AccordionTrigger><AccordionContent><p id="deep">quartzite borealis</p><button>Inner</button></AccordionContent></AccordionItem>
    </Accordion>
    <Accordion :unmount-on-hide="false" v-model="many" type="multiple" data-probe="many">
        <AccordionItem value="m1"><AccordionTrigger>Many</AccordionTrigger><AccordionContent class="p-6">saffron orchard</AccordionContent></AccordionItem>
    </Accordion>
    <div class="flex flex-col gap-4" data-probe="collgap">
        <Collapsible :unmount-on-hide="false" v-model:open="coll" class="flex flex-col gap-4" data-probe="coll"><CollapsibleTrigger data-probe="collt">Methods</CollapsibleTrigger><CollapsibleContent data-probe="collc" class="grid gap-2 mt-3 border p-4">pelican marmalade<a href="#x">link</a></CollapsibleContent></Collapsible>
    </div>
    <Collapsible :unmount-on-hide="false" v-model:open="forced" data-probe="forced"><CollapsibleTrigger data-probe="forcedt">Sources</CollapsibleTrigger><CollapsibleContent force-mount data-probe="forcedc" class="p-4">cobalt lantern</CollapsibleContent></Collapsible>
    <Collapsible v-model:open="lazy" unmount-on-hide data-probe="lazy"><CollapsibleTrigger>Heavy</CollapsibleTrigger><CollapsibleContent data-probe="lazyc">walrus tangerine</CollapsibleContent></Collapsible>
    <ConfiguratorLayer :unmount-on-hide="false" v-model:open="cfg" label="Field" data-probe="cfg"><p>Diffusion radius</p><button>Knob</button></ConfiguratorLayer>
    <Collapsible :unmount-on-hide="false" v-model:open="outer" data-probe="outer"><CollapsibleTrigger>Outer</CollapsibleTrigger><CollapsibleContent data-probe="outerc">holder<Collapsible :unmount-on-hide="false" v-model:open="inner"><CollapsibleTrigger>Inner fold</CollapsibleTrigger><CollapsibleContent>maroon thicket</CollapsibleContent></Collapsible></CollapsibleContent></Collapsible>
    <Collapsible :unmount-on-hide="false" disabled data-probe="dis"><CollapsibleTrigger>Shut</CollapsibleTrigger><CollapsibleContent data-probe="disc">ochre pendulum</CollapsibleContent></Collapsible>
    <Collapsible :unmount-on-hide="false" :open="held" data-probe="held"><CollapsibleTrigger>Held</CollapsibleTrigger><CollapsibleContent data-probe="heldc">violet anchor</CollapsibleContent></Collapsible>
    <button data-probe="after">After</button>
</template>
