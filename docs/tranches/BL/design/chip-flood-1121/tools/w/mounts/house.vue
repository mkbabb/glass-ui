<script setup lang="ts">
// Home Assistant's lit pills as its frontend draws them (hassio-config apx/ui-r16 at bb799ca34:
// frontend/src/tiles/chip.ts `chipAttrs`, capsule.ts, and the rules of tiles/css/rows.css for these
// parts, copied as written), on the house's card in each scheme. Plants: three pills, each alone on
// its line, in the plant glow. Lamps: a wrapping row in the rig's evening glows, and one lamp off.
// A lit icon Chip that is not a lamp: the car's cabin (car.ts), its glyph the house's `glyph("car")`
// in the Chip's ink above the flood (bubble.css `.bubble > .glyph`, marks.css `.glyph`), in the
// air tone (theme_house.ts `air-bright`). [data-w] = "house:<case>:<on|off>".
import { chipVariants } from "@glass/components/chip";

type Tile = { w: string; name: string; tone?: string; warn?: boolean };
const PLANT = "oklch(0.85 0.15 135)";
const PLANTS: Tile[] = [
    { w: "plant1", name: "Fierce Diety’s Mask", tone: PLANT, warn: true },
    { w: "plant2", name: "Fridge", tone: PLANT, warn: true },
    { w: "plant3", name: "Shelf 1", tone: PLANT, warn: true },
];
const LAMPS: Tile[] = [
    { w: "lamp1", name: "Entryway Light", tone: "oklch(0.840 0.115 64.3)" },
    { w: "lamp2", name: "Desk Lamp", tone: "oklch(0.840 0.113 84.2)" },
    { w: "lamp3", name: "Penguin Light", tone: "oklch(0.840 0.093 43.4)" },
    { w: "lamp4", name: "Jenny Light", tone: "oklch(0.840 0.105 172.0)" },
    { w: "lamp5", name: "Hey Lamp", tone: "oklch(0.840 0.094 300.4)" },
    { w: "lamp6", name: "Porch Light" },
];
const attrs = (shape: "pill" | "icon", t: Tile) => {
    const on = t.tone !== undefined;
    const toned = t.tone ?? "var(--primary)";
    return {
        class: `${chipVariants({ interactive: true, shape, size: "lg" })} tap-squish chip-form device tile`,
        "data-mode": "selectable",
        "data-shape": shape,
        "data-state": on ? "on" : "off",
        "data-surface": "glass",
        "data-backdrop-mode": "static",
        "aria-pressed": on ? "true" : "false",
        "data-w": `house:${t.w}:${on ? "on" : "off"}`,
        style: on ? { "--tone": toned, "--glass-fill-tint": toned, "--glass-fill-strength": "var(--chip-glass-strength, 12%)" } : { "--tone": toned },
    };
};
const ICON: Tile = { w: "icon", name: "Car", tone: "oklch(0.84 0.11 180)" };
const CAR = ["M4 16.5v-3.2l2-4.8a2 2 0 0 1 1.9-1.3h8.2a2 2 0 0 1 1.9 1.3l2 4.8v3.2", "M3.5 13.3h17M4 16.5h16", "M7.5 16.5v2M16.5 16.5v2"];
</script>
<template>
    <div class="m-page" data-ready>
        <div class="h-card">
            <div v-for="t in PLANTS" :key="t.w" class="switches">
                <button type="button" v-bind="attrs('pill', t)">
                    <span class="bubble capsule-lead"><span class="h-glyph" /></span>
                    <span class="tile-name" :title="t.name">{{ t.name }}</span>
                    <span v-if="t.warn" class="h-warn" />
                </button>
            </div>
            <div class="switches">
                <button v-for="t in LAMPS" :key="t.w" type="button" v-bind="attrs('pill', t)">
                    <span class="bubble capsule-lead"><span class="h-glyph" /></span>
                    <span class="tile-name" :title="t.name">{{ t.name }}</span>
                </button>
            </div>
            <div class="switches">
                <button type="button" v-bind="attrs('icon', ICON)" class="bubble" aria-label="Car"><svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path v-for="d in CAR" :key="d" :d="d" /></svg></button>
            </div>
        </div>
    </div>
</template>
<style>
.h-card { --space-body: 12px; --space-residue: 4px; --pill-name-pad-block: 8px; --pill-name-pad-end: 16px; --touch-target: 44px; font-size: 14px; display: grid; gap: 8px; padding: 16px; border-radius: 24px; background: rgb(253 245 236); }
.dark .h-card { background: rgb(53 42 34); }
.h-glyph { display: inline-block; inline-size: 20px; block-size: 20px; border-radius: 6px; background: currentColor; opacity: 0.7; }
.h-warn { display: inline-block; inline-size: 18px; block-size: 18px; rotate: 45deg; border-radius: 4px; background: oklch(0.8 0.16 75); position: relative; z-index: 1; }
/* rows.css, as written */
.switches { display: flex; flex-wrap: wrap; gap: 12px; }
.switches > .tile {
    flex: 0 1 auto;
    max-width: 100%;
    min-width: 0;
    border-radius: 9999px;
    gap: calc(var(--space-body) - var(--space-residue));
    min-block-size: var(--touch-target);
    padding-block: 0;
    padding-inline: var(--space-residue) var(--pill-name-pad-end);
    align-self: center;
}
.switches > .tile:only-child,
.switches > .tile:first-child:last-child { flex: 1 1 100%; }
.switches > .tile.glass-chip--icon { flex: none; padding: 0; }
.tile > .capsule-lead { inline-size: 36px; block-size: 36px; display: inline-grid; place-items: center; flex: none; }
.switches > .tile > .tile-name {
    flex: 1;
    min-width: 0;
    display: block;
    text-align: start;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding-block: var(--pill-name-pad-block);
}
.tile > :is(.capsule-lead, .tile-name) { position: relative; z-index: 1; }
.switches > .tile[data-state="on"] > .tile-name { color: var(--accent-ink); }
.dark .chip-form { --accent-band-strength: 12%; }
/* marks.css and bubble.css, as written, for the car's glyph */
.bubble { position: relative; }
.glyph { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; overflow: visible; }
.bubble > .glyph { inline-size: 24px; block-size: 24px; position: relative; z-index: 1; }
</style>
