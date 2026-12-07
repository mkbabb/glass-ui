<script setup lang="ts">
// Round 4's cells.
// 1. Quiet toggles, destructive and neutral, off and on (`aria-pressed`), on the page and on a light
//    card, read at rest, hovered and held; and the same pair disabled while on.
// 2. Home Assistant's capsules as its frontend draws them (hassos/master e191ce167; built as the round 3
//    critic's c3.vue builds them): a lit lamp capsule, a lit fan with no tone, an unlit capsule and a
//    lit icon bubble, each lead holding a stroked glyph in currentColor; and two grow-light tiles under
//    the plant edge (`plants.css`: a 2 px outline 2 px inside while `data-edge` is set), the second with
//    the line the site note offers (`outline-offset: -2px` on a plant tile that is not keyboard-focused).
import { onMounted, ref } from "vue";
import { Button } from "@glass/components/button";
import { chipVariants } from "@glass/components/chip";

const host = ref<HTMLElement>();
const HOUSE = `
.glyph { fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; overflow: visible; }
:not(.button) > .glyph { inline-size: 20px; block-size: 20px; }
.bubble > .glyph { inline-size: 24px; block-size: 24px; position: relative; z-index: 1; }
.tile > .capsule-lead { inline-size: 36px; block-size: 36px; display: inline-grid; place-items: center; }
.tile > :is(.capsule-lead, .tile-name) { position: relative; z-index: 1; }
.switches > .tile[data-state="on"] > .tile-name { color: var(--accent-ink); }
.dark .chip-form { --accent-band-strength: 12%; }
.switches { display: flex; flex-wrap: wrap; gap: 16px; padding: 20px; align-items: center; }
.bubble { position: relative; --bubble-fill: transparent; }
.bubble::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background-color: var(--bubble-fill); pointer-events: none; }
.plant-room .tile[data-edge]:not(:focus-visible) { outline: 2px solid oklch(0.62 0.15 140); outline-offset: -2px; }
.plant-room.site-fix .tile:not(:focus-visible) { outline-offset: -2px; }
`;
const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
const SVG = "http://www.w3.org/2000/svg";

onMounted(() => {
    const el = host.value!;
    const root = el.attachShadow({ mode: "open" });
    let css = "";
    for (const sheet of [...document.styleSheets]) {
        try {
            for (const rule of [...sheet.cssRules]) if (!(rule instanceof CSSPropertyRule)) css += rule.cssText + "\n";
        } catch {}
    }
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css.replace(BARE_ROOT, ":root,:host") + HOUSE);
    root.adoptedStyleSheets = [sheet];
    const dark = document.documentElement.classList.contains("dark");
    const box = document.createElement("div");
    box.className = dark ? "glass-root dark" : "glass-root";
    const row = document.createElement("div");
    row.className = "switches";
    const glyph = () => {
        const s = document.createElementNS(SVG, "svg");
        s.setAttribute("class", "glyph");
        s.setAttribute("viewBox", "0 0 24 24");
        s.setAttribute("aria-hidden", "true");
        const p = document.createElementNS(SVG, "path");
        p.setAttribute("d", "M4 12h16M12 4v16M6 6l12 12");
        s.append(p);
        return s;
    };
    const attrs = (b: HTMLElement, shape: "pill" | "icon", on: boolean, tone: string | undefined) => {
        const toned = tone ?? "var(--primary)";
        b.className = `${chipVariants({ interactive: true, shape, size: "lg" })} tap-squish chip-form`;
        Object.assign(b.dataset, { mode: "selectable", shape, state: on ? "on" : "off", surface: "glass", backdropMode: "static" });
        b.style.setProperty("--tone", toned);
        if (on) {
            b.style.setProperty("--glass-fill-tint", toned);
            b.style.setProperty("--glass-fill-strength", "var(--chip-glass-strength, 12%)");
        }
    };
    const capsule = (id: string, name: string, on: boolean, tone?: string) => {
        const b = document.createElement("button");
        b.type = "button";
        b.id = id;
        attrs(b, "pill", on, tone);
        b.className += " device tile";
        b.setAttribute("aria-pressed", on ? "true" : "false");
        const lead = document.createElement("span");
        lead.className = "bubble capsule-lead";
        lead.append(glyph());
        const words = document.createElement("span");
        words.className = "tile-name";
        words.textContent = name;
        b.append(lead, words);
        return b;
    };
    row.append(capsule("h-lit", "Entryway Light", true, "oklch(0.840 0.115 64.3)"));
    row.append(capsule("h-fan", "Bedroom Fan", true));
    row.append(capsule("h-off", "Cabinet Lights", false));
    const bub = document.createElement("button");
    bub.type = "button";
    bub.id = "h-bub";
    attrs(bub, "icon", true, undefined);
    bub.className += " bubble";
    bub.append(glyph());
    row.append(bub);
    const plants: Record<string, HTMLElement> = {};
    for (const [id, cls] of [["h-plant", "plant-room switches"], ["h-plant-fix", "plant-room site-fix switches"]]) {
        const room = document.createElement("div");
        room.className = cls;
        const grow = capsule(id, "Grow lights", false);
        grow.dataset.edge = "";
        room.append(grow);
        box.append(room);
        plants[id] = grow;
    }
    box.prepend(row);
    root.append(box);
    window.__m = {
        edge: (id: unknown, on: unknown) => {
            const t = plants[String(id)];
            if (on) t.dataset.edge = "";
            else delete t.dataset.edge;
        },
    };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div class="q-row">
            <Button id="q-dq-off-page" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete page</Button>
            <Button id="q-dq-on-page" emphasis="quiet" tone="destructive" aria-pressed="true" style="inline-size: 9rem">Mute page</Button>
            <Button id="q-nq-off-page" emphasis="quiet" style="inline-size: 9rem">Pin page</Button>
            <Button id="q-nq-on-page" emphasis="quiet" aria-pressed="true" style="inline-size: 9rem">Pinned page</Button>
            <Button id="q-dq-dis-page" emphasis="quiet" tone="destructive" aria-pressed="true" disabled style="inline-size: 9rem">Muted off</Button>
            <Button id="q-nq-dis-page" emphasis="quiet" aria-pressed="true" disabled style="inline-size: 9rem">Pinned off</Button>
        </div>
        <div class="glass-resting q-card">
            <Button id="q-dq-off-card" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete card</Button>
            <Button id="q-dq-on-card" emphasis="quiet" tone="destructive" aria-pressed="true" style="inline-size: 9rem">Mute card</Button>
            <Button id="q-nq-off-card" emphasis="quiet" style="inline-size: 9rem">Pin card</Button>
            <Button id="q-nq-on-card" emphasis="quiet" aria-pressed="true" style="inline-size: 9rem">Pinned card</Button>
            <Button id="q-dq-dis-card" emphasis="quiet" tone="destructive" aria-pressed="true" disabled style="inline-size: 9rem">Muted off</Button>
            <Button id="q-nq-dis-card" emphasis="quiet" aria-pressed="true" disabled style="inline-size: 9rem">Pinned off</Button>
        </div>
        <div id="h-host" ref="host"></div>
    </div>
</template>
<style>
.q-row { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; padding: 24px; }
.q-card { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; padding: 28px; border-radius: 24px; margin: 8px 24px; }
</style>
