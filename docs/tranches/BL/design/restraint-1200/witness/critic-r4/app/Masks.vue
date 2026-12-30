<script setup lang="ts">
/* Glass controls whose ground a site paints, each under that site's own rules word for word, and glass's own beside them. */
import { ref } from "vue";
import { Accordion, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Button } from "@glass/components/button";
import { Card } from "@glass/components/card";
import { Chip, chipVariants } from "@glass/components/chip";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Toaster } from "@glass/components/toast";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
const only = new URLSearchParams(location.search).get("part") ?? "sites";
const on = ref("b");
const EM = ["primary", "secondary", "quiet", "text"] as const;
const MARK = [["", {}], [" on", { "aria-pressed": "true" as const }]] as const;
</script>
<template>
    <div v-if="only === 'sites'" class="masks">
        <Button emphasis="quiet" icon-only class="btn-playback size-9 shrink-0 rounded-full bg-accent-kf/30" data-k="keyframes.js Reverse">R</Button>
        <Button emphasis="quiet" icon-only class="btn-playback size-9 shrink-0 rounded-full" aria-pressed="true" data-k="keyframes.js Reverse on">R</Button>
        <ToggleGroup v-model="on"><ToggleGroupItem value="a" class="preset-cell px-3 py-2" data-k="keyframes.js preset">Wobbly</ToggleGroupItem><ToggleGroupItem value="b" class="preset-cell px-3 py-2" data-k="keyframes.js preset on">Wobbly</ToggleGroupItem></ToggleGroup>
        <ToggleGroup><ToggleGroupItem value="a" class="specimen-tile flex-col gap-1.5 px-2 py-2.5" data-k="keyframes.js specimen">ease-out</ToggleGroupItem></ToggleGroup>
        <div class="grades-page"><Button emphasis="quiet" data-k="sci-report quiet">Close</Button></div>
        <div class="grades-page"><Select :open="false"><SelectTrigger class="w-auto" data-k="sci-report select"><SelectValue placeholder="Pick" /></SelectTrigger><SelectContent><SelectItem value="a">A</SelectItem></SelectContent></Select></div>
        <div class="grades-page"><Select :open="false"><SelectTrigger class="grades-seat w-auto" data-k="sci-report seat"><SelectValue placeholder="Pick" /></SelectTrigger><SelectContent><SelectItem value="a">A</SelectItem></SelectContent></Select></div>
        <div class="grades-page"><Chip selectable class="own-check" data-k="sci-report chip">Rural</Chip><Chip selectable default-value class="own-check" data-k="sci-report chip on">Rural</Chip></div>
        <Button emphasis="quiet" size="sm" class="r-ls__later" data-k="gaggle later">12 later days</Button>
        <DarkModeToggle class="theme" data-k="invitation theme" />
        <div class="edd-layer"><Select :open="false"><SelectTrigger class="edd-door" data-k="sci-report door"><SelectValue placeholder="Pick" /></SelectTrigger><SelectContent><SelectItem value="a">A</SelectItem></SelectContent></Select></div>
        <Button emphasis="quiet" size="sm" class="like-btn" data-k="fourier like">12</Button>
        <Button emphasis="quiet" size="sm" class="like-btn" aria-pressed="true" data-k="fourier like on">12</Button>
        <Button emphasis="quiet" size="xs" icon-only class="paper-search-action-btn" data-k="fourier clear">x</Button>
        <Button emphasis="quiet" size="xs" icon-only class="filter-toggle rounded-full shrink-0 text-muted-foreground" data-active data-k="fourier filters">F</Button>
        <div class="toc-row"><Button emphasis="quiet" size="sm" class="toc-link" data-depth="0" data-k="fourier contents">1. Waves</Button></div>
        <div class="toc-row"><Button emphasis="quiet" size="sm" class="toc-link" aria-current="location" data-depth="0" data-k="fourier contents here">1. Waves</Button></div>
        <ToggleGroup model-value="a"><ToggleGroupItem value="a" class="hue-chip" data-k="fourier hue on">Sine</ToggleGroupItem></ToggleGroup>
        <div class="paper"><Button as="a" emphasis="primary" size="lg" class="rsvp details-action details-directions" data-k="invitation Directions">Directions</Button></div>
        <div class="paper"><Button emphasis="quiet" size="lg" class="faces-switch" aria-pressed="true" data-on data-k="invitation faces on">Draw our faces</Button></div>
        <div class="paper rsvp-form"><ToggleGroup v-model="on"><ToggleGroupItem value="a" data-k="invitation reply">No</ToggleGroupItem><ToggleGroupItem value="b" data-k="invitation reply on">Yes</ToggleGroupItem></ToggleGroup></div>
        <div class="facet-row"><Chip selectable class="range-facet__preset" data-k="atlas preset">Top 10</Chip><Chip selectable default-value class="range-facet__preset" data-k="atlas preset on">Top 10</Chip></div>
        <Button emphasis="secondary" size="sm" class="readout-drill__verb--on" data-k="atlas verb on">Pin</Button>
        <div role="option" data-highlighted class="interactive-item glass-menu-row dock-search-palette__row command__item" data-k="atlas palette row">Durham</div>
        <ToggleGroup v-model="on"><ToggleGroupItem value="a" class="turnbank__item" data-k="slides turn">Turn</ToggleGroupItem><ToggleGroupItem value="b" class="turnbank__item" data-k="slides turn on">Turn</ToggleGroupItem></ToggleGroup>
        <Select :open="false"><SelectTrigger class="space-trigger" data-k="value.js space"><SelectValue placeholder="oklab" /></SelectTrigger><SelectContent><SelectItem value="a">A</SelectItem></SelectContent></Select>
        <DarkModeToggle class="mine" data-k="mine: theme toggle" />
        <Accordion type="single"><AccordionItem value="a"><AccordionTrigger class="mine" data-k="mine: accordion header">Row</AccordionTrigger></AccordionItem></Accordion>
        <button class="glass-corner-affordance mine" style="position: relative; --corner-affordance-size: 28px" data-k="mine: toast close">x</button>
        <button class="select-scroll-button mine" style="width: 120px" data-k="mine: select end">v</button>
        <div role="menuitem" class="interactive-item glass-menu-row mine" style="padding: 4px 12px" data-k="mine: menu row">Rename</div>
        <button class="toast-action mine" style="padding: 4px 12px" data-k="mine: toast action">Undo</button>
        <Card :selected="false" class="mine" style="width: 120px; padding: 12px" data-k="mine: card">Card</Card>
        <ToggleGroup model-value="b" shape="cell"><ToggleGroupItem value="a" class="mine" data-k="mine: tile">Tile</ToggleGroupItem><ToggleGroupItem value="b" class="mine" data-k="mine: tile on">Tile</ToggleGroupItem></ToggleGroup>
        <button :class="[chipVariants({ interactive: true }), 'mine']" data-k="mine: from the Chip's recipe">Lamp</button>
        <Toaster />
    </div>
    <div v-else class="masks" :style="only === 'card' ? 'background: var(--card)' : only === 'grey' ? 'background: #8a8f98' : undefined">
        <template v-for="t in ['neutral', 'destructive'] as const" :key="t"><template v-for="[m, a] in MARK" :key="m"><Button v-for="e in EM" :key="e" :emphasis="e" :tone="t" v-bind="a" style="min-width: 110px" :data-k="`glass ${e} ${t}${m}`">Go</Button></template></template>
        <Chip selectable style="min-width: 110px" data-k="glass chip">C</Chip><Chip selectable default-value style="min-width: 110px" data-k="glass chip on">C</Chip><Chip action style="min-width: 110px" data-k="glass chip action">C</Chip>
        <Chip selectable default-value removable remove-label="Remove" style="min-width: 110px" data-k="glass chip two buttons">C</Chip>
        <ToggleGroup v-model="on"><ToggleGroupItem v-for="v in ['a', 'b']" :key="v" :value="v" style="min-width: 110px" :data-k="`glass toggle ${v}`">T</ToggleGroupItem></ToggleGroup>
        <ToggleGroup v-model="on" shape="cell"><ToggleGroupItem v-for="v in ['a', 'b']" :key="v" :value="v" style="min-width: 110px" :data-k="`glass tile ${v}`">T</ToggleGroupItem></ToggleGroup>
        <Select :open="false"><SelectTrigger style="width: 140px" data-k="glass select"><SelectValue placeholder="P" /></SelectTrigger><SelectContent><SelectItem value="a">A</SelectItem></SelectContent></Select>
        <DarkModeToggle data-k="glass theme toggle" />
        <Accordion type="single" style="width: 200px"><AccordionItem value="a"><AccordionTrigger data-k="glass accordion header">R</AccordionTrigger></AccordionItem></Accordion>
        <button class="glass-corner-affordance" style="position: relative; --corner-affordance-size: 40px" data-k="glass toast close">x</button>
        <button class="select-scroll-button" style="width: 120px" data-k="glass select end">v</button>
        <div role="menuitem" class="interactive-item glass-menu-row" style="width: 120px; padding: 4px 12px" data-k="glass menu row">R</div>
        <button class="toast-action" style="width: 90px; padding: 4px 12px" data-k="glass toast action">U</button>
        <Card :selected="false" style="width: 120px; padding: 12px" data-k="glass card">C</Card>
        <Toaster />
    </div>
</template>
<style>
.masks { display: flex; gap: 28px; flex-wrap: wrap; align-items: center; padding: 16px; margin: -16px; max-width: 1100px; --color-progress: #7a4de0; --accent-kf-subtle: #ddd0f7; --accent-kf-strong: #3d2380; }
/* any ground a site may give, by the shorthand, at rest, hovered and chosen */
.mine, .mine:hover, .mine[data-state="on"] { background: #cfd8e3; color: #1b2a3a; }
.dark .mine, .dark .mine:hover, .dark .mine[data-state="on"] { background: #2b3a4d; color: #dfe8f3; }
/* keyframes.js */
.btn-playback { font-weight: 500; transition: background var(--duration-fast, 150ms) var(--ease-standard); }
.btn-playback:hover { background: color-mix(in srgb, var(--color-progress) 12%, transparent); }
.btn-playback[aria-pressed="true"] { background: var(--accent-kf-subtle); color: var(--accent-kf-strong); }
.preset-cell { border-radius: var(--radius-field); outline: 1px solid transparent; outline-offset: -1px; border: 1px solid var(--border); background: transparent; box-shadow: none; transition: outline-color var(--duration-fast) ease, background-color var(--duration-fast) ease; }
.preset-cell:hover { background: color-mix(in srgb, var(--color-progress) 6%, transparent); outline-color: color-mix(in srgb, var(--color-progress) 35%, transparent); }
.preset-cell[aria-checked="true"] { background: color-mix(in srgb, var(--color-progress) 8%, transparent); outline-color: color-mix(in srgb, var(--color-progress) 65%, transparent); border-color: transparent; box-shadow: none; }
.specimen-tile { border-radius: var(--radius-field); border: 1px solid var(--border); background: transparent; box-shadow: none; content-visibility: auto; contain-intrinsic-size: auto 132px; align-items: stretch; justify-content: flex-start; height: auto; }
/* sci-report */
.grades-page { --grades-sunk: #eceae4; --grades-card: #fff; --grades-ink: #1c1a17; --grades-paper: #faf8f3; --grades-edge: #c9c4b8; }
.dark .grades-page { --grades-sunk: #2b2a27; --grades-card: #1d1c1a; --grades-ink: #efece4; --grades-paper: #171614; --grades-edge: #4b4841; }
:where(.grades-page) .button[data-emphasis="quiet"]:hover:not(:disabled, [aria-disabled="true"]) { background: var(--grades-sunk); }
:where(.grades-page) [data-slot="select-trigger"] { background-color: var(--grades-card); background-image: none; color: var(--grades-ink); box-shadow: none; }
:where(.grades-page) [data-slot="select-trigger"]:hover:not(:disabled, [data-disabled]) { --control-surface-rim: var(--grades-ink); background-color: var(--grades-sunk); }
.grades-seat { display: inline-flex; align-items: center; gap: 8px; min-block-size: 32px; padding: 0 12px; border: 1px solid var(--grades-edge); background: var(--grades-paper); color: var(--grades-ink); white-space: nowrap; cursor: pointer; transition: border-color var(--duration-control) var(--ease-standard), background-color var(--duration-control) var(--ease-standard); }
.grades-seat:hover, .grades-seat[aria-expanded="true"] { border-color: var(--grades-ink); background: var(--grades-sunk); }
.edd-door.edd-door { --control-surface-bg: transparent; display: inline-flex; min-block-size: 36px; inline-size: auto; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; box-shadow: none; color: var(--foreground); transition: background-color 120ms; }
.edd-door.edd-door:hover:not(:disabled) { background: color-mix(in oklab, var(--foreground) 6%, var(--background)); }
/* its chosen chip and its check, as the letter leaves them */
.grades-page .glass-chip { min-block-size: 28px; padding: 3px 10px; border: 1px solid var(--grades-edge); background-color: var(--grades-card); background-image: none; color: var(--grades-ink); box-shadow: none; }
.grades-page .glass-chip--interactive:hover:not(:disabled, [data-disabled], [data-state="on"]) { border-color: var(--grades-ink); background-color: var(--grades-sunk); }
.grades-page .glass-chip[data-selectable]::after { all: unset; content: ""; order: -1; flex: none; inline-size: 0; block-size: 12px; margin-inline-end: -6px; background: currentColor; opacity: 0; mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='square'%3E%3Cpath d='M2 6.5l2.7 2.7L10 3.6'/%3E%3C/svg%3E") center / 12px 12px no-repeat; }
.grades-page .glass-chip[data-selectable][data-state="on"] { border-color: var(--grades-ink); background-color: var(--grades-ink); color: var(--grades-paper); }
.grades-page .glass-chip[data-selectable][data-state="on"]::after { inline-size: 12px; margin-inline-end: 0; opacity: 1; }
/* gaggle, as the letter leaves it */
.r-ls__later { padding-inline: 0.75rem; }
.r-ls__later::after { content: "\2191"; order: -1; }
/* fourier */
.like-btn { min-height: 1.5rem; padding: 0.25rem 0.375rem; gap: 0.25rem; font-size: 0.8125rem; line-height: inherit; color: var(--muted-foreground); background: transparent; }
.like-btn:hover, .like-btn[aria-pressed="true"] { color: #c0392b; background: transparent; }
.dark .like-btn:hover, .dark .like-btn[aria-pressed="true"] { color: #ff8f80; }
.paper-search-action-btn { display: flex; align-items: center; justify-content: center; padding: 0.15rem; border: none; background: none; color: var(--muted-foreground); cursor: pointer; border-radius: var(--radius-xs); transition: color 0.12s var(--ease-standard), background-color 0.12s var(--ease-standard); }
.paper-search-action-btn:hover { color: var(--foreground); background: color-mix(in srgb, var(--muted) 50%, transparent); }
.filter-toggle[data-active] { color: var(--foreground); background: color-mix(in srgb, var(--foreground) 8%, transparent); }
.toc-link[aria-current] { color: #7a4de0; }
.dark .toc-link[aria-current] { color: #c3aef5; }
@media (hover: hover) { .toc-link:hover { background: transparent; } .toc-link:not([aria-current]):hover { color: var(--foreground); } .toc-row:has(> .toc-link:not([aria-current]):hover) { background: color-mix(in oklab, var(--foreground) calc(var(--fill-hover) * 100%), transparent); } }
.hue-chip { --chip-hue: #7a4de0; }
.hue-chip[data-state="on"] { background-color: color-mix(in srgb, var(--chip-hue) 12%, transparent); color: color-mix(in oklab, var(--chip-hue) 75%, var(--foreground)); }
.hue-chip[data-state="on"]:hover:not(:disabled) { background-color: color-mix(in srgb, var(--chip-hue) 16%, transparent); }
/* the invitation */
.dark .paper { --ink: #efe6d2; --head-ink: #efe6d2; background: #2a221b; }
.paper { --ink: #3a2c1e; --btn-fill: #55652f; --btn-ink: #fbf6e8; --gilt-body: #b08d3e; --head-ink: #3a2c1e; background: #f6efdf; padding: 8px; }
.details-action { --button-size: 3rem; min-inline-size: 0; padding-inline: 0.25rem; letter-spacing: 0; white-space: nowrap; text-decoration: none; }
.details-directions { --glass-capsule-fill: transparent; --button-ink: var(--ink); background: none; }
@media (hover: hover) { .details-directions:hover { --glass-capsule-fill: oklch(from var(--ink) l c h / 0.07); } }
.faces-switch { gap: 0.5rem; min-block-size: 2.75rem; padding-inline: 1rem 1.125rem; border-radius: 999px; color: var(--head-ink); transition: background-color 233ms ease-out, color 233ms ease-out; }
.faces-switch[data-on] { background: var(--head-ink); color: #f6efdf; }
.dark .faces-switch[data-on] { color: #2a221b; }
.rsvp-form .toggle-group__item { border-radius: 999px; }
@media (hover: hover) { .rsvp-form .toggle-group__item:hover { background-color: oklch(from var(--btn-fill) l c h / 0.1); } }
.rsvp-form .toggle-group__item[data-state="on"], .rsvp-form .toggle-group__item[data-state="on"]:hover { border-color: var(--gilt-body); background-color: var(--btn-fill); color: var(--btn-ink); }
/* the invitation's theme button, as the letter leaves it */
.theme { display: grid; place-items: center; color: oklch(52% 0.11 80); opacity: 1; transition: background-color 180ms; }
@media (hover: hover) { .theme:hover { background: oklch(from var(--foreground) l c h / 0.05); } }
.theme:active { background: oklch(from var(--foreground) l c h / 0.12); }
.theme > svg { display: none; }
.theme::before, .theme::after { all: unset; content: ""; grid-area: 1 / 1; inline-size: 1.5rem; block-size: 1.5rem; background: currentColor; mask: radial-gradient(closest-side, #000 90%, transparent); }
:root:not(.dark) .theme::after, :root.dark .theme::before { opacity: 0; rotate: 90deg; scale: 0.4; }
/* atlas, its attribute as corners-1200 renames it */
.facet-row .range-facet__preset[data-selectable] { padding-inline: 0.625rem; border: 1px solid color-mix(in oklab, var(--foreground) 46%, var(--card)); border-radius: 6px; background-image: none; background-color: transparent; color: var(--foreground); }
.facet-row .range-facet__preset[data-selectable]::after { display: none; }
.facet-row .range-facet__preset[data-selectable]:hover { background-color: color-mix(in oklab, var(--foreground) 7%, transparent); }
.facet-row .range-facet__preset[data-selectable][data-state="on"] { border-color: var(--foreground); background-color: var(--foreground); color: var(--background); }
.readout-drill__verb--on { color: var(--foreground); background: color-mix(in oklab, var(--accent, var(--focus-ring-color)) 16%, transparent); }
.dock-search-palette__row.command__item { --menu-row-lift: 0px; background: transparent; color: inherit; flex: none; gap: 0.75rem; min-block-size: 2.75rem; padding: 0.375rem 0.75rem; border-radius: 6px; }
.dock-search-palette__row.command__item[data-highlighted] { background: color-mix(in oklab, var(--foreground) 9%, transparent); }
/* slides */
.turnbank__item { --m-cyan: #1fa7b8; --m-cyan-ink: #0d6a77; display: grid; width: 100%; height: auto; border-radius: var(--radius-lg); padding: 7px 11px; border: 1.5px solid color-mix(in srgb, var(--m-cyan-ink) 22%, transparent); background: color-mix(in srgb, var(--m-cyan) 6%, transparent); color: var(--foreground); transition: border-color 160ms ease, background-color 160ms ease; }
.turnbank__item:hover { border-color: color-mix(in srgb, var(--m-cyan-ink) 50%, transparent); background: color-mix(in srgb, var(--m-cyan) 12%, transparent); }
.turnbank__item[data-state="on"] { border-color: var(--m-cyan-ink); background: color-mix(in srgb, var(--m-cyan) 18%, transparent); }
/* value.js */
.space-trigger { background: none; border: none; box-shadow: none; color: #7a4de0; padding: 0 0 0.095em; font-size: 42px; transition: color 150ms; }
</style>
