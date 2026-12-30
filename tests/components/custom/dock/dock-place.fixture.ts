// The page the dock-place browser test drives: a row that holds a title and a dock. `folded` rests
// closed beside a seat of its own that comes and goes (`window.seat`), its folded face a word and a
// 14 px glyph, 12 px shorter than the row it opens to; `faces` is open and changes between two faces
// of two lengths, centred in its row (`window.swap`); `kept` is `faces` with a Back button before the
// two and a toggle after them in the same seat, and a seat of its own that comes and goes. `window.push` puts a 40 px block above the row, or
// takes it away, in the page's own state, so it can land in one flush with a change.

import "./dock-host.fixture.css";
import { createApp, h, nextTick, ref } from "vue";
import { DockControl, DockCrossfade, DockLayer, GlassDock } from "@glass/components/dock";

export type Form = "folded" | "faces" | "kept";
export type Page = Window & { seat?: () => Promise<void>; swap?: () => Promise<void>; push?: () => void };

export function mount(form: Form): void {
    const page = window as Page;
    const seated = ref(false);
    const face = ref("short");
    const pushed = ref(false);
    page.push = () => void (pushed.value = !pushed.value);
    page.seat = () => ((seated.value = !seated.value), nextTick());
    page.swap = () => ((face.value = face.value === "short" ? "long" : "short"), nextTick());
    const seat = (id: string) => h(DockControl, { key: id, "aria-label": id }, () => h("span", { class: "ink", "data-ink": id }, id[0]));
    const faces = () =>
        h(DockCrossfade, { active: face.value }, () => [
            h(DockLayer, { id: "short", label: "Short" }, () => [seat("Grid")]),
            h(DockLayer, { id: "long", label: "Long" }, () => [seat("One"), seat("Two"), seat("Three")]),
        ]);
    const dock = () =>
        form === "folded"
            ? h(GlassDock, { "aria-label": "figure", collapse: "closed", expandOn: "press", style: "--dock-padding-block: 0.25rem" }, {
                  persistent: () => [seated.value ? seat("Table") : null, h("div", { style: "display:flex;block-size:46px;align-items:center" }, [seat("Enlarge")])],
                  default: () => [h("div", { style: "display:flex;block-size:56px;align-items:center" }, [seat("Sort")]), seat("Theme")],
                  collapsed: () => h("span", { class: "ink", "data-ink": "face", style: "display:inline-flex;align-items:center;gap:4px;padding-inline:8px" }, [h("span", { class: "ink", "data-ink": "word" }, "Week"), h("svg", { width: 14, height: 14 })]),
              })
            : h(GlassDock, { "aria-label": "figure", collapse: "open", fitContent: true }, () =>
                  [
                      h("div", { style: "display:flex" }, form === "kept" ? [seat("Back"), h("div", { style: "display:flex" }, [faces(), seat("Toggle")])] : [faces()]),
                      seated.value ? seat("New") : null,
                  ],
              );
    const host = document.body.appendChild(document.createElement("main"));
    createApp(() => [
        pushed.value ? h("div", { style: "block-size:40px" }) : null,
        h("div", { id: "row", style: "position:sticky;top:0;display:flex;align-items:center;justify-content:center;gap:12px;padding:24px 8px" }, [h("b", "Wages"), dock()]),
        h("div", { style: "block-size:3000px" }),
    ]).mount(host);
}
