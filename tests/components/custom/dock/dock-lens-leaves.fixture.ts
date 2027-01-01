// The page GlassDock.lens-leaves.browser.test.ts drives: a dock whose places are one face of a
// layer group, as on a site that shows each page's own tools once it is chosen. A choice shows
// the tools (`layer`), folds the dock (`fold`), takes the chosen seat out (`seat`), or takes the
// whole dock out, faded by the site (`dock`). `side` folds a side dock, which keeps its chosen icon.
// `none` leaves the row as it is.

import "./dock-host.fixture.css";
import { createApp, h, nextTick, ref, Transition, type ComponentPublicInstance } from "vue";
import { DockControl, DockLayer, DockLayerGroup, GlassDock } from "@glass/components/dock";

export type Leaving = "layer" | "fold" | "seat" | "dock" | "side" | "none";
const DRAWN = ["M4 4h16", "M4 8h16", "M4 12h16", "M4 16h16", "M4 20h16"];
const icon = (d: string) => h("svg", { viewBox: "0 0 24 24", width: 16, height: 16, stroke: "currentColor" }, [h("path", { d })]);

export function mount(leaving: Leaving): void {
    const chosen = ref(0);
    const face = ref("places");
    const gone = ref(-1);
    const shown = ref(true);
    let dock: (ComponentPublicInstance & { collapse: () => void }) | null = null;
    const choose = async (i: number) => {
        if (leaving === "seat") return void (gone.value = i);
        chosen.value = i;
        if (leaving === "none") return;
        if (leaving === "dock") shown.value = false;
        else if (leaving === "layer") face.value = "tools";
        else {
            await nextTick();
            dock!.collapse();
        }
    };
    const places = () =>
        DRAWN.map((d, i) =>
            i === gone.value ? null : h(DockControl, { key: i, class: `place-${i}`, "aria-label": `Place ${i}`, "aria-current": chosen.value === i ? "page" : undefined, onClick: () => void choose(i) }, () => icon(d)),
        );
    const host = document.createElement("div");
    document.body.append(host);
    createApp({
        render: () =>
            h("div", { style: leaving === "side" ? "position:fixed;inset:20px auto auto 20px" : "position:fixed;inset:auto 0 40px 0;display:flex;justify-content:center" }, [
                h(Transition, { css: false, onLeave: (el, done) => void (el.animate({ opacity: [1, 0] }, 200).onfinish = done) }, () => !shown.value ? null : h(
                    GlassDock,
                    { ref: (el: unknown) => void (dock = el as typeof dock), orientation: leaving === "side" ? "vertical" : "horizontal", collapse: "open", backdropMode: "static", "aria-label": "Places" },
                    {
                        default: () =>
                            leaving !== "layer"
                                ? places()
                                : h(DockLayerGroup, { active: face.value, showSwitcher: false }, () => [
                                      h(DockLayer, { id: "places" }, places),
                                      h(DockLayer, { id: "tools" }, () => ["Back", "Share"].map((w) => h(DockControl, { key: w, "aria-label": w }, () => icon("M2 2h20v20h-20z")))),
                                  ]),
                        collapsed: () => icon(DRAWN[chosen.value]!),
                    },
                )),
            ]),
    }).mount(host);
}
