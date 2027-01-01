// The page the placed-dock witness reads: a folded bar in a wrapper as wide as the bar, which the
// page centres, with a menu among the seats it keeps; a dock of places with a strip; and docks
// whose separator ends a region, or ends an element of the page's inside one.

import "../../presentations/presentations.fixture.css";
import { createApp, h, nextTick, ref } from "vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";
import { SegmentedTabs } from "@glass/components/tabs";

const bar = ref<{ expand(): void; collapse(): void }>();
/** Open or fold the bar, and hold it in the first frame of its travel. */
export async function turn(open: boolean): Promise<void> {
    bar.value![open ? "expand" : "collapse"]();
    await nextTick();
    for (const a of document.getAnimations()) if (!(a instanceof CSSTransition)) a.pause(), (a.currentTime = 0);
}
export const land = (): void => document.getAnimations().forEach((a) => a.playState === "paused" && a.finish());

/** A rail in a wrapper that sticks, on a page long enough to scroll. */
const seats = ref(["Plan", "Maps", "Notes"]);
export async function join(): Promise<void> {
    seats.value = [...seats.value, "Team"];
    await nextTick();
    await nextTick();
    for (const a of document.getAnimations()) if (!(a instanceof CSSTransition)) a.pause(), (a.currentTime = 0);
}

const dots = () => h("svg", { viewBox: "0 0 24 24", fill: "currentColor", "data-dots": "" }, [5, 12, 19].map((cx) => h("circle", { cx, cy: 12, r: 2 })));
const place = (name: string, i: number) => h(DockControl, { key: name, shape: "tab", "data-place": name, "aria-current": i === 1 ? "page" : undefined }, () => name);

export function mount(): void {
    const host = document.body.appendChild(document.createElement("main"));
    createApp(() => [
        h("div", { style: "position: fixed; top: 300px; inset-inline: 1rem; margin-inline: auto; width: fit-content" }, [
            h(GlassDock, { id: "bar", ref: bar, collapse: "closed", "aria-label": "Site", collapsedLabel: "Open the pages" }, {
                persistent: () =>
                    h(DropdownMenu, () => [
                        h(DockTrigger, { for: "dropdown", "aria-label": "More", "data-more": "" }, dots),
                        h(DropdownMenuContent, () => ["Share", "Print"].map((n) => h(DropdownMenuItem, { key: n }, () => n))),
                    ]),
                collapsed: () => h("span", { id: "face", style: "padding-inline: 12px" }, "Maps"),
                default: () => ["Plan", "Maps", "Notes", "Team"].map(place),
            }),
        ]),
        h("div", { style: "position: fixed; top: 60px; left: 16px" }, [
            h(GlassDock, { id: "both", collapse: false, "aria-label": "Views" }, () => [
                ...["Day", "Week"].map(place),
                h(SegmentedTabs, { modelValue: "a", "aria-label": "Span", options: ["a", "b", "c"].map((value) => ({ value, label: value.toUpperCase() })) }),
            ]),
        ]),
        ...["inner", "own"].map((id, i) =>
            h("div", { style: `position: fixed; top: ${120 + i * 70}px; left: 16px` }, [
                h(GlassDock, { id, collapse: false, "aria-label": id }, {
                    persistent: () => (i ? [place("Lead", 0), h(DockSeparator)] : [h("span", { style: "display: flex; align-items: center" }, [place("Lead", 0), h(DockSeparator)]), place("Table", 0)]),
                    default: () => ["Plan", "Maps"].map(place),
                }),
            ]),
        ),
        h("div", { style: "height: 3000px; padding-top: 400px; padding-left: 40px" }, [
            h("div", { id: "stuck", style: "position: sticky; top: 200px; width: fit-content" }, [
                h(GlassDock, { id: "rail", collapse: false, orientation: "vertical", "aria-label": "Rail" }, () => seats.value.map(place)),
            ]),
        ]),
    ]).mount(host);
}
