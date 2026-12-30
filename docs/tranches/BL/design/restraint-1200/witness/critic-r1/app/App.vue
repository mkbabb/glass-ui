<script setup lang="ts">
import { h, ref } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Button } from "@glass/components/button";
import { CommandInput, Command } from "@glass/components/command";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { Toaster, toast, ToastAction } from "@glass/components/toast";
import Folds from "./Folds.vue";
import Rail from "./Rail.vue";
const scene = new URLSearchParams(location.search).get("scene");
const open = ref(false), grow = ref(2);
Object.assign(window, { __open: open, __grow: grow, __toast: () => toast({ title: "Saved", description: "words", duration: 900000, action: h(ToastAction, { altText: "Undo" }, () => "Undo") }) });
</script>
<template>
    <main style="padding: 40px; max-width: 700px">
        <Folds v-if="scene === 'folds'" /><Rail v-else-if="scene === 'rail'" />
        <div v-else-if="scene === 'buttons'" style="display:flex;gap:16px">
            <template v-for="e in ['primary','secondary'] as const" :key="e">
                <Button :emphasis="e" :data-b="`${e} rest`">Menu</Button>
                <Button :emphasis="e" aria-expanded="true" :data-b="`${e} expanded`">Menu</Button>
                <Button :emphasis="e" aria-current="page" :data-b="`${e} current`">Menu</Button>
                <Button :emphasis="e" aria-pressed="true" :data-b="`${e} pressed`">Menu</Button>
            </template>
        </div>
        <Command v-else-if="scene === 'field'"><CommandInput register="field" placeholder="Find" /></Command>
        <Toaster v-else-if="scene === 'toast'" />
        <Collapsible v-else-if="scene === 'edge'" v-model:open="open"><CollapsibleTrigger data-t="trigger">Notes</CollapsibleTrigger>
            <CollapsibleContent data-t="content"><p v-for="k in grow" :key="k" style="margin:0;height:100px">{{ k }}</p>
                <Accordion type="single" collapsible><AccordionItem value="a"><AccordionTrigger data-t="inner">A</AccordionTrigger><AccordionContent data-t="innerc"><p style="height:100px;margin:0">x</p></AccordionContent></AccordionItem></Accordion></CollapsibleContent></Collapsible>
    </main>
</template>
