<script setup lang="ts">
// Round 2's runtime-flip page: every surface the round-1 critic found stepping under a
// flip of `data-glass="opaque"`, beside the rungs. A pill SegmentedTabs (its track and
// indicator), the search bar's plate, the primary Button (deep) and a secondary one, a
// veil Card and a bare veil plate, the Configurator's aside, the pager's plate, an
// ExpandableContainer's trigger, the liquid fill, a Card and a resting rung. One overlay
// open at a time by `which`: `sheet` (the strong scrim's halo) or `dialog` (a modal, whose
// focus veil the switch takes away). Part 3: `dialog-live`, a modal the probe opens and
// closes by `window.__open(true | false)`, so the switch can be flipped while it moves.
import { ref } from "vue";
import { Card } from "@glass/components/card";
import { Button } from "@glass/components/button";
import { SegmentedTabs } from "@glass/components/tabs";
import { PagerDots } from "@glass/components/pager-dots";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const props = defineProps<{ which?: string }>();
const tab = ref("b");
const three = [
    { value: "a", label: "Day" },
    { value: "b", label: "Week" },
    { value: "c", label: "Month" },
];
const page = ref(1);
const live = ref(false);
if (typeof window !== "undefined") (window as unknown as { __open: (v: boolean) => void }).__open = (v) => (live.value = v);
</script>

<template>
    <div class="grid gap-4" style="grid-template-columns: repeat(2, minmax(0, 18rem))">
        <SegmentedTabs v-model="tab" :options="three" aria-label="Range" data-cell="tabs" />
        <div class="input-bar" data-cell="input-bar"><span>Search</span></div>
        <div><Button emphasis="primary" data-cell="button-primary">Primary</Button> <Button data-cell="button-secondary">Secondary</Button></div>
        <Card surface="veil" data-cell="card-veil"><div style="padding: 12px">Veil card</div></Card>
        <div data-surface="veil" data-cell="veil-plate" style="padding: 12px">Veil plate</div>
        <div class="configurator" style="display: block; position: relative"><aside class="configurator-aside" data-cell="configurator-aside" style="padding: 12px">Aside</aside></div>
        <PagerDots v-model:active="page" :count="4" aria-label="Pages" data-cell="pager" />
        <ExpandableContainer data-cell="expandable"><div style="padding: 12px">Panel</div></ExpandableContainer>
        <div class="glass-liquid-fill" data-cell="liquid-fill" style="block-size: 24px; inline-size: 12rem" />
        <Card data-cell="card"><div style="padding: 12px">Card</div></Card>
        <div class="glass-resting" data-cell="rung-resting" style="padding: 12px">Resting rung</div>
    </div>
    <div style="margin-block-start: 16px">
        <Dialog v-if="props.which === 'dialog'" :default-open="true">
            <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
            <DialogContent>
                <DialogTitle>Dialog</DialogTitle>
                <DialogDescription>A modal glass dialog.</DialogDescription>
            </DialogContent>
        </Dialog>
        <Dialog v-if="props.which === 'dialog-live'" v-model:open="live">
            <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
            <DialogContent>
                <DialogTitle>Dialog</DialogTitle>
                <DialogDescription>A modal glass dialog the probe opens and closes.</DialogDescription>
            </DialogContent>
        </Dialog>
        <Dialog v-if="props.which === 'sheet'" :default-open="true">
            <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
            <SheetContent side="right" scrim="strong">
                <DialogTitle>Sheet</DialogTitle>
                <DialogDescription>A strong-scrim sheet.</DialogDescription>
            </SheetContent>
        </Dialog>
    </div>
</template>
