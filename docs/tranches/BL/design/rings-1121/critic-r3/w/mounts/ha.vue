<script setup lang="ts">
// Home Assistant's device tiles as its frontend draws them (hassio-config, frontend/src/tiles/chip.ts
// and capsule.ts at hassos/master e191ce167), in a shadow root that adopts this page's sheet with the
// house's own rewrite (core/sheet.ts: every bare `:root` also names `:host`) and the house's own
// rules for these parts (tiles/css/rows.css, copied as written). `.dark` sits on the box inside the
// shadow root, as the house's KitBox puts it. Five lamps lit in the rig's evening colours (their
// glow: L 0.84, chroma held to 0.105-0.17, in sRGB) and one tile off; and two lit bubbles as
// tiles/css/bubble.css draws them: one with a state fill on its `::before` (no z-index; the fill's
// ink a stand-in, since the house's tokens are not on this page) and one lamp disc (its `::before`
// at z-index 1, the lamp's own colour).
import { onMounted, ref } from "vue";
import { chipVariants } from "@glass/components/chip";

const host = ref<HTMLElement>();
const LAMPS: [string, string][] = [
    ["Entryway Light", "oklch(0.840 0.115 64.3)"],
    ["Desk Lamp", "oklch(0.840 0.113 84.2)"],
    ["Penguin Light", "oklch(0.840 0.093 43.4)"],
    ["Jenny Light", "oklch(0.840 0.105 172.0)"],
    ["Hey Lamp", "oklch(0.840 0.094 300.4)"],
];
const HOUSE = `
.tile > :is(.capsule-lead, .tile-name) { position: relative; z-index: 1; }
.switches > .tile[data-state="on"] > .tile-name { color: var(--accent-ink); }
.dark .chip-form { --accent-band-strength: 12%; }
.switches { display: flex; flex-wrap: wrap; gap: 12px; padding: 20px; }
.bubble { position: relative; --bubble-fill: transparent; }
.bubble::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background-color: var(--bubble-fill); pointer-events: none; }
.bubble[data-fill="secured"] { --bubble-fill: color-mix(in oklab, oklch(0.62 0.15 150) 30%, transparent); }
.bubble[data-lamp][data-state="on"] { --bubble-fill: var(--tone); }
.bubble[data-lamp]::before { z-index: 1; }
.capsule-lead { display: inline-block; inline-size: 20px; block-size: 20px; border-radius: 50%; background: currentColor; opacity: 0.5; }
`;
const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;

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
    // `?pair=1` also pairs glass's reduced-motion gate with `:host`, the change the note to the
    // house suggests, to read whether its rings then fade under Reduce Motion.
    let scoped = css.replace(BARE_ROOT, ":root,:host");
    if (new URLSearchParams(location.search).get("pair") === "1")
        scoped = scoped.replaceAll(":where(:root:not([data-glass-scheme-flip]))", ":where(:root:not([data-glass-scheme-flip]), :host)");
    sheet.replaceSync(scoped + HOUSE);
    root.adoptedStyleSheets = [sheet];
    const dark = document.documentElement.classList.contains("dark");
    const box = document.createElement("div");
    box.className = dark ? "glass-root dark" : "glass-root";
    const row = document.createElement("div");
    row.className = "switches";
    const tile = (name: string, tone: string | undefined, i: number) => {
        const b = document.createElement("button");
        b.type = "button";
        b.id = `ha-${i}`;
        b.className = `${chipVariants({ interactive: true, shape: "pill", size: "lg" })} tap-squish chip-form device tile`;
        b.dataset.mode = "selectable";
        b.dataset.shape = "pill";
        b.dataset.state = tone ? "on" : "off";
        b.dataset.surface = "glass";
        b.dataset.backdropMode = "static";
        b.setAttribute("aria-pressed", tone ? "true" : "false");
        b.style.setProperty("--tone", tone ?? "var(--primary)");
        if (tone) {
            b.style.setProperty("--glass-fill-tint", tone);
            b.style.setProperty("--glass-fill-strength", "var(--chip-glass-strength, 12%)");
        }
        const lead = document.createElement("span");
        lead.className = "bubble capsule-lead";
        const words = document.createElement("span");
        words.className = "tile-name";
        words.textContent = name;
        b.append(lead, words);
        return b;
    };
    LAMPS.forEach(([n, t], i) => row.append(tile(n, t, i)));
    row.append(tile("Cabinet Lights", undefined, 5));
    const bubble = (i: number, extra: Record<string, string>) => {
        const b = document.createElement("button");
        b.type = "button";
        b.id = `ha-${i}`;
        b.className = `${chipVariants({ interactive: true, shape: "icon", size: "lg" })} tap-squish chip-form bubble`;
        Object.assign(b.dataset, { mode: "selectable", shape: "icon", state: "on", surface: "glass", backdropMode: "static", ...extra });
        b.style.setProperty("--tone", LAMPS[1][1]);
        b.style.setProperty("--glass-fill-tint", LAMPS[1][1]);
        b.style.setProperty("--glass-fill-strength", "var(--chip-glass-strength, 12%)");
        return b;
    };
    row.append(bubble(6, { fill: "secured" }), bubble(7, { lamp: "" }));
    box.append(row);
    root.append(box);
    window.__m = {};
});
</script>
<template>
    <div class="m-page" data-ready>
        <div id="ha-host" ref="host"></div>
    </div>
</template>
