<script setup lang="ts">
import { KeepAlive, nextTick, ref } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { Button } from "@glass/components/button";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
const w = window as unknown as Record<string, unknown>;
const tab = ref("a"), inner = ref(false), flex = ref(true), pad = ref(true), nest = ref(true), abs = ref(false), kept = ref(false), forced = ref(false), rail = ref(true), dlg = ref(false), dcol = ref(false), single = ref("x"), extra = ref(2), dis = ref(false);
Object.assign(w, { __s: { tab, inner, flex, pad, nest, abs, kept, forced, rail, dlg, dcol, single, extra, dis }, __tick: nextTick });
</script>
<template>
    <section data-c="flex" style="display:flex; gap: 10px; width: 500px">
        <Collapsible v-model:open="flex" style="display:flex; flex-direction: column; height: 300px"><CollapsibleTrigger>t</CollapsibleTrigger><CollapsibleContent data-r="flex" style="flex: 1; min-height: 0"><p style="margin:0;height:80px">body</p></CollapsibleContent></Collapsible>
    </section>
    <section data-c="margin"><Collapsible v-model:open="pad"><CollapsibleTrigger>t</CollapsibleTrigger><CollapsibleContent data-r="margin" class="mt-4 mb-4"><p style="height:80px">body with its own margins</p></CollapsibleContent></Collapsible><p data-after="margin">after</p></section>
    <section data-c="style"><Collapsible v-model:open="pad"><CollapsibleTrigger>t</CollapsibleTrigger><CollapsibleContent data-r="style" style="margin-top: 16px; padding: 12px; border: 1px solid"><p style="margin:0;height:80px">style on the region</p></CollapsibleContent></Collapsible><p data-after="style">after</p></section>
    <section data-c="wide" style="width: 200px"><Collapsible v-model:open="pad"><CollapsibleTrigger>t</CollapsibleTrigger><CollapsibleContent data-r="wide"><div style="width: 400px; height: 40px">wide</div></CollapsibleContent></Collapsible></section>
    <section data-c="nest"><Collapsible v-model:open="nest"><CollapsibleTrigger>t</CollapsibleTrigger><CollapsibleContent data-r="nest"><Collapsible v-model:open="inner"><CollapsibleTrigger>t2</CollapsibleTrigger><CollapsibleContent data-r="inner"><p v-for="i in extra" :key="i" style="margin:0;height:60px">{{ i }}</p></CollapsibleContent></Collapsible></CollapsibleContent></Collapsible></section>
    <section data-c="kept"><Collapsible v-model:open="kept" :unmount-on-hide="false" :disabled="dis"><CollapsibleTrigger>t</CollapsibleTrigger><CollapsibleContent data-r="kept"><p style="height:60px;margin:0">kept <input required /></p></CollapsibleContent></Collapsible></section>
    <section data-c="forced"><Collapsible v-model:open="forced"><CollapsibleTrigger>t</CollapsibleTrigger><CollapsibleContent force-mount data-r="forced"><p style="height:60px;margin:0">forced</p></CollapsibleContent></Collapsible></section>
    <section data-c="single"><Accordion v-model="single" type="single" collapsible><AccordionItem v-for="k in ['x','y']" :key="k" :value="k"><AccordionTrigger :data-tr="k">T{{ k }}</AccordionTrigger><AccordionContent :data-r="`acc-${k}`"><p style="height:100px;margin:0">{{ k }}</p></AccordionContent></AccordionItem></Accordion><p data-after="single">after</p></section>
    <section data-c="rail" style="height: 400px; display:flex; flex-direction: column"><ConfiguratorLayer v-model:open="rail" class="rf" label="L" data-r="rail" body-class="flex grow flex-col"><div style="flex:1 0 auto;min-height:60px">fig</div></ConfiguratorLayer></section>
    <component :is="'style'">.rf{flex:1 0 auto;display:flex;flex-direction:column}.rf>[role=region][data-state=open]{flex:1 0 auto}.rf>[role=region]>div{display:flex;flex-direction:column}</component>
    <Dialog v-model:open="dlg"><DialogContent><DialogTitle>D</DialogTitle><Collapsible v-model:open="dcol"><CollapsibleTrigger>t</CollapsibleTrigger><CollapsibleContent data-r="dcol"><p style="height:80px;margin:0">in a dialog</p></CollapsibleContent></Collapsible></DialogContent></Dialog>
    <KeepAlive><Collapsible v-if="tab === 'a'" v-model:open="abs"><CollapsibleTrigger>t</CollapsibleTrigger><CollapsibleContent data-r="ka"><p style="height:80px;margin:0">kept alive</p></CollapsibleContent></Collapsible></KeepAlive>
</template>
