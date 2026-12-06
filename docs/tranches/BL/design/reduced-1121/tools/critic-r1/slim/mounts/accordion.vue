<script setup lang="ts">
// An Accordion item opened and closed by the probe, with a line under it ([data-under]).
import { ref } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
const value = ref<string>("");
window.__m = { open: () => (value.value = "a"), close: () => (value.value = "") };
</script>

<template>
    <div class="m-page m-narrow" data-ready>
        <Accordion v-model="value" type="single" collapsible>
            <AccordionItem value="a">
                <AccordionTrigger>When will my order arrive?</AccordionTrigger>
                <AccordionContent>In three to five working days, by post or courier.</AccordionContent>
            </AccordionItem>
        </Accordion>
        <p data-under>The line under the accordion.</p>
    </div>
</template>
