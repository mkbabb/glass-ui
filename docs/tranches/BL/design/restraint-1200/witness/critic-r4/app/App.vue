<script setup lang="ts">
import { ref } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Button } from "@glass/components/button";
import { Chip } from "@glass/components/chip";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import Folds from "./Folds.vue";
import Rail from "./Rail.vue";
import Ha from "./Ha.vue";
import Masks from "./Masks.vue";
import Attack from "./Attack.vue";
import { h } from "vue";
import { Command, CommandInput } from "@glass/components/command";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Toaster, toast, ToastAction } from "@glass/components/toast";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
const scene = new URLSearchParams(location.search).get("scene") ?? "accordion";
const rows = Array.from({ length: 20 }, (_, i) => i);
const open = ref(false);
const shown = ref(true);
const on = ref(["a"]);
(window as unknown as Record<string, unknown>).__open = open;
(window as unknown as Record<string, unknown>).__shown = shown;
(window as unknown as Record<string, unknown>).__toast = () => toast({ title: "Saved", description: "words", duration: 900000, action: h(ToastAction, { altText: "Undo" }, () => "Undo") });
const MARKS = [["rest", {}], ["on", { "aria-pressed": "true" }], ["current", { "aria-current": "page" }], ["open", { "aria-expanded": "true" }]] as const;
const TONES = ["", "#c0392b", "#2e86de", "#27ae60", "#f1c40f", "#111111", "#fafafa"];
</script>

<template>
    <main :style="`padding: 24px; max-width: ${scene === 'masks' ? 1150 : 640}px`">
        <Accordion v-if="scene === 'accordion'" type="multiple" data-t="accordion">
            <AccordionItem v-for="i in rows" :key="i" :value="`r${i}`">
                <AccordionTrigger>Row {{ i }}</AccordionTrigger>
                <AccordionContent><p v-for="k in 4" :key="k" style="margin: 0 0 8px">Row {{ i }}, line {{ k }}: the words of a section that runs to a line or two on a narrow page and one on a wide one.</p></AccordionContent>
            </AccordionItem>
        </Accordion>
        <div v-else-if="scene === 'one'" v-show="shown">
            <Collapsible v-model:open="open" style="--collapsible-gap: 12px">
                <CollapsibleTrigger data-t="trigger">Notes</CollapsibleTrigger>
                <CollapsibleContent class="grid grid-cols-2 gap-4 p-4 [grid-area:detail]" data-t="content" data-own="1"><div v-for="k in 12" :key="k" style="height: 40px; background: color-mix(in oklab, var(--foreground) 12%, transparent)">{{ k }}</div></CollapsibleContent>
            </Collapsible>
            <p data-t="after">After</p>
        </div>
        <Collapsible v-else-if="scene === 'kept'" v-model:open="open" :unmount-on-hide="false">
            <CollapsibleTrigger data-t="trigger">Notes</CollapsibleTrigger>
            <CollapsibleContent data-t="content"><p>pelican <button data-t="inside">Inside</button></p></CollapsibleContent>
        </Collapsible>
        <Collapsible v-else-if="scene === 'forced'" v-model:open="open">
            <CollapsibleTrigger data-t="trigger">Notes</CollapsibleTrigger>
            <CollapsibleContent force-mount data-t="content"><p>pelican <button data-t="inside">Inside</button></p></CollapsibleContent>
        </Collapsible>
        <ConfiguratorLayer v-else-if="scene === 'layer'" v-model:open="open" label="Light" data-t="layer"><div v-for="k in 6" :key="k" style="height: 32px">Row {{ k }}</div></ConfiguratorLayer>
        <Folds v-else-if="scene === 'folds'" />
        <Rail v-else-if="scene === 'rail'" />
        <Ha v-else-if="scene === 'ha'" />
        <Masks v-else-if="scene === 'masks'" />
        <Attack v-else-if="scene === 'attack'" />
        <div v-else-if="scene === 'marks'" class="grid grid-cols-4 gap-4">
            <template v-for="e in ['primary', 'secondary'] as const" :key="e"><template v-for="t in ['neutral', 'destructive'] as const" :key="t"><Button v-for="[m, a] in MARKS" :key="m" :emphasis="e" :tone="t" v-bind="a" :data-b="`${e} ${t} ${m}`">Menu</Button></template></template>
        </div>
        <div v-else-if="scene === 'field'"><Command><CommandInput placeholder="Find" /></Command>
            <Select><SelectTrigger style="margin-top: 200px"><SelectValue placeholder="Pick" /></SelectTrigger><SelectContent><SelectItem v-for="i in 60" :key="i" :value="`v${i}`">Option {{ i }}</SelectItem></SelectContent></Select></div>
        <Toaster v-else-if="scene === 'toast'" />
        <div v-else class="flex flex-wrap gap-3">
            <Button v-for="t in ['neutral', 'destructive'] as const" :key="t" :tone="t" emphasis="primary" aria-pressed="true" :data-i="`on ${t}`">On</Button>
            <Chip v-for="t in TONES" :key="t" selectable :tone="t || undefined" :data-i="`chip ${t}`">Chip</Chip>
            <Chip v-for="t in TONES" :key="`o${t}`" selectable default-value :tone="t || undefined" :data-i="`chip on ${t}`">Chip</Chip>
            <Chip action data-i="chip action">Chip</Chip>
            <ToggleGroup v-model="on" type="multiple"><ToggleGroupItem v-for="(t, i) in TONES" :key="t" :value="i % 2 ? 'a' : 'b'" :style="t ? { '--toggle-tint': t } : undefined" :data-i="`toggle ${i % 2 ? 'on' : 'off'} ${t}`">Item</ToggleGroupItem></ToggleGroup>
            <DarkModeToggle />
        </div>
    </main>
</template>
