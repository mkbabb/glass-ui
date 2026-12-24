// glass-ui 10.1.2 — the engine witnesses' harness for the declared seat marker (atlas
// G-4, arm b-ii; INBOUND O-102d). One page, one scene per `?scene=`, the real library
// components from `src/` under the demo's own cascade. Imports are relative to `src/`,
// so the same file mounts unchanged on a 10.1.1 tree: that is how each witness is shown
// RED on 10.1.1 and GREEN on 10.1.2.
import "../../demo/demo.css";
import { createApp, defineComponent, h, onUnmounted, ref, type Component } from "vue";

import GlassDock from "../../src/components/dock/GlassDock.vue";
import DockControl from "../../src/components/dock/DockControl.vue";
import DockSeparator from "../../src/components/dock/DockSeparator.vue";
import DockTrigger from "../../src/components/dock/DockTrigger.vue";
import { DarkModeToggle } from "../../src/components/dark-mode-toggle";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "../../src/components/menu";
import { Popover, PopoverContent, PopoverTrigger } from "../../src/components/popover";
import { RadioGroup, RadioGroupItem } from "../../src/components/radio-group";
import { Select, SelectContent, SelectItem } from "../../src/components/select";
import ToggleGroup from "../../src/components/toggle-group/ToggleGroup.vue";
import ToggleGroupItem from "../../src/components/toggle-group/ToggleGroupItem.vue";

const params = new URLSearchParams(location.search);
const scene = params.get("scene") ?? "";
const w = window as unknown as Record<string, unknown>;

/**
 * A focusable stop before and after a dock pinned to the bottom of the viewport, inside
 * a `<form>` when `form` is set.
 */
function page(seats: () => unknown[], form = false) {
    return h(form ? "form" : "div", { style: "padding:24px" }, [
        h("button", { type: "button", "data-witness": "before" }, "before"),
        h(
            "div",
            {
                style: "position:fixed;inset-inline:0;bottom:16px;display:flex;justify-content:center;z-index:var(--z-dock)",
            },
            h(GlassDock, { collapse: false }, seats),
        ),
        h("button", { type: "button", "data-witness": "after", style: "margin-top:24px" }, "after"),
    ]);
}

const scenes: Record<string, Component> = {
    // The atlas shapes that lost Tab order (addendum 1, G-4 census), seated directly in
    // a run between two declared seats: a filter trigger, a gear button, a provenance
    // handle, a year-range input pair (each input its own child) and a dark toggle.
    atlas: defineComponent(() => () =>
        page(() => [
            h(DockControl, { "aria-label": "Play", "data-witness": "seat-0" }, () => "A"),
            h(Popover, () => [
                h(PopoverTrigger, { "aria-label": "Filter", "data-witness": "filter" }, () => "F"),
                h(PopoverContent, { side: "top", "aria-label": "Filter" }, () => "filters"),
            ]),
            h("button", { type: "button", "aria-label": "Settings", "data-witness": "gear" }, "G"),
            h("div", {
                role: "button",
                tabindex: "0",
                "aria-label": "Provenance",
                "data-witness": "handle",
                style: "inline-size:24px;block-size:24px",
            }),
            h("input", { type: "number", value: 2019, "aria-label": "From", "data-witness": "year-from", style: "inline-size:5ch" }),
            h("input", { type: "number", value: 2024, "aria-label": "To", "data-witness": "year-to", style: "inline-size:5ch" }),
            h(DarkModeToggle, { "data-witness": "dark" }),
            h(DockControl, { "aria-label": "Last", "data-witness": "seat-9" }, () => "B"),
        ]),
    ),

    // A run of glass's own seat primitives only, a separator among them.
    declared: defineComponent(() => () =>
        page(() => [
            h(DockControl, { "aria-label": "Play", "data-witness": "seat-0" }, () => "A"),
            h(DockSeparator),
            h(Popover, () => [
                h(DockTrigger, { for: "popover", "aria-label": "Time", "data-witness": "seat-1" }, () => "T"),
                h(PopoverContent, { side: "top", "aria-label": "Time" }, () => "0.42 s"),
            ]),
            h(DockControl, { "aria-label": "Last", "data-witness": "seat-2" }, () => "B"),
        ]),
    ),

    // A run of glass seat primitives inside a `<form>`, the select trigger's Select named:
    // reka renders its native `<select aria-hidden="true" tabindex="-1">` beside the
    // trigger, as a child of the run.
    "form-select": defineComponent(() => {
        const unit = ref("s");
        return () =>
            page(
                () => [
                    h(DockControl, { "aria-label": "Play", "data-witness": "seat-0" }, () => "A"),
                    h(
                        Select,
                        {
                            name: "unit",
                            modelValue: unit.value,
                            "onUpdate:modelValue": (v: string) => (unit.value = v),
                        },
                        () => [
                            h(DockTrigger, { for: "select", "aria-label": "Unit", "data-witness": "seat-1" }, () => unit.value),
                            h(SelectContent, () => [
                                h(SelectItem, { value: "s" }, () => "s"),
                                h(SelectItem, { value: "ms" }, () => "ms"),
                            ]),
                        ],
                    ),
                    h(DockSeparator),
                    h(DockControl, { "aria-label": "Last", "data-witness": "seat-3" }, () => "B"),
                ],
                true,
            );
    }),

    // A consumer's focusable splitter (APG window splitter) between two declared seats:
    // a `role="separator"` child that is not glass's `<DockSeparator>`, so undeclared.
    splitter: defineComponent(() => () =>
        page(() => [
            h(DockControl, { "aria-label": "Play", "data-witness": "seat-0" }, () => "A"),
            h("div", {
                role: "separator",
                tabindex: "0",
                "aria-valuenow": 50,
                "aria-label": "Resize",
                "data-witness": "splitter",
                style: "inline-size:8px;block-size:24px",
            }),
            h(DockControl, { "aria-label": "Last", "data-witness": "seat-2" }, () => "B"),
        ]),
    ),

    // An `aria-hidden` wrapper around a button that still takes Tab, between two declared
    // seats: undeclared (an authoring error, axe `aria-hidden-focus`, but a Tab stop all
    // the same), so the run claims no toolbar over it.
    "hidden-wrapper": defineComponent(() => () =>
        page(() => [
            h(DockControl, { "aria-label": "Play", "data-witness": "seat-0" }, () => "A"),
            h("div", { "aria-hidden": "true" }, [
                h("button", { type: "button", "aria-label": "Hidden", "data-witness": "hid" }, "H"),
            ]),
            h(DockControl, { "aria-label": "Last", "data-witness": "seat-2" }, () => "B"),
        ]),
    ),

    // A consumer seat whose declaration is reactive: a button declared between two
    // DockControls, undeclared by `window.__undeclare()` while it stays mounted.
    reactive: defineComponent(() => {
        const declared = ref(true);
        w.__undeclare = () => (declared.value = false);
        return () =>
            page(() => [
                h(DockControl, { "aria-label": "Play", "data-witness": "seat-0" }, () => "A"),
                h(
                    "button",
                    {
                        type: "button",
                        "aria-label": "Middle",
                        "data-witness": "middle",
                        ...(declared.value ? { "data-glass-dock-seat": "" } : {}),
                    },
                    "M",
                ),
                h(DockControl, { "aria-label": "Last", "data-witness": "seat-2" }, () => "B"),
            ]);
    }),

    // O-101 · DOCK-STALE-EXPANDED-ENDPOINT. A collapsible dock whose full pane is a
    // consumer breakpoint's: 12 seats at >= 768px, 3 below. `?pin=narrow` pins the dock
    // open (`collapse: false`) below the breakpoint and `?pin=wide` above it, so one
    // resize changes the full pane and expands the dock in the same render (value.js's
    // shape). Without `pin` the dock stays collapsible; `window.__expand()` and
    // `window.__collapse()` move it. `?axis=vertical` seats a vertical dock, whose morph
    // reserves `block-size`.
    "stale-endpoint": defineComponent(() => {
        const query = matchMedia("(min-width: 768px)");
        const wide = ref(query.matches);
        const onChange = () => (wide.value = query.matches);
        query.addEventListener("change", onChange);
        onUnmounted(() => query.removeEventListener("change", onChange));
        const pin = params.get("pin");
        const dock = ref<{ expand: () => void; collapse: () => void } | null>(null);
        w.__expand = () => dock.value?.expand();
        w.__collapse = () => dock.value?.collapse();
        return () => {
            const pinned = (pin === "narrow" && !wide.value) || (pin === "wide" && wide.value);
            const count = wide.value ? 12 : 3;
            // In flow, centred on a grid track: a reserved box wider than the viewport
            // overflows the document here, as value.js's dock band did.
            return h("div", { style: "display:grid;justify-content:center;padding-block:24px" }, [
                h(
                    GlassDock,
                    {
                        ref: dock,
                        collapse: pinned ? false : "closed",
                        orientation: params.get("axis") === "vertical" ? "vertical" : "horizontal",
                    },
                    {
                        default: () =>
                            Array.from({ length: count }, (_, i) =>
                                h(
                                    DockControl,
                                    { "aria-label": `Seat ${i}`, "data-witness": `seat-${i}` },
                                    () => String.fromCharCode(65 + i),
                                ),
                            ),
                        collapsed: () => h("span", { "data-witness": "summary" }, "≡"),
                    },
                ),
            ]);
        };
    }),

    // An always-open dock whose run scrolls: `?n=` seats in a viewport-wide fixed host.
    // `?current=N` marks seat N `aria-current`. `window.__tick()` changes seat 1's text;
    // `window.__grow(i)` widens seat i, seat 2 by default, or narrows it again;
    // `window.__current(i)` moves `aria-current` to seat i.
    scroll: defineComponent(() => {
        const n = Number(params.get("n") ?? 20);
        const current = ref(params.get("current"));
        const label = ref("T");
        const wide = ref(new Set<number>());
        w.__tick = () => (label.value += "x");
        w.__current = (seat: number) => (current.value = String(seat));
        w.__grow = (seat = 2) => {
            const next = new Set(wide.value);
            if (!next.delete(seat)) next.add(seat);
            wide.value = next;
        };
        return () =>
            h(
                "div",
                { style: params.get("v") ? "position:fixed;inset-block:0;left:16px;display:flex;align-items:center" : "position:fixed;inset-inline:0;bottom:16px;display:flex;justify-content:center" },
                h(GlassDock, { collapse: false, orientation: params.get("v") ? "vertical" : "horizontal" }, () =>
                    Array.from({ length: n }, (_, i) =>
                        (params.get("wrap") ? (v: any) => h("div", { style: "display:flex" }, [v]) : (v: any) => v)(h(
                            DockControl,
                            {
                                "aria-label": `Seat ${i}`,
                                "data-witness": `seat-${i}`,
                                "aria-current": current.value === String(i) ? "page" : undefined,
                                style: wide.value.has(i) ? "min-inline-size:80px" : undefined,
                            },
                            () => (i === 1 ? label.value : String.fromCharCode(65 + (i % 26))),
                        )),
                    ),
                ),
            );
    }),

    // A collapsible dock with a constant pane of 20 seats (a natural span of 960px), in
    // flow on a centred grid track: at 390 the run scrolls, at 1440 it fits.
    overflow: defineComponent(() => {
        const dock = ref<{ expand: () => void; collapse: () => void } | null>(null);
        w.__expand = () => dock.value?.expand();
        w.__collapse = () => dock.value?.collapse();
        return () =>
            h("div", { style: "display:grid;justify-content:center;padding-block:24px" }, [
                h(
                    GlassDock,
                    { ref: dock, collapse: "closed" },
                    {
                        default: () =>
                            Array.from({ length: 20 }, (_, i) =>
                                h(DockControl, { "aria-label": `Seat ${i}`, "data-witness": `seat-${i}` }, () =>
                                    String.fromCharCode(65 + i),
                                ),
                            ),
                        collapsed: () => h("span", { "data-witness": "summary" }, "≡"),
                    },
                ),
            ]);
    }),

    // critique-b3 D-1 · Q1. A disabled Select's DockTrigger holds the run's stop, ahead of
    // two DockControls. A declared seat stays focusable, so Tab still enters the run.
    "disabled-first": defineComponent(() => () =>
        page(() => [
            h(Select, { disabled: true, modelValue: "s" }, () => [
                h(DockTrigger, { for: "select", "aria-label": "Unit", "data-witness": "seat-0" }, () => "s"),
                h(SelectContent, () => h(SelectItem, { value: "s" }, () => "s")),
            ]),
            h(DockControl, { "aria-label": "Play", "data-witness": "seat-1" }, () => "A"),
            h(DockControl, { "aria-label": "Last", "data-witness": "seat-2" }, () => "B"),
        ]),
    ),

    // critique-b3 D-1 · Q2. A disabled dropdown DockTrigger between two DockControls.
    "disabled-mid": defineComponent(() => () =>
        page(() => [
            h(DockControl, { "aria-label": "Play", "data-witness": "seat-0" }, () => "A"),
            h(DropdownMenu, () => [
                h(DockTrigger, { for: "dropdown", disabled: true, "aria-label": "Menu", "data-witness": "seat-1" }, () => "M"),
                h(DropdownMenuContent, () => h(DropdownMenuItem, () => "item")),
            ]),
            h(DockControl, { "aria-label": "Last", "data-witness": "seat-2" }, () => "B"),
        ]),
    ),

    // critique-b4 D-1. A disabled DockTrigger of each arm (select, dropdown, popover),
    // each by its own `disabled`, then an enabled popover trigger whose hover fill shows
    // the pointer reaches the run.
    "disabled-paint": defineComponent(() => () =>
        page(() => [
            h(DockControl, { "aria-label": "Play", "data-witness": "seat-0" }, () => "A"),
            h(Select, { modelValue: "s" }, () => [
                h(DockTrigger, { for: "select", disabled: true, "aria-label": "Unit", "data-witness": "select" }, () => "s"),
                h(SelectContent, () => h(SelectItem, { value: "s" }, () => "s")),
            ]),
            h(DropdownMenu, () => [
                h(DockTrigger, { for: "dropdown", disabled: true, "aria-label": "Menu", "data-witness": "dropdown" }, () => "M"),
                h(DropdownMenuContent, () => h(DropdownMenuItem, () => "item")),
            ]),
            h(Popover, () => [
                h(DockTrigger, { for: "popover", disabled: true, "aria-label": "Time", "data-witness": "popover" }, () => "T"),
                h(PopoverContent, { side: "top", "aria-label": "Time" }, () => "0.42 s"),
            ]),
            h(Popover, () => [
                h(DockTrigger, { for: "popover", "aria-label": "Live", "data-witness": "live" }, () => "L"),
                h(PopoverContent, { side: "top", "aria-label": "Live" }, () => "live"),
            ]),
        ]),
    ),

    // RadioGroup and ToggleGroup seated directly, between two declared seats.
    composites: defineComponent(() => {
        const radio = ref("x");
        const toggle = ref("x");
        return () =>
            page(() => [
                h(DockControl, { "aria-label": "Play", "data-witness": "seat-0" }, () => "A"),
                h(
                    RadioGroup,
                    {
                        modelValue: radio.value,
                        "onUpdate:modelValue": (v: string) => (radio.value = v),
                        orientation: "horizontal",
                        "aria-label": "Radio",
                        "data-witness": "radio",
                        style: "display:flex;gap:8px",
                    },
                    () => [
                        h(RadioGroupItem, { value: "x", "data-item": "radio-x", "aria-label": "X" }),
                        h(RadioGroupItem, { value: "y", "data-item": "radio-y", "aria-label": "Y" }),
                    ],
                ),
                h(
                    ToggleGroup,
                    {
                        type: "single",
                        modelValue: toggle.value,
                        "onUpdate:modelValue": (v: string) => (toggle.value = v),
                        "aria-label": "Toggle",
                        "data-witness": "toggle",
                    },
                    () => [
                        h(ToggleGroupItem, { value: "x", "data-item": "toggle-x" }, () => "X"),
                        h(ToggleGroupItem, { value: "y", "data-item": "toggle-y" }, () => "Y"),
                    ],
                ),
                h(DockControl, { "aria-label": "Last", "data-witness": "seat-9" }, () => "B"),
            ]);
    }),
};

const Scene = scenes[scene];
if (!Scene) throw new Error(`unknown scene "${scene}"`);
createApp(Scene).mount("#app");
w.__ready = true;
