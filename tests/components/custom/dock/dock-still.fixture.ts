// The page GlassDock.still.browser.test.ts drives: a dock with five places, a folded face that
// shows the chosen one, and two seats in a capsule. `standing` is a side dock in a box `length`
// px long, its face the chosen place's own icon; otherwise it is a row whose face is a word.
// `window.choose` chooses a place as a key or a route does.

import "./dock-host.fixture.css";
import { createApp, h, ref, type ComponentPublicInstance } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

type Dock = ComponentPublicInstance & { collapse: () => void; expand: () => void };
export type Page = Window & { dock: Dock; choose: (place: number) => void };

const DRAWN = ["M4 4h16", "M4 8h16", "M4 12h16", "M4 16h16", "M4 20h16"];
const WORDS = ["One", "Two", "The third place", "Four", "Five"];
const icon = (d: string) => h("svg", { viewBox: "0 0 24 24", width: 16, height: 16, stroke: "currentColor" }, [h("path", { d })]);

export function mount(standing: boolean, length: number): void {
    const page = window as unknown as Page;
    const chosen = ref(1);
    page.choose = (place) => (chosen.value = place);
    const seats = () =>
        DRAWN.map((d, i) => h(DockControl, { key: i, "aria-label": WORDS[i], "aria-current": chosen.value === i ? "page" : undefined }, () => icon(d)));
    const box = standing ? `block-size:${length}px` : "align-items:flex-start";
    const host = document.createElement("div");
    document.body.append(host);
    createApp({
        render: () =>
            h("div", { style: `position:fixed;inset:12px auto auto 16px;display:flex;${box}` }, [
                h(
                    GlassDock,
                    {
                        ref: (el: unknown) => void (page.dock = el as Dock),
                        orientation: standing ? "vertical" : "horizontal",
                        collapse: "closed",
                        backdropMode: "static",
                        "aria-label": "Places",
                        collapsedLabel: "Open the places",
                        class: "min-h-0",
                    },
                    {
                        default: seats,
                        collapsed: () => (standing ? icon(DRAWN[chosen.value]!) : h("span", WORDS[chosen.value])),
                        capsule: () => ["Theme", "Settings"].map((word) => h(DockControl, { "aria-label": word }, () => icon("M2 2h20v20h-20z"))),
                    },
                ),
            ]),
    }).mount(host);
}
