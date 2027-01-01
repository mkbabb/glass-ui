// A phone page whose button at the foot opens a sheet with two stops. Built by `presentations/harness.ts`.
import { createApp, defineComponent, h, reactive } from "vue";
import { Dialog, DialogFooter, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import "../presentations/presentations.fixture.css";

const state = reactive({ open: false, rung: 0.46 as number | null, settled: [] as string[], origin: true, grow: true, foot: false });
const ROWS = ["Durham", "Wake", "Orange", "Chatham", "Johnston", "Person", "Granville", "Harnett", "Lee", "Moore", "Nash", "Wilson"];

function mount(dark = false): void {
    document.documentElement.classList.toggle("dark", dark);
    const button = () => (state.origin ? document.getElementById("filters") : null);
    const Page = defineComponent(() => () => [
        h("ol", { style: "margin:0;padding:24px 16px;list-style:none" }, ROWS.concat(ROWS).map((r, i) => h("li", { key: i, style: "padding:14px 0;border-bottom:1px solid color-mix(in srgb,currentColor 18%,transparent);display:flex;justify-content:space-between" }, [h("span", r), h("b", `${40 + ((i * 7) % 50)}%`)]))),
        h("button", { id: "filters", class: "glass-floating", style: "position:fixed;left:315px;top:771px;width:56px;height:56px;border-radius:28px;display:grid;place-items:center", onClick: () => (state.open = true) },
            h("svg", { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round" }, h("path", { d: "M4 7h16M7 12h10M10 17h4" }))),
        h(Dialog, { open: state.open, "onUpdate:open": (on: boolean) => (state.open = on), ...(state.grow ? { origin: button } : {}) }, () =>
            h(SheetContent, { side: "bottom", detents: [0.46, 0.76], detent: state.rung, "onUpdate:detent": (at: number | null) => (state.rung = at), style: "left:8px;right:8px;bottom:8px", onSettle: (at: string) => void state.settled.push(at) }, () => [
                h(DialogHeader, null, () => h(DialogTitle, null, () => "Filters")),
                h("div", ROWS.map((r) => h("label", { key: r, style: "display:flex;gap:12px;padding:10px 0" }, [h("input", { type: "checkbox" }), r]))),
                state.foot ? h(DialogFooter, null, () => h("button", "Done")) : null,
            ]),
        ),
    ]);
    createApp(Page).mount(document.body.appendChild(document.createElement("main")));
}
(window as unknown as { fixture: unknown }).fixture = { mount, state };
