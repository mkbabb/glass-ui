// The docks dock-laid.browser.test.ts reads: a side dock of words, two in hosts that grow as they
// open, one with a pad of its own at its sides, a row of things that act with one tool that is off,
// a menu from a dock that sets its icons' size, and one that folds from a row taller than a layer.

import "../../presentations/presentations.fixture.css";
import { createApp, h } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";

const icon = (attrs = {}) => h("svg", { viewBox: "0 0 24 24", ...attrs }, [h("circle", { cx: 12, cy: 12, r: 8 })]);
const words = ["Overview", "School performance", "Funding by district", "Staff", "Downloads"];
const at = (place: string, dock: unknown) => h("div", { style: `position:fixed;${place}` }, [dock as never]);

export function mount(): void {
    const seats = (n: number) => () => Array.from({ length: n }, (_, i) => h(DockControl, { key: i, "aria-label": `${i}` }, () => icon()));
    createApp(() => [
        h("style", ".grows{animation:grows 400ms linear both}@keyframes grows{from{scale:var(--from,.9)}} #pads .dock-run{padding-inline:24px;margin-inline:-24px}"),
        at("left:20px;top:20px", h(GlassDock, { id: "words", orientation: "vertical", collapse: false, style: "width:320px" }, () => words.map((w) => h(DockControl, { key: w, shape: "tab", style: "justify-content:flex-start" }, () => h("span", w))))),
        h("div", { class: "grows", style: "position:fixed;left:400px;top:20px;padding:20px" }, [h(GlassDock, { id: "host", collapse: false }, seats(7))]),
        h("div", { class: "grows", style: "--from:.985;position:fixed;left:780px;top:20px" }, [h(GlassDock, { id: "side-host", orientation: "vertical", collapse: false }, seats(10))]),
        at("left:900px;top:20px", h(GlassDock, { id: "pads", orientation: "vertical", collapse: false }, seats(10))),
        at("left:400px;top:200px", h(GlassDock, { id: "acts", collapse: false }, () => [h(DockControl, { "aria-label": "Find" }, () => icon()), h(DockControl, { "aria-label": "Table", active: false }, () => icon()), h(DockControl, { "aria-label": "Share" }, () => icon())])),
        at("left:400px;top:300px", h(GlassDock, { id: "set", collapse: false }, () => ["Map", "Table"].map((w) => h(DockControl, { key: w, "aria-label": w, active: w === "Map" }, () => icon())))),
        at("left:400px;top:400px", h(GlassDock, { id: "sizes", collapse: false, style: "--dock-icon-glyph-ratio:0.5" }, () => h(DropdownMenu, () => [h(DockTrigger, { for: "dropdown", "aria-label": "More" }, () => icon()), h(DropdownMenuContent, () => h(DropdownMenuItem, () => [icon({ "data-listed": "", style: "width:var(--dock-icon-glyph);height:var(--dock-icon-glyph)" }), "Share"]))]))),
        at("left:400px;top:480px", h(GlassDock, { id: "tall", collapse: "closed", style: "--focus-ring-color:rgb(1, 2, 3)" }, { default: () => ["Map", "Table"].map((w) => h(DockControl, { key: w, shape: "tab", style: "min-height:46px" }, () => h("span", w))), collapsed: () => icon({ style: "width:20px;height:20px" }) })),
        h("i", { id: "outside", style: "position:fixed;width:var(--dock-icon-glyph)" }),
    ]).mount(document.body.appendChild(document.createElement("main")));
}
