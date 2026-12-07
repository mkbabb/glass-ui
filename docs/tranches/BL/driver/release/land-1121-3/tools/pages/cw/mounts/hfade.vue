<script setup lang="ts">
// Home Assistant's lit capsule in a shadow root, as its frontend adopts glass's sheet (hassio-config
// apx/ui-r16, frontend/src/core/sheet.ts: each bare `:root` selector also names `:host`; the capsule's
// attributes as tiles/chip.ts and capsule.ts set them), for the selection's fade under Reduce Motion.
// Host `as-is` takes the house's rewrite alone. Host `paired` also pairs glass's reduced-motion gate,
// `:where(:root:not([data-glass-scheme-flip]))`, with `:host`, as the note to the house suggests.
import { onMounted, ref } from "vue";
import { chipVariants } from "@glass/components/chip";

const asIs = ref<HTMLElement>();
const paired = ref<HTMLElement>();
const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
const GATE = /:where\(:root:not\(\[data-glass-scheme-flip\]\)\)/g;
const HOUSE = `
.dark .chip-form { --accent-band-strength: 12%; }
.switches { display: flex; flex-direction: column; gap: 16px; padding: 20px; }
.tile > .tile-name { position: relative; z-index: 1; }
`;
const LAMP = "oklch(0.840 0.115 64.3)";

function mount(el: HTMLElement, id: string, pair: boolean) {
    const root = el.attachShadow({ mode: "open" });
    let css = "";
    for (const sheet of [...document.styleSheets]) {
        try {
            for (const rule of [...sheet.cssRules]) if (!(rule instanceof CSSPropertyRule)) css += rule.cssText + "\n";
        } catch {}
    }
    css = css.replace(BARE_ROOT, ":root,:host");
    if (pair) css = css.replace(GATE, ":where(:root:not([data-glass-scheme-flip]), :host)");
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css + HOUSE);
    root.adoptedStyleSheets = [sheet];
    const box = document.createElement("div");
    box.className = document.documentElement.classList.contains("dark") ? "glass-root dark" : "glass-root";
    const row = document.createElement("div");
    row.className = "switches";
    const b = document.createElement("button");
    b.type = "button";
    b.id = id;
    b.className = `${chipVariants({ interactive: true, shape: "pill", size: "lg" })} tap-squish chip-form device tile`;
    Object.assign(b.dataset, { mode: "selectable", shape: "pill", state: "off", surface: "glass", backdropMode: "static" });
    b.style.setProperty("--tone", LAMP);
    b.setAttribute("aria-pressed", "false");
    const name = document.createElement("span");
    name.className = "tile-name";
    name.textContent = "Kitchen counter lamp";
    b.append(name);
    row.append(b);
    box.append(row);
    root.append(box);
}

onMounted(() => {
    mount(asIs.value!, "as-is", false);
    mount(paired.value!, "paired", true);
});
</script>
<template>
    <div class="m-page" data-ready>
        <div ref="asIs" data-host="as-is" />
        <div ref="paired" data-host="paired" />
    </div>
</template>
