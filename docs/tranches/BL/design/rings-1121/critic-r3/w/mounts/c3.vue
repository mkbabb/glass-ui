<script setup lang="ts">
// The round 3 critic's cells.
// 1. Home Assistant's capsules and a lit bubble as its frontend draws them (hassio-config at
//    hassos/master e191ce167: tiles/capsule.ts, chip.ts, css/rows.css, css/bubble.css, css/marks.css,
//    css/plants.css), in a shadow root that adopts this page's sheet with the house's bare-`:root`
//    rewrite, `.dark` on a box inside the root. Each lead holds a real stroked glyph in currentColor,
//    as `glyphs.ts` draws it, so the glyph's ink is the tile's inherited colour.
// 2. A grow light under a Today row's pointer (`plants.css`: a 2 px plant outline 2 px inside the
//    capsule while `data-edge` is set), so the edge's way out can be read frame by frame.
// 3. A FadingScroll strip of solid blocks, read at rest and focused.
// 4. A destructive quiet toggle that is on, on the page and on a light card.
import { onMounted, ref } from "vue";
import { chipVariants } from "@glass/components/chip";
import { FadingScroll } from "@glass/components/fading-scroll";
import { Button } from "@glass/components/button";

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
    row.append(capsule("c-lit", "Entryway Light", true, "oklch(0.840 0.115 64.3)"));
    row.append(capsule("c-fan", "Bedroom Fan", true));
    row.append(capsule("c-off", "Cabinet Lights", false));
    const bub = document.createElement("button");
    bub.type = "button";
    bub.id = "c-bub";
    attrs(bub, "icon", true, undefined);
    bub.className += " bubble";
    bub.append(glyph());
    row.append(bub);
    const plant = document.createElement("div");
    plant.className = "plant-room switches";
    const grow = capsule("c-plant", "Grow lights", false);
    grow.dataset.edge = "";
    plant.append(grow);
    box.append(row, plant);
    root.append(box);
    window.__m = {
        edge: (on: unknown) => {
            if (on) grow.dataset.edge = "";
            else delete grow.dataset.edge;
        },
    };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div id="c-host" ref="host"></div>
        <div style="background: #fff; padding: 16px">
            <FadingScroll id="c-fs" axis="x" aria-label="Strip" style="inline-size: 16rem">
                <div style="display: flex; gap: 0; inline-size: 48rem; block-size: 40px">
                    <span v-for="n in 24" :key="n" style="flex: none; inline-size: 2rem; block-size: 40px; background: #000"></span>
                </div>
            </FadingScroll>
        </div>
        <div style="display: flex; gap: 32px; align-items: center; padding: 24px">
            <Button id="c-dq-on-page" emphasis="quiet" tone="destructive" aria-pressed="true" style="inline-size: 9rem">Mute page</Button>
        </div>
        <div class="glass-resting" style="display: flex; gap: 32px; align-items: center; padding: 28px; border-radius: 24px; margin: 8px 24px">
            <Button id="c-dq-on-card" emphasis="quiet" tone="destructive" aria-pressed="true" style="inline-size: 9rem">Mute card</Button>
        </div>
    </div>
</template>
