// The critic's page: the build seat's harness shape (one GlassDock, the host colours
// written in a sheet before the dock mounts), plus the forms the warning may not see.
// Query: e, c, d, f (the two end knobs, --glass-border-dock, --glass-border-floating);
// theme=dark; mode=static; capsule=1;
// fg=<value>: the site's --foreground (on :root, light and dark);
// reg=<value>: both knobs read one registered <color> holding the value;
// darkonly=1: the e/c/d/f declarations apply only under .dark (a site that mounts light);
// nodock=1: mount no dock (does the page die without one?).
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
const scope = q.has("darkonly") ? ".dark .crit-dock.glass-dock" : ".crit-dock.glass-dock";
let css = `@property --mix-share { syntax: "<number>"; inherits: true; initial-value: 0.4; }\n${scope} { ${decls} }`;
if (q.has("fg")) css += `\n:root, :root.dark { --foreground: ${q.get("fg")}; }`;
if (q.has("reg"))
    css += `\n@property --crit-line { syntax: "<color>"; inherits: true; initial-value: transparent; }
.crit-dock.glass-dock { --crit-line: ${q.get("reg")}; --dock-plate-expanded-border: var(--crit-line); --dock-plate-collapsed-border: var(--crit-line); }`;
const sheet = document.createElement("style");
sheet.textContent = css;
document.head.append(sheet);
document.documentElement.classList.toggle("dark", q.get("theme") === "dark");

const dock = ref<{ expand: () => void; collapse: () => void } | null>(null);
const App = {
    setup() {
        return () =>
            q.has("nodock")
                ? h("p", "no dock")
                : h("div", { style: "position:fixed;inset-inline:0;bottom:24px;display:flex;justify-content:center" }, [
                      h(
                          GlassDock,
                          {
                              ref: dock,
                              fitContent: true,
                              collapsedLabel: "open the dock",
                              class: "crit-dock",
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

const plates = () => [...document.querySelectorAll<HTMLElement>(".crit-dock .dock-plate")];
(window as unknown as { __crit: unknown }).__crit = {
    open: () => dock.value?.expand(),
    fold: () => dock.value?.collapse(),
    read: () =>
        plates().map((p) => {
            const cs = getComputedStyle(p);
            return { t: cs.getPropertyValue("--dock-expand-t").trim(), top: cs.borderTopColor };
        }),
    at: (t: number) =>
        plates().map((p) => {
            p.style.setProperty("--dock-expand-t", String(t));
            const v = getComputedStyle(p).borderTopColor;
            p.style.removeProperty("--dock-expand-t");
            return v;
        }),
    dark: (on: boolean) => document.documentElement.classList.toggle("dark", on),
};
