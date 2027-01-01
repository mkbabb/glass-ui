// The pages `dock-bar.browser.test.ts` reads: a bar on a phone. `window.loops` counts the
// browser's "ResizeObserver loop" errors, `window.said` what each dock's status line was set to.
import "../../presentations/presentations.fixture.css";
import { createApp, h, ref, type VNode } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { PagerDots } from "@glass/components/pager-dots";
import { SegmentedTabs } from "@glass/components/tabs";

const icon = () => h("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, [h("circle", { cx: 12, cy: 12, r: 8 })]);
const view = ref("Map");
const seat = (name: string) =>
    h(DockControl, { key: name, shape: "tab", "aria-current": view.value === name ? "page" : undefined, onClick: () => (view.value = name) }, () => name);
const names = ref(["Overview", "Plans", "Rooms", "Notes"]);

const PAGES: Record<string, () => VNode[]> = {
    strip: () => [
        h(GlassDock, { collapse: false }, () => [
            h(DockControl, { "aria-label": "Home" }, icon),
            h(SegmentedTabs, { modelValue: names.value[0], responsive: true, "aria-label": "Section", options: names.value.map((n) => ({ label: n, value: n })) }),
        ]),
    ],
    count: () => [
        h(GlassDock, { collapse: false }, () => [
            h(DockControl, { id: "plain", "aria-label": "Filters" }, icon),
            h(DockControl, { id: "one", "aria-label": "Filters, 3 on" }, () => [icon(), h("span", { "data-count": "" }, "3")]),
            h(DockControl, { id: "many", "aria-label": "Filters, 128 on" }, () => [icon(), h("span", { "data-count": "" }, "128")]),
        ]),
    ],
    // A row that scrolls, its places with a count; and a row of words with one.
    counted: () => [
        h(GlassDock, { collapse: false }, () =>
            Array.from({ length: 8 }, (_, i) =>
                h(DockControl, { key: i, id: `p${i}`, "aria-label": `Place ${i}`, "aria-current": view.value === String(i) || (i === 0 && view.value === "Map") ? "page" : undefined, onClick: () => (view.value = String(i)) }, () => [icon(), i % 2 ? h("span", { "data-count": "" }, i === 3 ? "3" : i === 5 ? "128" : "12") : null]))),
    ],
    words: () => [
        h(GlassDock, { collapse: false }, () => ["Map", "Linked"].map((name) =>
            h(DockControl, { key: name, shape: "tab", "aria-current": view.value === name ? "page" : undefined, onClick: () => (view.value = name) }, () => [icon(), h("span", name), h("span", { "data-count": "" }, "12")]))),
    ],
    pager: () => [
        h(GlassDock, { collapse: false, fitContent: true }, () => [
            h(DockControl, { "aria-label": "Previous" }, icon),
            h(PagerDots, { active: 1, count: 9, ring: false, "aria-label": "Pages" }),
            h(DockControl, { "aria-label": "Next" }, icon),
        ]),
    ],
    // More seats than a phone's row holds, with a pager among them, alone and with its number; and a rail of them.
    crowded: () => [false, true].map((number) =>
        h(GlassDock, { key: String(number), collapse: false, "data-crowd": "" }, () => [
            ...[1, 2, 3].map((i) => h(DockControl, { key: i, "aria-label": `Before ${i}` }, icon)),
            h(PagerDots, { active: 1, count: 9, ring: false, "aria-label": "Pages" }, number ? { count: ({ active, count }: { active: number; count: number }) => `${active + 1}/${count}` } : undefined),
            ...[4, 5, 6, 7].map((i) => h(DockControl, { key: i, "aria-label": `After ${i}` }, icon)),
        ])).concat(h("div", { style: "height:60px;display:flex;flex-direction:column", "data-crowd": "", class: "column" }, [
            h("div", { style: "flex:none;height:55px" }), h(PagerDots, { active: 1, count: 9, ring: false, orientation: "vertical", "aria-label": "Pages" })])),
    // A pager its page holds to a few dots, in a box that is as wide as what it holds.
    capped: () => [
        h("div", { id: "holds", style: "display:grid;grid-template-columns:1fr auto 1fr;inline-size:max-content" }, [
            h(PagerDots, { active: 1, count: 18, ring: false, "aria-label": "Pages", style: "grid-column:2;inline-size:max-content;max-inline-size:160px" }),
        ]),
    ],
    wrapped: () => [
        h(GlassDock, { collapse: false }, () =>
            h("div", { style: "display: contents" }, Array.from({ length: 12 }, (_, i) =>
                h(DockControl, { key: i, "aria-label": `Place ${i}`, "aria-current": view.value === String(i) || (i === 0 && view.value === "Map") ? "page" : undefined, onClick: () => (view.value = String(i)) }, icon))),
        ),
    ],
    // One bar: a plate that is a dock, its two rows docks in it, and a third dock beside it. Each shows the view.
    bar: () => [
        h(GlassDock, { collapse: false, run: "plain" }, () =>
            h("div", [1, 2].map((row) => h(GlassDock, { key: row, collapse: false, run: "plain", "data-row": row }, () => ["Map", "List"].map(seat)))),
        ),
        h(GlassDock, { collapse: false }, () => ["Map", "List"].map(seat)),
    ],
};

export function mount(page: string): void {
    const w = window as unknown as { loops: number; said: string[] };
    w.loops = 0;
    w.said = [];
    addEventListener("error", (e) => /ResizeObserver loop/.test(e.message) && w.loops++);
    createApp(() => PAGES[page]!()).mount(document.body.appendChild(document.createElement("main")));
    for (const line of document.querySelectorAll(".dock-run-status"))
        new MutationObserver(() => w.said.push(line.textContent ?? "")).observe(line, { childList: true, characterData: true, subtree: true });
}
/** A font lands as the page stands: every word of the strip is longer. */
export const grow = (): void => void (names.value = names.value.map((n) => `${n} and more`));
