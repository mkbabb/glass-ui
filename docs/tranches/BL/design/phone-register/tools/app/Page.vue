<script setup lang="ts">
// The phone-register page: one scenario per load, ?pr=1&s=<scenario>.
//   s=sheet&h=title|desc|row|none   a modal bottom sheet with detents, open at its middle
//                                   rung, its header as named (row is a site's own row:
//                                   the title, then a text button, as atlas's Filters head)
//   s=type                          captions, small controls and text fields, one of each
//   s=hold                          a site's view held by the root lock; a press on the
//                                   page beside it closes it on the press
//   s=count                         a site's hold beside a modal Dialog's scrim
import { ref, watch } from "vue";
import { Button } from "@glass/components/button";
import { Badge } from "@glass/components/badge";
import { Label } from "@glass/components/label";
import { Metric } from "@glass/components/metric";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { Input } from "@glass/components/input";
import { Textarea } from "@glass/components/textarea";
import { NumberField, NumberFieldInput } from "@glass/components/number-field";
import { Command, CommandInput, CommandList } from "@glass/components/command";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import * as rootLock from "@glass/components/_shared/overlay/root-scroll-lock";

const q = new URLSearchParams(window.location.search);
const s = q.get("s") ?? "sheet";
const h = q.get("h") ?? "title";

const open = ref(s === "sheet");
const detent = ref<number | null>(0.6);
const clears = ref(0);

const view = ref(s === "hold");
const site = ref(false);
const dialog = ref(false);
// A site's hold on the root. The cure exports one (useRootScrollLock); the base has only
// the counted lock's two calls, which a site reaching for the root would have used.
const held = () => (s === "hold" ? view.value : site.value);
const lock = rootLock as unknown as Record<string, unknown>;
const hasHold = typeof lock["useRootScrollLock"] === "function";
if (hasHold) (lock["useRootScrollLock"] as (a: () => boolean) => void)(held);
else
    watch(held, (on, was) => {
        if (on && !was) rootLock.acquireRootScrollLock();
        if (!on && was) rootLock.releaseRootScrollLock();
    }, { immediate: true, flush: "sync" });

function pressPage(event: PointerEvent) {
    const target = event.target as Element | null;
    if (view.value && !target?.closest("[data-pr='view']")) view.value = false;
}

const pr = { open, detent, clears, view, site, dialog, hasHold };
(window as unknown as { __pr: typeof pr }).__pr = pr;
</script>

<template>
    <main class="pr-page" @pointerdown="pressPage">
        <template v-if="s === 'sheet'">
            <p v-for="i in 40" :key="i" class="pr-line">Page line {{ i }}</p>
            <Dialog v-model:open="open">
                <SheetContent
                    v-model:detent="detent"
                    side="bottom"
                    :detents="[0.3, 0.6, 0.9]"
                    data-pr="sheet"
                >
                    <DialogHeader v-if="h === 'title' || h === 'desc'" data-pr="header">
                        <DialogTitle data-pr="title">Filters</DialogTitle>
                        <DialogDescription v-if="h === 'desc'">
                            Choose what the map shows
                        </DialogDescription>
                    </DialogHeader>
                    <DialogHeader v-else-if="h === 'row'" class="pr-row" data-pr="header">
                        <DialogTitle class="pr-row-title" data-pr="title">Filters</DialogTitle>
                        <button
                            type="button"
                            class="pr-clear"
                            data-pr="clear"
                            @pointerdown.stop
                            @click="clears++"
                        >
                            Clear 2
                        </button>
                    </DialogHeader>
                    <DialogTitle v-else class="sr-only">Filters</DialogTitle>
                    <div class="pr-body" data-pr="body">
                        <p v-for="i in 30" :key="i" :data-pr="i === 1 ? 'first' : undefined">
                            Body row {{ i }}
                        </p>
                    </div>
                    <DialogFooter>
                        <Button data-pr="apply">Apply</Button>
                    </DialogFooter>
                </SheetContent>
            </Dialog>
        </template>

        <div v-else-if="s === 'type'" class="pr-type">
            <p class="text-caption" data-pr="text-caption">Disbursed per $1 contributed</p>
            <p class="text-mono-caption" data-pr="mono-caption">Data as of October 16</p>
            <Label requirement="optional" data-pr="label">Name</Label>
            <Badge size="sm" data-pr="badge-sm">2 of 56</Badge>
            <Metric label="Median" :value="1.1" unit="$" context="56 states" :delta="0.2" />
            <Button size="sm" data-pr="button-sm">Show only this state</Button>
            <Button size="xs" data-pr="button-xs">More</Button>
            <ToggleGroup type="single" size="sm" default-value="a">
                <ToggleGroupItem value="a" data-pr="toggle-sm">Year</ToggleGroupItem>
                <ToggleGroupItem value="b">Range</ToggleGroupItem>
            </ToggleGroup>
            <Input data-pr="input" placeholder="Find a term" aria-label="Find a term" />
            <Textarea data-pr="textarea" aria-label="Note" />
            <NumberField :default-value="3" aria-label="Count">
                <NumberFieldInput data-pr="number" />
            </NumberField>
            <Command class="pr-command">
                <CommandInput data-pr="command" placeholder="Search" aria-label="Search" />
                <CommandList />
            </Command>
        </div>

        <template v-else-if="s === 'hold'">
            <p v-for="i in 120" :key="i" class="pr-line">Page line {{ i }}</p>
            <section v-if="view" class="pr-view" data-pr="view">A view over the page</section>
        </template>

        <template v-else>
            <p v-for="i in 120" :key="i" class="pr-line">Page line {{ i }}</p>
            <Dialog v-model:open="dialog">
                <DialogContent>
                    <DialogTitle>A dialog</DialogTitle>
                    <DialogDescription>Over a held page</DialogDescription>
                </DialogContent>
            </Dialog>
        </template>
    </main>
</template>

<style>
.pr-page {
    padding: 16px;
}
.pr-line {
    margin: 0;
    padding: 8px 0;
}
.pr-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.75rem;
    min-block-size: 44px;
}
.pr-row-title {
    margin: 0;
    font-size: var(--type-body);
    font-weight: 600;
    line-height: 1.25;
}
.pr-clear {
    margin-inline-start: auto;
    min-block-size: 44px;
    min-inline-size: 44px;
    border: 0;
    background: none;
    font: inherit;
    font-size: var(--type-small);
    color: var(--muted-foreground);
}
.pr-type {
    display: grid;
    gap: 12px;
    max-inline-size: 360px;
}
.pr-view {
    position: fixed;
    inset-inline: 0;
    inset-block-end: 0;
    block-size: 40vh;
    background: var(--card);
    border-top: 1px solid var(--border);
    z-index: 40;
}
</style>
