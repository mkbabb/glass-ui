<script setup lang="ts">
// One witness cell per load: ?cell=<name>. The probe (../witness.mjs) reads each cell
// from outside; this page only mounts glass surfaces as a consumer would.
import { createApp, h, onMounted, ref } from "vue";
import { Button } from "@glass/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@glass/components/card";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { DataTable } from "@glass/components/data-table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@glass/components/dialog";
import { GlassDock } from "@glass/components/dock";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { SheetContent } from "@glass/components/sheet";
import { SegmentedTabs } from "@glass/components/tabs";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { Toaster, toast } from "@glass/components/toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";

const params = new URLSearchParams(location.search);
const cell = params.get("cell") ?? "";
const modal = params.get("modal") !== "0";
const activation = params.get("act") === "manual" ? "manual" : "automatic";

const lowerOpen = ref(false);
const topOpen = ref(false);
const expOpen = ref(false);
const popOpen = ref(params.get("open") === "1");
const fullOpen = ref(false);
const fullRung = ref<number | null>(1);
const sel = ref("a");
const tab = ref("t0");
const tabs = Array.from({ length: 9 }, (_, i) => ({ label: `Option ${i}`, value: `t${i}` }));
const thirdOpen = ref(false);
const taps = ref(0);
const tog = ref("o0");
const vtab = ref("r0");
const items30 = Array.from({ length: 30 }, (_, i) => `o${i}`);
const rows24 = Array.from({ length: 24 }, (_, i) => ({ label: `Row ${i}`, value: `r${i}` }));
const rows12 = rows24.slice(0, 12);
const shadowHost = ref<HTMLElement | null>(null);
const columns = [
    { key: "name", label: "Name", sortable: true },
    { key: "state", label: "State", sortable: true },
    { key: "total", label: "Total", sortable: true, align: "right" as const },
];
const rows = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    name: `District ${i + 1}`,
    state: ["NC", "VA", "SC"][i % 3],
    total: 1000 + i * 37,
}));
const lines = Array.from({ length: 60 }, (_, i) => i + 1);

onMounted(() => {
    if (cell === "print") toast({ title: "Saved", description: "The view was saved.", duration: 600000 });
    // A wrapped ToggleGroup inside a shadow root, in a pane of the page that scrolls:
    // Home Assistant's cards render glass this way. The page's sheets are cloned in.
    if (cell === "shadow-pane" && shadowHost.value) {
        const root = shadowHost.value.attachShadow({ mode: "open" });
        for (const sheet of document.querySelectorAll('link[rel="stylesheet"], style')) root.append(sheet.cloneNode(true));
        const mount = document.createElement("div");
        root.append(mount);
        const value = ref("o0");
        createApp({
            render: () =>
                h(
                    ToggleGroup,
                    {
                        type: "single",
                        modelValue: value.value,
                        "onUpdate:modelValue": (v: unknown) => (value.value = String(v)),
                        "aria-label": "Items",
                        class: "flex flex-wrap gap-1",
                        "data-t": "strip",
                    },
                    () => items30.map((v) => h(ToggleGroupItem, { key: v, value: v }, () => v)),
                ),
        }).mount(mount);
    }
});
</script>

<template>
    <main :class="{ tall: ['dlg-scroll', 'dlg-pos', 'select', 'selgroup', 'stack-dialog', 'stack-sheet', 'stack-drawer', 'stack-expand', 'stack-sibling', 'stack3', 'sheet-dialog', 'pop-expand', 'wrap-pane', 'wrap-page', 'vstrip', 'hrun-pane', 'shadow-pane', 'body-scroll', 'clip-page', 'xhidden-page'].includes(cell) }">
        <!-- GL-6: the page as atlas prints it, with every floating surface up. -->
        <section v-if="cell === 'print'" class="cell">
            <Card data-t="card">
                <CardHeader><CardTitle>Reading</CardTitle></CardHeader>
                <CardContent>Body text on a card.</CardContent>
            </Card>
            <Button data-t="button">Act</Button>
            <Popover :default-open="true">
                <PopoverTrigger data-t="pop-trigger">Note</PopoverTrigger>
                <PopoverContent aria-label="Note" data-t="popover">A note on the figure.</PopoverContent>
            </Popover>
            <TooltipProvider>
                <Tooltip :default-open="true">
                    <TooltipTrigger as-child><Button size="sm" data-t="tip-trigger">Tip</Button></TooltipTrigger>
                    <TooltipContent data-t="tooltip">A hint.</TooltipContent>
                </Tooltip>
            </TooltipProvider>
            <Toaster />
            <div class="foot">
                <GlassDock :collapse="false" aria-label="Tools" data-t="dock">
                    <Button size="sm">Seat</Button>
                </GlassDock>
            </div>
        </section>

        <section v-if="cell === 'print-dialog'" class="cell">
            <Dialog :default-open="true">
                <DialogContent data-t="dialog">
                    <DialogHeader>
                        <DialogTitle>Data</DialogTitle>
                        <DialogDescription>The rows of this figure.</DialogDescription>
                    </DialogHeader>
                    <p>Row one. Row two.</p>
                </DialogContent>
            </Dialog>
        </section>

        <section v-if="cell === 'print-sheet'" class="cell">
            <Dialog :default-open="true">
                <SheetContent side="right" data-t="sheet">
                    <DialogHeader>
                        <DialogTitle>Glossary</DialogTitle>
                        <DialogDescription>Terms used here.</DialogDescription>
                    </DialogHeader>
                    <p>A term and its meaning.</p>
                </SheetContent>
            </Dialog>
        </section>

        <!-- GL-7 -->
        <section v-if="cell === 'toggle'" class="cell">
            <DarkModeToggle data-t="toggle" />
        </section>

        <!-- GL-8 -->
        <section v-if="cell === 'popover'" class="cell">
            <Popover v-model:open="popOpen">
                <PopoverTrigger data-t="trigger">Note</PopoverTrigger>
                <PopoverContent aria-label="Note" data-t="content">A note.</PopoverContent>
            </Popover>
        </section>

        <!-- GL-8, the as-child arm: the trigger is the consumer's own Button. -->
        <section v-if="cell === 'popover-child'" class="cell">
            <Popover v-model:open="popOpen">
                <PopoverTrigger as-child>
                    <Button size="sm" data-t="trigger">Note</Button>
                </PopoverTrigger>
                <PopoverContent aria-label="Note" data-t="content">A note.</PopoverContent>
            </Popover>
        </section>

        <!-- GL-8 on a phone: atlas's term card, a hover popover over its own button with
             a controlled open. Under a coarse pointer it takes the click arm. -->
        <section v-if="cell === 'pop-touch'" class="cell">
            <Popover trigger="hover" :open="popOpen" @update:open="(v: boolean) => (popOpen = v)">
                <PopoverTrigger as-child>
                    <button type="button" data-t="trigger" :data-taps="taps" @click="taps++">Term</button>
                </PopoverTrigger>
                <PopoverContent aria-label="About the term" data-t="content">A term.</PopoverContent>
            </Popover>
        </section>

        <!-- GL-11: a scrolling Dialog body over a page that can scroll. -->
        <section v-if="cell === 'dlg-scroll' || cell === 'dlg-pos'" class="cell">
            <div class="spacer" />
            <Dialog v-model:open="lowerOpen" :modal="modal">
                <DialogTrigger as-child><Button data-t="trigger">Open</Button></DialogTrigger>
                <DialogContent :scroll="cell === 'dlg-scroll'" data-t="dialog">
                    <DialogHeader>
                        <DialogTitle>Rows</DialogTitle>
                        <DialogDescription>A long body.</DialogDescription>
                    </DialogHeader>
                    <template v-if="cell === 'dlg-scroll'">
                        <p v-for="i in lines" :key="i">Line {{ i }} of the body.</p>
                    </template>
                </DialogContent>
            </Dialog>
            <p data-t="marker">Below the trigger.</p>
        </section>

        <!-- GL-12: a Dialog opened from inside each lower surface. -->
        <section v-if="cell === 'stack-dialog' || cell === 'stack-sheet' || cell === 'stack-drawer'" class="cell">
            <Dialog v-model:open="lowerOpen" :modal="cell !== 'stack-drawer'">
                <DialogTrigger as-child><Button data-t="lower-trigger">Open lower</Button></DialogTrigger>
                <component
                    :is="cell === 'stack-dialog' ? DialogContent : SheetContent"
                    v-bind="cell === 'stack-dialog' ? {} : { side: 'right' }"
                    data-t="lower"
                >
                    <DialogHeader>
                        <DialogTitle>Lower</DialogTitle>
                        <DialogDescription>The surface below.</DialogDescription>
                    </DialogHeader>
                    <Dialog v-model:open="topOpen">
                        <DialogTrigger as-child><Button data-t="top-trigger">Open top</Button></DialogTrigger>
                        <DialogContent data-t="top">
                            <DialogHeader>
                                <DialogTitle>Top</DialogTitle>
                                <DialogDescription>The surface above.</DialogDescription>
                            </DialogHeader>
                            <Button data-t="top-action">Act</Button>
                        </DialogContent>
                    </Dialog>
                </component>
            </Dialog>
        </section>

        <!-- atlas's own pairing: the two Dialogs are declared side by side (the top one
             first), and the lower one opens the top one. -->
        <section v-if="cell === 'stack-sibling'" class="cell">
            <Dialog v-model:open="topOpen">
                <DialogContent data-t="top">
                    <DialogHeader>
                        <DialogTitle>Top</DialogTitle>
                        <DialogDescription>The surface above.</DialogDescription>
                    </DialogHeader>
                    <Button data-t="top-action">Act</Button>
                </DialogContent>
            </Dialog>
            <Dialog v-model:open="lowerOpen">
                <DialogTrigger as-child><Button data-t="lower-trigger">Open lower</Button></DialogTrigger>
                <DialogContent data-t="lower">
                    <DialogHeader>
                        <DialogTitle>Lower</DialogTitle>
                        <DialogDescription>The surface below.</DialogDescription>
                    </DialogHeader>
                    <Button data-t="top-trigger" @click="topOpen = true">Open top</Button>
                </DialogContent>
            </Dialog>
        </section>

        <section v-if="cell === 'stack-expand'" class="cell">
            <ExpandableContainer v-model:open="expOpen" data-t="lower">
                <div class="cell">
                    <p>An enlarged figure.</p>
                    <Dialog v-model:open="topOpen">
                        <DialogTrigger as-child><Button data-t="top-trigger">Open top</Button></DialogTrigger>
                        <DialogContent data-t="top">
                            <DialogHeader>
                                <DialogTitle>Top</DialogTitle>
                                <DialogDescription>The surface above.</DialogDescription>
                            </DialogHeader>
                            <Button data-t="top-action">Act</Button>
                        </DialogContent>
                    </Dialog>
                </div>
            </ExpandableContainer>
        </section>

        <!-- GL-14 and the sort buttons' pointer reading. -->
        <section v-if="cell === 'button'" class="cell">
            <Button size="sm" data-t="sm">Small</Button>
            <Button size="md" data-t="md">Medium</Button>
        </section>

        <!-- GL-17: a Select low on a page that can scroll. -->
        <section v-if="cell === 'select'" class="cell">
            <div class="spacer" />
            <Select v-model="sel">
                <SelectTrigger data-t="trigger" aria-label="Section"><SelectValue /></SelectTrigger>
                <SelectContent data-t="content">
                    <SelectItem v-for="k in ['a', 'b', 'c', 'd', 'e', 'f']" :key="k" :value="k" :data-t="'item-' + k">
                        Section {{ k.toUpperCase() }}
                    </SelectItem>
                </SelectContent>
            </Select>
        </section>

        <!-- GL-18: a strip in its own run, inside an outer scroller, half below the page fold. -->
        <section v-if="cell === 'selgroup'" class="cell">
            <div class="pre" />
            <div class="outer" data-t="outer">
                <div class="outer-pad" />
                <div class="run" data-t="run">
                    <SegmentedTabs v-model="tab" :options="tabs" :activation="activation" aria-label="Views" data-t="strip" />
                </div>
                <div class="outer-pad" />
            </div>
        </section>

        <!-- GL-18, a strip with no run of its own: a wrapped ToggleGroup (atlas's
             `flex flex-wrap gap-1`) in a pane that scrolls, as in atlas's filter drawer. -->
        <section v-if="cell === 'wrap-pane'" class="cell">
            <div class="pane" data-t="pane">
                <ToggleGroup v-model="tog" type="single" aria-label="Items" class="flex flex-wrap gap-1" data-t="strip">
                    <ToggleGroupItem v-for="v in items30" :key="v" :value="v">{{ v }}</ToggleGroupItem>
                </ToggleGroup>
            </div>
        </section>

        <!-- The same group in the page, its first line just above the fold; in
             `body-scroll` the page scrolls on the body, in `clip-page` the root and the
             body clip sideways, as atlas's do, and in `xhidden-page` they hide sideways. -->
        <section v-if="['wrap-page', 'body-scroll', 'clip-page', 'xhidden-page'].includes(cell)" class="cell">
            <div class="fold" />
            <div class="narrow">
                <ToggleGroup v-model="tog" type="single" aria-label="Items" class="flex flex-wrap gap-1" data-t="strip">
                    <ToggleGroupItem v-for="v in items30" :key="v" :value="v">{{ v }}</ToggleGroupItem>
                </ToggleGroup>
            </div>
        </section>

        <!-- A vertical strip in the page, its first row just above the fold. -->
        <section v-if="cell === 'vstrip'" class="cell">
            <div class="fold" />
            <SegmentedTabs v-model="vtab" :options="rows24" orientation="vertical" aria-label="Rows" data-t="strip" />
        </section>

        <!-- A strip in its own horizontal run, half below the fold of a pane that scrolls
             vertically and sits in view. -->
        <section v-if="cell === 'hrun-pane'" class="cell">
            <div class="pane" data-t="pane">
                <div class="pane-pad" />
                <div class="run" data-t="run">
                    <SegmentedTabs v-model="tab" :options="tabs" aria-label="Views" data-t="strip" />
                </div>
                <div class="outer-pad" />
            </div>
        </section>

        <!-- atlas's plate dial: a vertical toggle strip in an open popover. -->
        <section v-if="cell === 'vstrip-pop'" class="cell">
            <Popover :default-open="true">
                <PopoverTrigger data-t="trigger">Dial</PopoverTrigger>
                <PopoverContent aria-label="Dial" data-t="popover">
                    <SegmentedTabs v-model="vtab" :options="rows12" orientation="vertical" variant="pill" semantics="toggle" aria-label="Rows" data-t="strip" />
                </PopoverContent>
            </Popover>
        </section>

        <section v-if="cell === 'shadow-pane'" class="cell">
            <div class="pane" data-t="pane"><div ref="shadowHost" data-t="host" /></div>
        </section>

        <!-- GL-12, three layers: each Dialog opened from the one below. -->
        <section v-if="cell === 'stack3'" class="cell">
            <Dialog v-model:open="lowerOpen">
                <DialogTrigger as-child><Button data-t="l1-trigger">Open one</Button></DialogTrigger>
                <DialogContent data-t="l1">
                    <DialogHeader>
                        <DialogTitle>One</DialogTitle>
                        <DialogDescription>The first layer.</DialogDescription>
                    </DialogHeader>
                    <Dialog v-model:open="topOpen">
                        <DialogTrigger as-child><Button data-t="l2-trigger">Open two</Button></DialogTrigger>
                        <DialogContent data-t="l2">
                            <DialogHeader>
                                <DialogTitle>Two</DialogTitle>
                                <DialogDescription>The second layer.</DialogDescription>
                            </DialogHeader>
                            <Dialog v-model:open="thirdOpen">
                                <DialogTrigger as-child><Button data-t="l3-trigger">Open three</Button></DialogTrigger>
                                <DialogContent data-t="l3">
                                    <DialogHeader>
                                        <DialogTitle>Three</DialogTitle>
                                        <DialogDescription>The third layer.</DialogDescription>
                                    </DialogHeader>
                                    <Button data-t="l3-action">Act</Button>
                                </DialogContent>
                            </Dialog>
                        </DialogContent>
                    </Dialog>
                </DialogContent>
            </Dialog>
        </section>

        <!-- GL-12 on a phone: atlas's data view (a full-height bottom Sheet) opened from a
             bottom Sheet; and the same Sheet opened from a Dialog on a desktop. -->
        <section v-if="cell === 'sheet-sheet' || cell === 'sheet-dialog'" class="cell">
            <Dialog v-model:open="lowerOpen">
                <DialogTrigger as-child><Button data-t="lower-trigger">Open lower</Button></DialogTrigger>
                <component
                    :is="cell === 'sheet-dialog' ? DialogContent : SheetContent"
                    v-bind="cell === 'sheet-dialog' ? {} : { side: 'bottom' }"
                    data-t="lower"
                >
                    <DialogHeader>
                        <DialogTitle>Lower</DialogTitle>
                        <DialogDescription>The surface below.</DialogDescription>
                    </DialogHeader>
                    <Dialog v-model:open="topOpen">
                        <DialogTrigger as-child><Button data-t="top-trigger">Open top</Button></DialogTrigger>
                        <SheetContent side="bottom" :detents="[1]" v-model:detent="fullRung" data-t="top">
                            <DialogHeader>
                                <DialogTitle>Top</DialogTitle>
                                <DialogDescription>The data view.</DialogDescription>
                            </DialogHeader>
                            <Button data-t="top-action">Act</Button>
                        </SheetContent>
                    </Dialog>
                </component>
            </Dialog>
        </section>

        <!-- GL-12: a popover opened from the enlarged figure. -->
        <section v-if="cell === 'pop-expand'" class="cell">
            <ExpandableContainer v-model:open="expOpen" data-t="lower">
                <div class="cell">
                    <p>An enlarged figure.</p>
                    <Popover v-model:open="popOpen">
                        <PopoverTrigger data-t="pop-trigger">Note</PopoverTrigger>
                        <PopoverContent aria-label="Note" data-t="popover">A note on the figure.</PopoverContent>
                    </Popover>
                </div>
            </ExpandableContainer>
        </section>

        <!-- GL-5 (e) and the sort buttons. -->
        <section v-if="cell === 'table'" class="cell">
            <DataTable :columns="columns" :rows="rows" row-key="id" aria-label="Districts" data-t="table" />
        </section>

        <!-- GL-13: a full-height Sheet on a phone. -->
        <section v-if="cell === 'sheet-full'" class="cell">
            <Dialog v-model:open="fullOpen">
                <DialogTrigger as-child><Button data-t="trigger">Open</Button></DialogTrigger>
                <SheetContent side="bottom" :detents="[1]" v-model:detent="fullRung" data-t="sheet">
                    <DialogHeader>
                        <DialogTitle>Glossary</DialogTitle>
                        <DialogDescription>Every term.</DialogDescription>
                    </DialogHeader>
                    <p>A term.</p>
                </SheetContent>
            </Dialog>
        </section>
    </main>
</template>
