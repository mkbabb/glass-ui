<script setup lang="ts">
import { ref, defineAsyncComponent } from "vue";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { Accordion, AccordionContent, AccordionItem } from "@glass/components/accordion";
import Inner from "./Inner.vue"; import Mid from "./Mid.vue"; import Holder from "./Holder.vue";
const show = ref(false); defineExpose({ show });
const Late = defineAsyncComponent(() => import("./Inner.vue"));
</script>
<template>
  <section>
    <Collapsible default-open><CollapsibleContent class="a">a</CollapsibleContent></Collapsible>
    <Collapsible default-open><Inner class="b">b</Inner></Collapsible>
    <Collapsible default-open><Mid :show="show" class="c" /></Collapsible>
    <Holder><Collapsible default-open><CollapsibleContent class="d">d</CollapsibleContent></Collapsible></Holder>
    <Collapsible default-open><KeepAlive><Inner v-if="show" class="e">e</Inner></KeepAlive></Collapsible>
    <Collapsible default-open><Transition><Inner v-if="show" class="f">f</Inner></Transition></Collapsible>
    <Collapsible default-open><Suspense><Late class="g">g</Late></Suspense></Collapsible>
    <Collapsible default-open><Late class="g2">g</Late></Collapsible>
    <Accordion type="single" default-value="a"><AccordionItem value="a"><AccordionContent class="h">h</AccordionContent></AccordionItem></Accordion>
    <Collapsible as-child default-open><CollapsibleContent class="i">i</CollapsibleContent></Collapsible>
  </section>
</template>
<style scoped>.a,.b,.c,.d,.e,.f,.g,.h { padding: 1px; }</style>
