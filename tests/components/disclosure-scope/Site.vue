<script setup lang="ts">
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@glass/components/accordion";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@glass/components/collapsible";
import Slotted from "./Slotted.vue";
import Wrapper from "./Wrapper.vue";
</script>

<template>
    <div class="site">
        <Collapsible default-open>
            <CollapsibleTrigger>One</CollapsibleTrigger>
            <CollapsibleContent class="files">words</CollapsibleContent>
        </Collapsible>
        <Collapsible default-open>
            <CollapsibleTrigger>Two</CollapsibleTrigger>
            <Wrapper class="wrapped">words</Wrapper>
        </Collapsible>
        <Collapsible default-open>
            <Slotted><CollapsibleContent class="held">words</CollapsibleContent></Slotted>
        </Collapsible>
        <Accordion type="single" default-value="a">
            <AccordionItem value="a">
                <AccordionTrigger>Three</AccordionTrigger>
                <AccordionContent class="row">words</AccordionContent>
            </AccordionItem>
        </Accordion>
    </div>
</template>

<style scoped>
.files,
.wrapped,
.row {
    padding: 1px;
}
</style>
