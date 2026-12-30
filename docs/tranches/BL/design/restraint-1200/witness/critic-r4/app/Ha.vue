<script setup lang="ts">
/* Home Assistant's own parts and rules. `rules=old` is its sheet as it stands, `rules=new` is the
   sheet with the lines its letter gives; `sel` adds data-selectable as the Chip's own letter asks. */
import { h, ref } from "vue";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { Button } from "@glass/components/button";
import { chipVariants } from "@glass/components/chip";
const q = new URLSearchParams(location.search), rules = q.get("rules") ?? "new", sel = q.has("sel");
const size = q.get("size") ?? "desk";
/* frontend/src/tiles/chip.ts and tile.ts, their attributes word for word */
const chipAttrs = (shape: "icon" | "pill", on: boolean, tone?: string) => { const toned = tone ?? "var(--primary)"; return {
    class: `${chipVariants({ interactive: true, shape: shape as "icon", size: "lg" })} ${rules === "old" ? "tap-squish " : ""}chip-form bubble`, ...(sel ? { "data-selectable": "" } : { "data-mode": "selectable" }), "data-shape": shape, "data-state": on ? "on" : "off", "data-surface": "glass", "data-backdrop-mode": "static",
    style: on ? { "--tone": toned, "--glass-fill-tint": toned, "--glass-fill-strength": "var(--chip-glass-strength, 12%)" } : { "--tone": toned } }; };
const Tile = (p: { on: boolean; k: string; lamp?: boolean }) => h("button", { ...chipAttrs("icon", p.on, "#e0a030"), type: "button", "aria-pressed": p.on, "data-k": p.k, "data-lamp": p.lamp ? "" : undefined }, h("span", { class: "glyph" }, "T"));
Tile.props = ["on", "k", "lamp"];
const a = ref(true), b = ref(true), c = ref(true);
</script>
<template>
    <main :class="['hp', rules, q.has('moves') ? 'moves' : '']" :data-size="size" style="padding: 24px">
        <div style="display: flex; gap: 24px"><Tile :on="false" k="tile off" /><Tile :on="true" k="tile on" /><Tile :on="true" :lamp="true" k="tile lamp" />
            <Button emphasis="quiet" size="lg" data-press="" data-k="line press">A line</Button><Button emphasis="quiet" size="lg" data-line="" data-k="line renamed">A line</Button></div>
        <!-- floor_fold.ts, a home page's floor -->
        <Collapsible v-model:open="a" class="hp-floor" data-t="home"><div class="hp-floor-head"><CollapsibleTrigger class="hp-floor-name">Up</CollapsibleTrigger></div>
            <CollapsibleContent class="hp-floor-body" force-mount data-t="region"><article v-for="i in 5" :key="i" class="hp-card" style="height: 60px">room {{ i }}</article></CollapsibleContent></Collapsible>
        <!-- Climate.ts, two floors side by side on apx/union-w12 -->
        <div v-if="q.has('climate')" class="hp-climate-floors">
            <Collapsible v-model:open="b" class="hp-floor" data-t="left"><div class="hp-floor-head"><CollapsibleTrigger class="hp-floor-name">Left</CollapsibleTrigger></div>
                <CollapsibleContent class="hp-floor-body" force-mount data-t="region"><section class="hp-warmth"><div style="height: 180px">warm</div></section></CollapsibleContent></Collapsible>
            <Collapsible v-model:open="c" class="hp-floor" data-t="right"><div class="hp-floor-head"><CollapsibleTrigger class="hp-floor-name">Right</CollapsibleTrigger></div>
                <CollapsibleContent class="hp-floor-body" force-mount data-t="region"><section class="hp-warmth"><div style="height: 300px">warm</div></section></CollapsibleContent></Collapsible>
        </div>
        <!-- tiles/floor_head.ts and still.ts on master -->
        <Collapsible default-open class="floor-part" data-t="part"><CollapsibleTrigger>Part</CollapsibleTrigger><CollapsibleContent class="floor-content" data-still="" data-t="region">rooms</CollapsibleContent></Collapsible>
    </main>
</template>
<style>
.bubble { position: relative; --bubble-fill: transparent; }
.bubble::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background-color: var(--bubble-fill); pointer-events: none; transition: background-color 200ms; }
.bubble > .glyph { position: relative; z-index: 1; }
.bubble[data-lamp][data-state="on"]:not([data-gone]) { --bubble-fill: var(--tone); color: #111; }
.bubble[data-lamp]::before { z-index: 1; }
/* the letter's: the disc is the tile's own drawing, so it starts from nothing of glass's and gives the press itself */
.new .bubble::before { all: unset; content: ""; position: absolute; inset: 0; border-radius: inherit; background-color: var(--bubble-fill); pointer-events: none; box-shadow: inset 0 0 0 4rem transparent; transition: background-color 200ms, box-shadow 200ms; }
.new .bubble[data-lamp]::before { z-index: 1; }
.new .bubble:active::before { box-shadow: inset 0 0 0 4rem color-mix(in oklab, currentColor 14%, transparent); }
.hp-floor-body { color: inherit; }
/* master, tiles/css/pages.css:296 to :306 */
.old .hp-floor-body[data-state="closed"] { content-visibility: hidden; block-size: 0; transition: content-visibility var(--spring-present-duration) allow-discrete; }
.old:not([data-size="phone"]) .hp-floor-body { transition: none; animation: none; }
/* the letter's; apx/union-w12 has no rule that stops the motion on a wide page (`moves`) */
.new .hp-floor > [data-state="closed"]:not([data-armed]) > .hp-floor-body { content-visibility: hidden; }
.new:not([data-size="phone"], .moves) .hp-floor > [data-slot="collapsible-content"] { transition: none; }
/* union-w12, tiles/css/pages_wide.css:114 to :127 */
.hp-climate-floors { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-items: stretch; }
.hp-climate-floors > * { display: grid; grid-template-rows: auto minmax(0, 1fr); }
.hp-climate-floors :is(.hp-floor-body, .hp-warmth) { block-size: 100%; }
.hp-warmth { background: color-mix(in oklab, var(--foreground) 10%, transparent); }
/* master, tiles/css/head.css:141 */
.old .floor-part > .floor-content[data-state="open"][data-still],
.new .floor-part > [data-slot="collapsible-content"][data-state="open"][data-still] { overflow: visible; }
</style>
