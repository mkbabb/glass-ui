<script setup lang="ts">
import { ref } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
const open = ref(true), debug = ref(false), old = new URLSearchParams(location.search).get("capped") === "old";
(window as unknown as Record<string, unknown>).__debug = debug;
</script>
<template>
    <!-- sci-report ToolBody.vue:745 -->
    <Collapsible v-model:open="open"><CollapsibleTrigger>Files</CollapsibleTrigger>
        <CollapsibleContent class="files" data-t="files"><p style="margin:0;height:20px">one</p><p style="margin:0;height:20px">two</p></CollapsibleContent></Collapsible>
    <!-- atlas SelectionSetPane.vue:454 -->
    <Collapsible v-model:open="open"><CollapsibleTrigger>Set</CollapsibleTrigger><CollapsibleContent class="pad">words</CollapsibleContent></Collapsible>
    <!-- fourier ContourSettings.vue:403 -->
    <Collapsible v-model:open="open"><CollapsibleTrigger>Advanced</CollapsibleTrigger><CollapsibleContent class="cut"><p style="margin:0;height:60px">one</p></CollapsibleContent></Collapsible>
    <!-- value.js GradientEasingEditor.vue:302 -->
    <Accordion type="single" default-value="a"><AccordionItem value="a"><AccordionTrigger>Row</AccordionTrigger><AccordionContent class="easing flex flex-col gap-2.5">words</AccordionContent></AccordionItem></Accordion>
    <!-- value.js PointerDebugOverlay.vue:7, :22, :155 and :185 as its letter leaves them, and as they stand (`?capped=old`) -->
    <Collapsible v-model:open="debug" :class="['overlay', old && 'old', { collapsed: !debug }]" data-t="overlay"><CollapsibleTrigger data-t="debug" style="height:20px">Debug</CollapsibleTrigger>
        <CollapsibleContent class="debug-body" :style="old ? 'flex: 1; min-height: 0' : undefined"><div class="scroll" data-t="scroll"><p v-for="i in 30" :key="i" style="margin:0;height:20px">{{ i }}</p></div><div data-t="actions" style="height:24px;flex-shrink:0">actions</div></CollapsibleContent></Collapsible>
</template>
<style scoped>
.files { display: grid; gap: 12px; padding: 10px; }
.pad { padding: 0 1.6px 8px; }
.cut { overflow: hidden; }
.easing { padding-inline: 14px; padding-block-end: 14px; }
.overlay { width: 280px; display: flex; flex-direction: column; overflow: hidden; }
.debug-body { display: flex; flex-direction: column; max-height: 180px; }
.old.overlay { max-height: 200px; }
.old.collapsed { max-height: none; }
.old .debug-body { align-self: stretch; min-height: 0; max-height: none; }
.scroll { flex: 1; min-height: 0; overflow-y: auto; }
</style>
