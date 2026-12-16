// The smallest page for the dock's edge mix: one GlassDock (the press harness's shape)
// whose host colours come from the query, written as a site writes them, in a sheet on
// `.glass-dock` before the dock mounts. Query: e, c, d, f (the two end knobs,
// --glass-border-dock, --glass-border-floating), theme=dark, mode=static, capsule=1.
// `window.__mix` opens and folds the dock and reads the plate edges.
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";

import GlassDock from "../../src/components/dock/GlassDock.vue";
import DockControl from "../../src/components/dock/DockControl.vue";
import DockSeparator from "../../src/components/dock/DockSeparator.vue";

const q = new URLSearchParams(location.search);
const knobs: Record<string, string> = {
    e: "--dock-plate-expanded-border",
    c: "--dock-plate-collapsed-border",
    d: "--glass-border-dock",
    f: "--glass-border-floating",
};
const decls = Object.entries(knobs)
    .filter(([k]) => q.has(k))
    .map(([k, name]) => `${name}: ${q.get(k)};`)
    .join(" ");
const sheet = document.createElement("style");
sheet.textContent = `@property --mix-share { syntax: "<number>"; inherits: true; initial-value: 0.4; }
.mix-dock.glass-dock { ${decls} }`;
document.head.append(sheet);
document.documentElement.classList.toggle("dark", q.get("theme") === "dark");

const dock = ref<{ expand: () => void; collapse: () => void } | null>(null);
const App = {
    setup() {
        return () =>
            h("div", { style: "position:fixed;inset-inline:0;bottom:24px;display:flex;justify-content:center" }, [
                h(
                    GlassDock,
                    {
                        ref: dock,
                        fitContent: true,
                        collapsedLabel: "open the dock",
                        class: "mix-dock",
                        backdropMode: q.get("mode") === "static" ? "static" : "live",
                    },
                    {
                        persistent: () => h(DockControl, { shape: "icon", "aria-label": "Theme" }, () => "◐"),
                        collapsed: () => h("span", "▢"),
                        ...(q.get("capsule") === "1"
                            ? { capsule: () => h(DockControl, { shape: "icon", "aria-label": "Song" }, () => "♪") }
                            : {}),
                        default: () => [
                            h(DockControl, { "aria-label": "Name" }, () => "✎"),
                            h(DockControl, { "aria-label": "Colour" }, () => "◍"),
                            h(DockSeparator),
                            h(DockControl, { "aria-label": "Book" }, () => "▤"),
                        ],
                    },
                ),
            ]);
    },
};
createApp(App).mount("#app");

const plates = () => [...document.querySelectorAll<HTMLElement>(".mix-dock .dock-plate")];
(window as unknown as { __mix: unknown }).__mix = {
    open: () => dock.value?.expand(),
    fold: () => dock.value?.collapse(),
    // Each plate's top and side edge colours and the scalar it mixes by.
    read: () =>
        plates().map((p) => {
            const cs = getComputedStyle(p);
            return {
                t: cs.getPropertyValue("--dock-expand-t").trim(),
                top: cs.borderTopColor,
                end: cs.borderInlineEndColor,
                start: cs.borderInlineStartColor,
            };
        }),
    // The edge at a forced t, as the release spec reads it.
    at: (t: number) =>
        plates().map((p) => {
            p.style.setProperty("--dock-expand-t", String(t));
            const v = getComputedStyle(p).borderTopColor;
            p.style.removeProperty("--dock-expand-t");
            return v;
        }),
    // The colour a value computes to on a span inside the dock root.
    ref: (value: string) => {
        const span = document.createElement("span");
        span.style.borderTopColor = value;
        document.querySelector(".mix-dock")!.append(span);
        const v = getComputedStyle(span).borderTopColor;
        span.remove();
        return v;
    },
};
