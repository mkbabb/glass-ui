<script setup lang="ts">
// The round-2 critic's page. which=dialog: a modal glass Dialog open from the start (the
// default motion, so its spring drives the scrim and the veil). which=sheet: a strong-scrim
// glass Sheet open from the start (its edge halo). which=page: a Button whose
// label wraps in a narrow box, a vertical SegmentedTabs, and two boxes marked
// data-latch="out" by hand, one with a button that carries pointer-events: auto !important
// in its style attribute and one with a plain button.
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { SegmentedTabs } from "@glass/components/tabs";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const props = defineProps<{ which?: string }>();
const tab = ref("b");
const three = [
    { value: "a", label: "Day" },
    { value: "b", label: "Week" },
    { value: "c", label: "Month" },
];
</script>

<template>
    <div v-if="props.which !== 'dialog' && props.which !== 'sheet'" style="display: grid; gap: 16px; grid-template-columns: 7rem 10rem 12rem 12rem">
        <div style="inline-size: 7rem"><Button data-cell="wrapped">Save these settings now</Button></div>
        <SegmentedTabs v-model="tab" :options="three" orientation="vertical" aria-label="Range" data-cell="vstrip" />
        <div data-latch="out" data-cell="out-important" style="padding: 12px; opacity: 1">
            <button type="button" data-cell="btn-important" style="pointer-events: auto !important; inline-size: 8rem; block-size: 40px">Important</button>
        </div>
        <div data-latch="out" data-cell="out-plain" style="padding: 12px; opacity: 1">
            <button type="button" data-cell="btn-plain" style="pointer-events: auto; inline-size: 8rem; block-size: 40px">Plain</button>
        </div>
    </div>
    <Dialog v-else-if="props.which === 'sheet'" :default-open="true">
        <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
        <SheetContent side="right" scrim="strong">
            <DialogTitle>Sheet</DialogTitle>
            <DialogDescription>A strong-scrim sheet.</DialogDescription>
        </SheetContent>
    </Dialog>
    <Dialog v-else :default-open="true">
        <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
        <DialogContent>
            <DialogTitle>Dialog</DialogTitle>
            <DialogDescription>A modal glass dialog.</DialogDescription>
        </DialogContent>
    </Dialog>
</template>
