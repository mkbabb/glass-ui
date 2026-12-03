<script setup lang="ts">
// The round 3 critic's page: one scenario per load, ?c=1&s=<scenario>[&dark=1][&rtl=1][&nohas=1].
//   s=sheet&h=<shape>   a modal bottom sheet with detents [0.3, 0.6, 0.9], open at 0.6.
//       title | desc    a DialogHeader whose first child is the title (and a description)
//       row             a site's own 44 px head row: the title, then Clear 2 (pointerdown.stop)
//       none            no header, an sr-only title
//       sr              an sr-only DialogHeader holding the title
//       deep            no header at the top; a DialogHeader inside the body's second section
//       ha | entity     Home Assistant's head; atlas's entity head (its sheet padded 20 px)
//       filters         atlas's Filters as it stands, phone block deleted (filtersold: kept)
//       filterslift     atlas's Filters with its DialogHeader lifted out of the wrapper, block deleted
//       wrap            a site's plain wrapper holding the header and 30 rows with trailing controls
//       form            the same, the wrapper a <form> (a form wrapping a sheet's head and fields)
//       scroll          the sheet's own `scroll`: a leading DialogHeader, then three sections of
//                       ten rows with trailing controls, straight in the region (no body wrapper)
//       scrollbody      `scroll` with the header, one body and a footer
//       scrollvis       `scroll` with the header and one body whose overflow the site sets visible
//       hidden          a leading DialogHeader hidden with v-show
//       vif             a leading DialogHeader under v-if="false"
//       hiddenattr      a leading DialogHeader with the hidden attribute
//       twhidden        a leading DialogHeader hidden by Tailwind's `hidden` class
//       nospace         a leading DialogHeader whose style attribute is set to "display:none"
//                       after mount (by setAttribute, as markup outside Vue would write it)
//       low             the title shape on detents [0.15, 0.9], open at 0.15
//       sidewrap        atlas's Filters as a desk sees it: a right sheet, no detents, its head inside
//                       the wrapper with the body and a foot (sidelift: the head lifted out of it)
//   s=type              captions, small controls and text fields
//   s=tabs              a four-option segmented strip in a 288 px column
//   s=hold              a site's view held through the root lock; a press beside it closes it
//   s=backdrop          the same view with its own v-if backdrop, closed on the backdrop's press
//   s=shadowo|shadowc   the backdrop inside an open (closed) shadow root, closed on the press
//   s=shadowcs          the closed root's backdrop, closed on the touch's start
//   s=scrim             glass's own modal Dialog over a long page
//   s=count             a site's hold beside a modal Dialog's scrim
import { onMounted, ref, watch } from "vue";
import { Button } from "@glass/components/button";
import { Badge } from "@glass/components/badge";
import { Chip } from "@glass/components/chip";
import { Avatar, AvatarFallback } from "@glass/components/avatar";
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
import { SegmentedTabs } from "@glass/components/tabs";
import * as dom from "@glass/composables/dom";
import * as rootLock from "@glass/components/_shared/overlay/root-scroll-lock";

const q = new URLSearchParams(window.location.search);
const s = q.get("s") ?? "sheet";
const h = q.get("h") ?? "title";
if (q.get("dark")) document.documentElement.classList.add("dark");
if (h === "filtersold") document.documentElement.classList.add("c-old");
if (q.get("rtl")) document.documentElement.setAttribute("dir", "rtl");
const ladder = h === "low" ? [0.15, 0.9] : [0.3, 0.6, 0.9];
const tab = ref("a");
const tabOptions = [
    { label: "Under 40%", value: "a" },
    { label: "40–70%", value: "b" },
    { label: "70–90%", value: "c" },
    { label: "Over 90%", value: "d" },
];

const side = h.startsWith("side");
const open = ref(s === "sheet");
const detent = ref<number | null>(h === "low" ? 0.15 : 0.6);
const clears = ref(0);
const vifShown = ref(false);
onMounted(() => {
    // Markup written outside Vue keeps its own spelling.
    const set = () => {
        const el = document.querySelector('[data-c="header"][data-nospace]');
        if (el) el.setAttribute("style", "display:none");
        return !!el;
    };
    if (h === "nospace") {
        let n = 0;
        const tick = () => {
            if (!set() && n++ < 60) requestAnimationFrame(tick);
        };
        tick();
    }
});

const view = ref(s === "hold" || s === "backdrop" || s.startsWith("shadow"));
const site = ref(false);
const dialog = ref(s === "scrim");
const held = () => (s === "hold" || s === "backdrop" || s.startsWith("shadow") ? view.value : site.value);
if (s.startsWith("shadow")) {
    const host = document.createElement("div");
    host.setAttribute("data-c", "host");
    host.style.cssText = "position:fixed;inset:0;z-index:39";
    const root = host.attachShadow({ mode: s === "shadowo" ? "open" : "closed" });
    const inner = document.createElement("div");
    inner.style.cssText = "position:absolute;inset:0;background:rgb(0 0 0 / 0.2)";
    inner.addEventListener(s === "shadowcs" ? "touchstart" : "pointerdown", (e) => {
        e.stopPropagation();
        inner.remove();
        view.value = false;
    });
    root.append(inner);
    document.body.append(host);
    (window as unknown as { __inner: Element }).__inner = inner;
}
// Every pointer and touch event that reaches window, and for each touch press whether its
// microtask, a posted message and a timer ran before its touchstart.
type Rec = { type: string; t: number; overflow: string; marks?: string[] };
const rec: Rec[] = [];
{
    const t0 = performance.now();
    const marks: string[] = [];
    const note = (e: Event) => {
        const r: Rec = { type: e.type, t: Math.round(performance.now() - t0), overflow: document.documentElement.style.overflow };
        if (e.type === "touchstart") r.marks = [...marks];
        rec.push(r);
        if (e.type === "pointerdown") {
            marks.length = 0;
            const mark = (name: string) => {
                marks.push(name);
                rec.push({ type: `ran:${name}`, t: Math.round(performance.now() - t0), overflow: document.documentElement.style.overflow });
            };
            queueMicrotask(() => mark("microtask"));
            setTimeout(() => mark("task"), 0);
            const ch = new MessageChannel();
            ch.port1.onmessage = () => mark("message");
            ch.port2.postMessage(0);
        }
    };
    for (const type of ["pointerdown", "pointerup", "pointercancel", "touchstart", "touchend", "touchcancel"])
        window.addEventListener(type, note, { capture: true, passive: true });
}
const pub = (dom as unknown as Record<string, unknown>)["useRootScrollLock"];
const hasPublic = typeof pub === "function";
if (hasPublic) (pub as (a: () => boolean) => void)(held);
else
    watch(
        held,
        (on, was) => {
            if (on && !was) rootLock.acquireRootScrollLock();
            if (!on && was) rootLock.releaseRootScrollLock();
        },
        { immediate: true, flush: "sync" },
    );

function pressPage(event: PointerEvent) {
    const target = event.target as Element | null;
    if (view.value && !target?.closest("[data-c='view']")) view.value = false;
}
function pressBackdrop() {
    view.value = false;
}

const c = { open, detent, clears, view, site, dialog, hasPublic, rec, vifShown };
(window as unknown as { __c: typeof c }).__c = c;
const FILTERS = ["filters", "filtersold", "filterslift"];
const sheetClass = h === "entity" ? "c-entity" : FILTERS.includes(h) ? "c-filters" : side ? "c-side" : undefined;
const bodyShapes = ["title", "desc", "row", "none", "sr", "deep", "ha", "entity", "hidden", "vif", "hiddenattr", "twhidden", "nospace", "low", "scrollbody"];
</script>

<template>
    <main class="c-page" @pointerdown="pressPage">
        <template v-if="s === 'sheet'">
            <p v-for="i in 40" :key="i" class="c-line">Page line {{ i }}</p>
            <Dialog v-model:open="open">
                <SheetContent
                    v-model:detent="detent"
                    :side="side ? 'right' : 'bottom'"
                    :detents="side ? undefined : ladder"
                    :scroll="h === 'scroll' || h === 'scrollbody' || h === 'scrollvis'"
                    :class="sheetClass"
                    data-c="sheet"
                >
                    <DialogHeader v-if="h === 'title' || h === 'desc' || h === 'scrollbody'" data-c="header">
                        <DialogTitle data-c="title">Filters</DialogTitle>
                        <DialogDescription v-if="h === 'desc'">Choose what the map shows</DialogDescription>
                    </DialogHeader>
                    <DialogHeader v-else-if="h === 'row'" class="c-row" data-c="header">
                        <DialogTitle class="c-row-title" data-c="title">Filters</DialogTitle>
                        <button type="button" class="c-clear" data-c="clear" @pointerdown.stop @click="clears++">Clear 2</button>
                    </DialogHeader>
                    <DialogHeader v-else-if="h === 'sr'" class="sr-only" data-c="header">
                        <DialogTitle>Filters</DialogTitle>
                    </DialogHeader>
                    <DialogHeader v-else-if="h === 'ha'" class="sheet-header" data-c="header">
                        <div class="c-ha-head">
                            <DialogTitle class="c-ha-title" data-c="title">Kitchen lights</DialogTitle>
                        </div>
                    </DialogHeader>
                    <DialogHeader v-else-if="h === 'entity'" class="c-entity-head" data-c="header">
                        <span class="c-entity-mark" aria-hidden="true" />
                        <div class="c-entity-text">
                            <DialogTitle class="c-entity-name" data-c="title">Wake County</DialogTitle>
                            <DialogDescription class="c-entity-ids">County · NC</DialogDescription>
                        </div>
                    </DialogHeader>
                    <template v-else-if="h === 'wrap'">
                        <div class="c-wrap" data-c="wrap">
                            <DialogHeader data-c="header">
                                <DialogTitle data-c="title">Filters</DialogTitle>
                            </DialogHeader>
                            <div v-for="i in 30" :key="i" class="c-wrap-row">
                                <span :data-c="i === 1 ? 'first' : undefined">Body row {{ i }}</span>
                                <button type="button" class="c-wrap-ctl" data-c="row-ctl" :data-i="i">On</button>
                            </div>
                        </div>
                    </template>
                    <template v-else-if="h === 'form'">
                        <form class="c-wrap" data-c="wrap" @submit.prevent>
                            <DialogHeader data-c="header">
                                <DialogTitle data-c="title">Filters</DialogTitle>
                            </DialogHeader>
                            <div v-for="i in 30" :key="i" class="c-wrap-row">
                                <span :data-c="i === 1 ? 'first' : undefined">Field {{ i }}</span>
                                <button type="button" class="c-wrap-ctl" data-c="row-ctl" :data-i="i">On</button>
                            </div>
                        </form>
                    </template>
                    <template v-else-if="h === 'scroll'">
                        <DialogHeader data-c="header">
                            <DialogTitle data-c="title">Filters</DialogTitle>
                        </DialogHeader>
                        <section v-for="k in 3" :key="k" class="c-section">
                            <div v-for="i in 10" :key="i" class="c-wrap-row">
                                <span :data-c="k === 1 && i === 1 ? 'first' : undefined">Row {{ (k - 1) * 10 + i }}</span>
                                <button type="button" class="c-wrap-ctl" data-c="row-ctl" :data-i="(k - 1) * 10 + i">On</button>
                            </div>
                        </section>
                    </template>
                    <template v-else-if="h === 'scrollvis'">
                        <DialogHeader data-c="header">
                            <DialogTitle data-c="title">Filters</DialogTitle>
                        </DialogHeader>
                        <div class="c-vis">
                            <div v-for="i in 30" :key="i" class="c-wrap-row">
                                <span :data-c="i === 1 ? 'first' : undefined">Row {{ i }}</span>
                                <button type="button" class="c-wrap-ctl" data-c="row-ctl" :data-i="i">On</button>
                            </div>
                        </div>
                    </template>
                    <DialogHeader v-else-if="h === 'hidden'" v-show="false" data-c="header">
                        <DialogTitle>Filters</DialogTitle>
                    </DialogHeader>
                    <template v-else-if="h === 'vif'">
                        <DialogHeader v-if="vifShown" data-c="header">
                            <DialogTitle>Filters</DialogTitle>
                        </DialogHeader>
                    </template>
                    <DialogHeader v-else-if="h === 'hiddenattr'" hidden data-c="header">
                        <DialogTitle>Filters</DialogTitle>
                    </DialogHeader>
                    <DialogHeader v-else-if="h === 'twhidden'" class="hidden" data-c="header">
                        <DialogTitle>Filters</DialogTitle>
                    </DialogHeader>
                    <DialogHeader v-else-if="h === 'nospace'" data-c="header" data-nospace>
                        <DialogTitle>Filters</DialogTitle>
                    </DialogHeader>
                    <template v-else-if="h === 'filterslift'">
                        <DialogHeader class="c-filters-head" data-c="header">
                            <DialogTitle class="c-filters-title" data-c="title">Filters</DialogTitle>
                            <button type="button" class="c-filters-clear" data-c="clear" @pointerdown.stop @click="clears++">Clear 2</button>
                        </DialogHeader>
                        <div class="c-filters-sheet">
                            <div class="c-filters-body" data-c="fbody">
                                <p v-for="i in 30" :key="i" :data-c="i === 1 ? 'first' : undefined">Body row {{ i }}</p>
                            </div>
                        </div>
                    </template>
                    <template v-else-if="h === 'sidewrap'">
                        <div class="c-filters-sheet">
                            <DialogHeader class="c-filters-head" data-c="header">
                                <DialogTitle class="c-filters-title" data-c="title">Filters</DialogTitle>
                                <button type="button" class="c-filters-clear" data-c="clear" @click="clears++">Clear 2</button>
                            </DialogHeader>
                            <div class="c-side-body" data-c="fbody">
                                <p v-for="i in 40" :key="i" :data-c="i === 1 ? 'first' : undefined">Body row {{ i }}</p>
                            </div>
                            <div class="c-side-foot" data-c="foot">Laptops, 259 of 342 applications</div>
                        </div>
                    </template>
                    <template v-else-if="h === 'sidelift'">
                        <DialogHeader class="c-filters-head" data-c="header">
                            <DialogTitle class="c-filters-title" data-c="title">Filters</DialogTitle>
                            <button type="button" class="c-filters-clear" data-c="clear" @click="clears++">Clear 2</button>
                        </DialogHeader>
                        <div class="c-filters-sheet">
                            <div class="c-side-body" data-c="fbody">
                                <p v-for="i in 40" :key="i" :data-c="i === 1 ? 'first' : undefined">Body row {{ i }}</p>
                            </div>
                            <div class="c-side-foot" data-c="foot">Laptops, 259 of 342 applications</div>
                        </div>
                    </template>
                    <DialogHeader v-else-if="h === 'low'" data-c="header">
                        <DialogTitle data-c="title">Filters</DialogTitle>
                        <DialogDescription>Choose what the map shows</DialogDescription>
                    </DialogHeader>
                    <template v-else-if="h === 'filters' || h === 'filtersold'">
                        <div class="c-filters-sheet">
                            <DialogHeader class="c-filters-head" data-c="header">
                                <DialogTitle class="c-filters-title" data-c="title">Filters</DialogTitle>
                                <button type="button" class="c-filters-clear" data-c="clear" @pointerdown.stop @click="clears++">Clear 2</button>
                            </DialogHeader>
                            <div class="c-filters-body" data-c="fbody">
                                <p v-for="i in 30" :key="i" :data-c="i === 1 ? 'first' : undefined">Body row {{ i }}</p>
                            </div>
                        </div>
                    </template>
                    <DialogTitle v-else class="sr-only">Filters</DialogTitle>
                    <DialogTitle v-if="['hidden', 'vif', 'hiddenattr', 'twhidden', 'nospace'].includes(h)" class="sr-only">Filters</DialogTitle>
                    <div v-if="bodyShapes.includes(h)" class="c-body" data-c="body">
                        <p v-for="i in 30" :key="i" :data-c="i === 1 ? 'first' : undefined">Body row {{ i }}</p>
                        <DialogHeader v-if="h === 'deep'"><DialogTitle>Section</DialogTitle></DialogHeader>
                    </div>
                    <DialogFooter v-if="bodyShapes.includes(h)">
                        <Button data-c="apply">Apply</Button>
                    </DialogFooter>
                </SheetContent>
            </Dialog>
        </template>

        <div v-else-if="s === 'type'" class="c-type">
            <p class="text-caption" data-c="text-caption">Disbursed per $1 contributed</p>
            <p class="text-mono-caption" data-c="mono-caption">Data as of October 16</p>
            <Label requirement="optional" data-c="label">Name</Label>
            <Badge size="sm" data-c="badge-sm">2 of 56</Badge>
            <Chip size="sm" data-c="chip-sm">Chip sm</Chip>
            <Chip size="xs" data-c="chip-xs">Chip xs</Chip>
            <Avatar size="sm" data-c="avatar"><AvatarFallback>MB</AvatarFallback></Avatar>
            <Metric label="Median" :value="1.1" unit="$" context="56 states" :delta="0.2" />
            <Button size="sm" data-c="button-sm">Show only this state</Button>
            <Button size="xs" data-c="button-xs">More</Button>
            <ToggleGroup type="single" size="sm" default-value="a">
                <ToggleGroupItem value="a" data-c="toggle-sm">Year</ToggleGroupItem>
                <ToggleGroupItem value="b">Range</ToggleGroupItem>
            </ToggleGroup>
            <Input data-c="input" placeholder="Find a term" aria-label="Find a term" />
            <Input size="sm" data-c="input-sm" placeholder="Small" aria-label="Small" />
            <Textarea data-c="textarea" aria-label="Note" />
            <NumberField :default-value="3" aria-label="Count">
                <NumberFieldInput data-c="number" />
            </NumberField>
            <Command class="c-command">
                <CommandInput data-c="command" placeholder="Search" aria-label="Search" />
                <CommandList />
            </Command>
        </div>

        <div v-else-if="s === 'tabs'" class="c-tabs" data-c="tabs">
            <SegmentedTabs v-model="tab" :options="tabOptions" aria-label="Share" />
        </div>

        <template v-else-if="s === 'hold' || s.startsWith('shadow')">
            <p v-for="i in 120" :key="i" class="c-line">Page line {{ i }}</p>
            <section v-if="view" class="c-view" data-c="view">A view over the page</section>
        </template>

        <template v-else-if="s === 'backdrop'">
            <p v-for="i in 120" :key="i" class="c-line">Page line {{ i }}</p>
            <template v-if="view">
                <div class="c-backdrop" data-c="backdrop" @pointerdown.stop="pressBackdrop" />
                <section class="c-view" data-c="view">A view over the page</section>
            </template>
        </template>

        <template v-else>
            <p v-for="i in 120" :key="i" class="c-line">Page line {{ i }}</p>
            <Dialog v-model:open="dialog">
                <DialogContent data-c="dialog">
                    <DialogTitle>A dialog</DialogTitle>
                    <DialogDescription>Over a held page</DialogDescription>
                </DialogContent>
            </Dialog>
        </template>
    </main>
</template>

<style>
.c-page { padding: 16px; }
.c-line { margin: 0; padding: 8px 0; }
.c-row { display: flex; flex-direction: row; align-items: center; gap: 0.75rem; min-block-size: 44px; }
.c-row-title { margin: 0; font-size: var(--type-body); font-weight: 600; line-height: 1.25; }
.c-clear {
    margin-inline-start: auto; min-block-size: 44px; min-inline-size: 44px; border: 0;
    background: none; font: inherit; font-size: var(--type-small); color: var(--muted-foreground);
}
.c-ha-head { display: flex; align-items: center; gap: 16px; }
.c-ha-title {
    display: -webkit-box; flex: 1; min-width: 0; margin: 0; overflow: hidden;
    -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2;
}
[data-slot="sheet-content"].c-entity {
    display: flex; flex-direction: column; gap: 1rem; row-gap: 0;
    padding: 1.25rem 1.25rem 1rem; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain;
}
.c-entity-head { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 0.75rem; }
.c-entity-text { display: grid; gap: 0.25rem; grid-column: 2; }
.c-entity-mark { grid-column: 1; inline-size: 28px; block-size: 28px; border-radius: 6px; background: var(--muted); }
.c-entity-name { font-size: 1.125rem; line-height: 1.25; margin: 0; }
[data-slot="sheet-content"].c-filters {
    inset-block-start: auto; max-block-size: 90dvh; display: flex; flex-direction: column;
}
[data-slot="sheet-content"].c-filters > [data-slot="sheet-content-region"] {
    display: flex; flex-direction: column; min-block-size: 0; gap: 0;
}
.c-filters-sheet { display: flex; flex-direction: column; min-block-size: 0; max-block-size: 100%; overflow: visible; }
.c-filters-head { display: flex; flex: none; flex-direction: row; align-items: center; gap: 0.75rem; min-block-size: var(--touch-target, 44px); }
.c-filters-title { margin: 0; font-size: var(--type-body); font-weight: 600; line-height: 1.25; letter-spacing: 0; }
.c-filters-clear {
    position: relative; margin-inline-start: auto; display: inline-flex; align-items: center; justify-content: center;
    min-block-size: 44px; min-inline-size: 44px; padding: 0; border: 0; background: none; font: inherit;
    font-size: var(--type-small); font-weight: 500; color: var(--muted-foreground);
}
.c-filters-body { min-block-size: 0; overflow-y: auto; }
/* atlas's FilterPanel at a desk (min-width 768), as at u/o45-atlas */
[data-slot="sheet-content"].c-side {
    inset-block-start: var(--space-family); inset-block-end: auto; inset-inline-end: var(--space-family);
    inline-size: 26rem; max-inline-size: calc(100dvw - 2 * var(--space-family)); block-size: auto;
    max-block-size: calc(100dvh - 2 * var(--space-family)); border-radius: var(--radius-3xl);
    display: flex; flex-direction: column;
}
[data-slot="sheet-content"].c-side > [data-slot="sheet-content-region"] { display: flex; flex-direction: column; min-block-size: 0; gap: 0; }
.c-side-body {
    flex: 0 1 auto; min-block-size: 0; margin-block-start: 0.75rem; margin-inline-end: calc(-1 * var(--space-family));
    padding-block-end: 1rem; padding-inline-end: var(--space-family); overflow-x: hidden; overflow-y: auto;
    overscroll-behavior: contain; scrollbar-gutter: stable;
}
[data-slot="sheet-content"] .c-vis { overflow: visible; }
.c-side-foot { flex: none; padding-block-start: 0.75rem; border-block-start: 1px solid var(--border); }
.c-old .c-filters-head { min-block-size: 0; gap: 0.5rem; }
.c-old .c-filters-clear { margin-inline-start: 0; min-block-size: 0; line-height: 1.25rem; }
.c-backdrop { position: fixed; inset: 0; z-index: 39; background: rgb(0 0 0 / 0.2); }
.c-tabs { inline-size: 288px; }
.c-wrap-row { display: flex; align-items: center; gap: 8px; min-block-size: 44px; }
.c-wrap-ctl { margin-inline-start: auto; min-block-size: 44px; min-inline-size: 64px; border: 1px solid var(--border); border-radius: 8px; background: var(--card); font: inherit; }
.c-type { display: grid; gap: 12px; max-inline-size: 360px; }
.c-view {
    position: fixed; inset-inline: 0; inset-block-end: 0; block-size: 40vh;
    background: var(--card); border-top: 1px solid var(--border); z-index: 40;
}
</style>
