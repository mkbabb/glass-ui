// glass-ui U/B7 G1 — the shape-and-glide witnesses' harness. One page, one scene per
// `?scene=`, the real library components from `src/` under the demo's own cascade.
// Imports are relative to `src/`, so the same file mounts unchanged on the 10.1.1 tag:
// that is how each witness is shown failing on bbf176f02 and passing on this branch.
//
// `?layered=1` loads the demo cascade the way atlas does: the compiled sheet is wrapped
// whole in a consumer layer (`@layer app.recipes { … }`), after an app layer order
// statement. `?theme=dark` sets the dark class on the root.
import { createApp, defineComponent, h, ref, type Component } from "vue";

const params = new URLSearchParams(location.search);
const scene = params.get("scene") ?? "";
const w = window as unknown as Record<string, unknown>;

if (params.get("layered") === "1") {
    const css = (await import("../../demo/demo.css?inline")).default as string;
    const style = document.createElement("style");
    style.textContent = `@layer app, app.tokens, app.recipes, app.components;\n@layer app.recipes {\n${css}\n}`;
    document.head.append(style);
} else {
    await import("../../demo/demo.css");
}
if (params.get("theme") === "dark") document.documentElement.classList.add("dark");

/** atlas's base sheet: the root clips horizontal overflow on both html and body. */
function clipRoot(): void {
    for (const el of [document.documentElement, document.body]) el.style.overflowX = "clip";
}

const { default: SegmentedTabs } = await import("../../src/components/tabs/SegmentedTabs.vue");

const TAB_OPTIONS = [
    { label: "All", value: "all" },
    { label: "Funding", value: "funding" },
    { label: "Schools", value: "schools" },
    { label: "Networks", value: "networks" },
    { label: "Speeds", value: "speeds" },
];

const scenes: Record<string, () => Promise<Component>> = {
    // O-17: radius scales with size; circles are circles.
    radius: async () => {
        const { Avatar, AvatarFallback } = await import("../../src/components/avatar");
        const { StatusDot } = await import("../../src/components/status-dot");
        const { Switch } = await import("../../src/components/switch");
        const { RadioGroup, RadioGroupItem } = await import("../../src/components/radio-group");
        const { DarkModeToggle } = await import("../../src/components/dark-mode-toggle");
        const { PagerDots } = await import("../../src/components/pager-dots");
        const { Chip } = await import("../../src/components/chip");
        const { Input } = await import("../../src/components/input");
        const { default: GlassDock } = await import("../../src/components/dock/GlassDock.vue");
        const { default: DockControl } = await import("../../src/components/dock/DockControl.vue");
        const { default: ToggleGroup } = await import("../../src/components/toggle-group/ToggleGroup.vue");
        const { default: ToggleGroupItem } = await import("../../src/components/toggle-group/ToggleGroupItem.vue");
        return defineComponent(() => {
            const on = ref(true);
            const radio = ref("a");
            const pick = ref("a");
            return () =>
                h("div", { style: "padding:32px;display:flex;flex-direction:column;gap:20px;align-items:flex-start" }, [
                    h(Avatar, { size: "lg", "data-witness": "avatar" }, () => h(AvatarFallback, () => "MB")),
                    h(StatusDot, { state: "online", "data-witness": "status-dot" }),
                    h(Switch, { modelValue: on.value, "onUpdate:modelValue": (v: boolean) => (on.value = v), "aria-label": "On", "data-witness": "switch" }),
                    h(RadioGroup, { modelValue: radio.value, "aria-label": "Pick", "data-witness": "radio" }, () => [
                        h(RadioGroupItem, { value: "a", "aria-label": "A" }),
                    ]),
                    h(DarkModeToggle, { "data-witness": "dark-toggle" }),
                    h(PagerDots, { count: 3, modelValue: 0, "data-witness": "pager" }),
                    h(Chip, { size: "sm", "data-witness": "chip" }, () => "Funding"),
                    h("div", { style: "width:320px" }, [h(Input, { "aria-label": "Search", "data-witness": "input" })]),
                    h("div", { class: "rounded-pill", "data-witness": "bar44", style: "height:44px;width:320px;background:var(--muted)" }),
                    h(ToggleGroup, { type: "single", modelValue: pick.value, "aria-label": "Program", "data-witness": "toggles" }, () => [
                        h(ToggleGroupItem, { value: "a" }, () => "E-Rate"),
                    ]),
                    h("div", { style: "position:relative;height:80px" }, [
                        h(GlassDock, { collapse: "closed", "data-witness": "dock-collapsed" }, () => [
                            h(DockControl, { "aria-label": "Play" }, () => "▶"),
                        ]),
                    ]),
                    h("div", { style: "position:relative;height:80px" }, [
                        h(GlassDock, { collapse: false, "data-witness": "dock-open" }, () => [
                            h(DockControl, { "aria-label": "Play", "data-witness": "dock-icon" }, () => "▶"),
                            h(DockControl, { "aria-label": "Stop" }, () => "■"),
                        ]),
                    ]),
                ]);
        });
    },

    // G1-7: past its rung a control is a bar; on its rung it stays a stadium.
    bar: async () => {
        const { Button } = await import("../../src/components/button");
        const { default: ToggleGroup } = await import("../../src/components/toggle-group/ToggleGroup.vue");
        const { default: ToggleGroupItem } = await import("../../src/components/toggle-group/ToggleGroupItem.vue");
        return defineComponent(() => {
            const pick = ref("a");
            const strip = ref("all");
            const pair = ref("on");
            return () =>
                h("div", { style: "padding:32px;display:flex;flex-direction:column;gap:20px;align-items:flex-start" }, [
                    h(Button, { "data-witness": "btn-line" }, () => "Download"),
                    h("div", { style: "inline-size:150px" }, [
                        h(Button, { "data-witness": "btn-wrap" }, () => "Download the school funding table"),
                    ]),
                    h(Button, { "data-witness": "btn-wide", style: "inline-size:22rem" }, () => "Apply filters"),
                    h(ToggleGroup, { type: "single", modelValue: pick.value, "aria-label": "Program" }, () => [
                        h(ToggleGroupItem, { value: "a", "data-witness": "toggle-line" }, () => "E-Rate"),
                        h(ToggleGroupItem, { value: "b", "data-witness": "toggle-wrap", style: "max-inline-size:120px" }, () => "Rural schools in urban districts"),
                    ]),
                    h(SegmentedTabs, {
                        options: [
                            { label: "All programs", value: "all" },
                            { label: "Funding requests", value: "funding" },
                            { label: "Schools", value: "schools" },
                            { label: "Networks", value: "networks" },
                            { label: "Speeds", value: "speeds" },
                        ],
                        modelValue: strip.value,
                        "onUpdate:modelValue": (v: string) => (strip.value = v),
                        ariaLabel: "Subject",
                        "data-witness": "strip-wide",
                        style: "min-inline-size:24rem",
                    }),
                    h(SegmentedTabs, {
                        options: [
                            { label: "On", value: "on" },
                            { label: "Off", value: "off" },
                        ],
                        modelValue: pair.value,
                        "onUpdate:modelValue": (v: string) => (pair.value = v),
                        ariaLabel: "Power",
                        "data-witness": "strip-short",
                    }),
                ]);
        });
    },

    // O-4/§4.2: capsule hover and ToggleGroup press carry no spatial leg.
    press: async () => {
        const { default: ToggleGroup } = await import("../../src/components/toggle-group/ToggleGroup.vue");
        const { default: ToggleGroupItem } = await import("../../src/components/toggle-group/ToggleGroupItem.vue");
        const { Chip } = await import("../../src/components/chip");
        return defineComponent(() => {
            const pick = ref("a");
            return () =>
                h("div", { style: "padding:48px;display:flex;gap:24px;align-items:center" }, [
                    h(
                        ToggleGroup,
                        { type: "single", modelValue: pick.value, "onUpdate:modelValue": (v: string) => (pick.value = v), "aria-label": "Program" },
                        () => [
                            h(ToggleGroupItem, { value: "a", "data-witness": "toggle-a" }, () => "E-Rate"),
                            h(ToggleGroupItem, { value: "b", "data-witness": "toggle-b" }, () => "ECF"),
                        ],
                    ),
                    h(Chip, { mode: "action", "data-witness": "chip" }, () => "Download"),
                ]);
        });
    },

    // D-1: a side sheet opened from deep in a long page, under the consumer layer wrap
    // and atlas's root `overflow-x: clip`, stays on screen.
    sheet: async () => {
        const { Dialog, DialogTitle, DialogDescription } = await import("../../src/components/dialog");
        const { SheetContent } = await import("../../src/components/sheet");
        clipRoot();
        return defineComponent(() => {
            const open = ref(false);
            w.__open = () => (open.value = true);
            return () =>
                h("div", { style: "height:4000px;padding:32px" }, [
                    h("p", "Long page"),
                    h(Dialog, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                        h(SheetContent, { side: "right", "data-witness": "sheet" }, () => [
                            h(DialogTitle, () => "Filters"),
                            h(DialogDescription, () => "Narrow the map."),
                        ]),
                    ]),
                ]);
        });
    },

    // D-2: a sticky filter row holding a DropdownMenu and a Select, in a long page under
    // atlas's root `overflow-x: clip`. Opening either leaves the page's scroll alone.
    sticky: async () => {
        const menu = await import("../../src/components/menu");
        const sel = await import("../../src/components/select");
        clipRoot();
        return defineComponent(() => {
            const value = ref("a");
            return () =>
                h("div", { style: "height:4000px" }, [
                    h("div", { style: "height:600px" }),
                    h(
                        "div",
                        {
                            "data-witness": "sticky-row",
                            style: "position:sticky;top:0;display:flex;gap:16px;padding:12px;background:var(--background);z-index:5",
                        },
                        [
                            h(menu.DropdownMenu, null, () => [
                                h(menu.DropdownMenuTrigger, { "data-witness": "menu-trigger" }, () => "Actions"),
                                h(menu.DropdownMenuContent, { "data-witness": "menu" }, () => [
                                    h(menu.DropdownMenuItem, () => "Download CSV"),
                                    h(menu.DropdownMenuItem, () => "Copy link"),
                                ]),
                            ]),
                            h(sel.Select, { modelValue: value.value, "onUpdate:modelValue": (v: string) => (value.value = v) }, () => [
                                h(sel.SelectTrigger, { "data-witness": "select-trigger", style: "width:180px" }, () => h(sel.SelectValue)),
                                h(sel.SelectContent, { "data-witness": "select" }, () =>
                                    ["a", "b", "c"].map((v) => h(sel.SelectItem, { value: v }, () => `Year ${v}`)),
                                ),
                            ]),
                        ],
                    ),
                ]);
        });
    },

    // B7c C3-1 and C3-2: the atlas homepage school finder. A sticky row holds the trigger
    // of a modal CommandDialog with a short first group and a long second one.
    palette: async () => {
        const cmd = await import("../../src/components/command");
        const dlg = await import("../../src/components/dialog");
        clipRoot();
        const dashboards = ["SCI", "USF", "ECF", "Demand", "BEAD", "Speedtest", "VFT"];
        const units = Array.from({ length: 60 }, (_, i) => `School unit ${String(i + 1).padStart(2, "0")}`);
        return defineComponent(() => {
            const open = ref(false);
            w.__open = (v: boolean) => (open.value = v);
            return () =>
                h("div", { style: "height:4000px" }, [
                    h("div", { style: "height:600px" }),
                    h(
                        "div",
                        {
                            "data-witness": "sticky-row",
                            style: "position:sticky;top:0;display:flex;gap:16px;padding:12px;background:var(--background);z-index:5",
                        },
                        [
                            h("button", { "data-witness": "finder", onClick: () => (open.value = true) }, "Find a school unit"),
                        ],
                    ),
                    h(
                        cmd.CommandDialog,
                        { open: open.value, surface: "opaque", "onUpdate:open": (v: boolean) => (open.value = v) },
                        () => [
                            h(dlg.DialogTitle, { class: "sr-only" }, () => "Find a school unit"),
                            h(dlg.DialogDescription, { class: "sr-only" }, () => "Search dashboards and school units."),
                            h(cmd.CommandInput, { placeholder: "Search dashboards and school units" }),
                            h(cmd.CommandList, { "data-witness": "palette-list" }, () => [
                                h(cmd.CommandGroup, { heading: "Dashboards", "data-witness": "group-dashboards" }, () =>
                                    dashboards.map((d) => h(cmd.CommandItem, { value: d, textValue: d }, () => d)),
                                ),
                                h(cmd.CommandGroup, { heading: "School units", "data-witness": "group-units" }, () =>
                                    units.map((u) => h(cmd.CommandItem, { value: u, textValue: u }, () => u)),
                                ),
                            ]),
                        ],
                    ),
                ]);
        });
    },

    // D-3 and D-6: a twelve-row Select near the top of the page.
    select: async () => {
        const sel = await import("../../src/components/select");
        return defineComponent(() => {
            const value = ref("1");
            const rows = Array.from({ length: 12 }, (_, i) => String(i + 1));
            return () =>
                h("div", { style: "padding:24px" }, [
                    h(sel.Select, { modelValue: value.value, "onUpdate:modelValue": (v: string) => (value.value = v) }, () => [
                        h(sel.SelectTrigger, { "data-witness": "select-trigger", style: "width:200px" }, () => h(sel.SelectValue)),
                        h(sel.SelectContent, { "data-witness": "select" }, () =>
                            rows.map((v) => h(sel.SelectItem, { value: v }, () => `School year 20${10 + Number(v)}`)),
                        ),
                    ]),
                ]);
        });
    },

    // The sizing law: a menu with a long label and a popover, both opened from a
    // trigger at the right edge; a forty-row menu opened low in the viewport.
    sizing: async () => {
        const menu = await import("../../src/components/menu");
        const pop = await import("../../src/components/popover");
        const long =
            "Download the per-school funding table with every commitment line as a spreadsheet";
        return defineComponent(() => () =>
            h("div", { style: "position:relative;height:100vh" }, [
                h("div", { style: "position:absolute;top:24px;right:4px;display:flex;flex-direction:column;align-items:flex-end;gap:12px" }, [
                    h(menu.DropdownMenu, null, () => [
                        h(menu.DropdownMenuTrigger, { "data-witness": "long-trigger" }, () => "More"),
                        h(menu.DropdownMenuContent, { "data-witness": "long-menu" }, () => [
                            h(menu.DropdownMenuItem, () => long),
                            h(menu.DropdownMenuItem, () => "Copy link"),
                        ]),
                    ]),
                    h(pop.Popover, null, () => [
                        h(pop.PopoverTrigger, { "data-witness": "pop-trigger" }, () => "About"),
                        h(pop.PopoverContent, { "data-witness": "pop" }, () =>
                            h("p", `${long}. ${long}.`),
                        ),
                    ]),
                ]),
                h("div", { style: "position:absolute;top:60vh;left:24px" }, [
                    h(menu.DropdownMenu, null, () => [
                        h(menu.DropdownMenuTrigger, { "data-witness": "tall-trigger" }, () => "Districts"),
                        h(menu.DropdownMenuContent, { "data-witness": "tall-menu" }, () =>
                            Array.from({ length: 40 }, (_, i) => h(menu.DropdownMenuItem, () => `District ${i + 1}`)),
                        ),
                    ]),
                ]),
            ]),
        );
    },

    // The O-4 strip: five equal tabs on the pill material.
    tabs: async () =>
        defineComponent(() => {
            const model = ref("all");
            w.__select = (v: string) => (model.value = v);
            return () =>
                h("div", { style: "padding:48px" }, [
                    h(SegmentedTabs, {
                        options: TAB_OPTIONS,
                        modelValue: model.value,
                        "onUpdate:modelValue": (v: string) => (model.value = v),
                        ariaLabel: "Subject",
                        "data-witness": "strip",
                    }),
                ]);
        }),
};

// ── Design pass 2 (glass lane) witnesses ─────────────────────────────────────────
// A data field to read glass over: saturated bars and a hero numeral, the case the
// owner's "far too much blur" was measured on (a map or chart behind a readout).
function dataField(): ReturnType<typeof h> {
    const hues = [25, 55, 95, 150, 200, 255, 300, 340];
    return h("div", { style: "position:fixed;inset:0;display:grid;grid-template-columns:repeat(16,1fr);gap:6px;padding:24px;z-index:0" },
        Array.from({ length: 16 }, (_, i) =>
            h("div", {
                style: `align-self:end;height:${30 + ((i * 37) % 60)}%;background:oklch(0.68 0.17 ${hues[i % hues.length]});border-radius:4px`,
            }),
        ).concat([
            h("div", { style: "position:fixed;top:140px;right:60px;font:700 72px/1 system-ui;color:var(--foreground)" }, "50 Gbps"),
            h("div", { style: "position:fixed;top:220px;right:60px;font:600 14px/1 system-ui;letter-spacing:.08em;color:var(--foreground)" }, "FASTEST CONTRACT"),
        ]),
    );
}

scenes["dp2-sheet"] = async () => {
    const { Dialog, DialogTitle, DialogDescription } = await import("../../src/components/dialog");
    const { SheetContent } = await import("../../src/components/sheet");
    const { Slider } = await import("../../src/components/slider");
    const sel = await import("../../src/components/select");
    const side = (params.get("side") ?? "right") as "right" | "bottom";
    return defineComponent(() => {
        const open = ref(true);
        const range = ref([20, 80]);
        const year = ref("2025");
        const tab = ref("enrollment");
        w.__commits = 0;
        w.__range = () => range.value.slice();
        return () =>
            h("div", [
                dataField(),
                h(Dialog, { open: open.value, modal: false, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                    h(SheetContent, { side, detents: [0.12, 1], detent: 1, "data-witness": "sheet", style: side === "right" ? "max-inline-size:26rem" : undefined }, () => [
                        h(DialogTitle, () => "Filters"),
                        h(DialogDescription, { class: "sr-only" }, () => "Filter the view."),
                        h("div", { style: "display:grid;gap:18px;padding:16px;align-content:start" }, [
                            h(SegmentedTabs, {
                                options: [
                                    { label: "Bandwidth", value: "bandwidth" },
                                    { label: "Enrollment", value: "enrollment" },
                                    { label: "Category 2", value: "c2" },
                                ],
                                modelValue: tab.value,
                                "onUpdate:modelValue": (v: string) => (tab.value = v),
                                ariaLabel: "Measure",
                                size: "sm",
                                "data-witness": "tabs",
                            }),
                            h(sel.Select, { modelValue: year.value, "onUpdate:modelValue": (v: string) => (year.value = v) }, () => [
                                h(sel.SelectTrigger, { "aria-label": "School year", "data-witness": "select" }, () => h(sel.SelectValue)),
                                h(sel.SelectContent, () => [
                                    h(sel.SelectItem, { value: "2025" }, () => "2025"),
                                    h(sel.SelectItem, { value: "2024" }, () => "2024"),
                                ]),
                            ]),
                            h("label", { style: "font:600 13px system-ui" }, "Enrollment"),
                            h(Slider, {
                                modelValue: range.value,
                                min: 0,
                                max: 100,
                                step: 1,
                                "aria-label": "Enrollment",
                                "data-witness": "slider",
                                "onUpdate:modelValue": (v: number[] | undefined) => v && (range.value = v),
                                onValueCommit: () => (w.__commits = (w.__commits as number) + 1),
                            }),
                        ]),
                    ]),
                ]),
            ]);
    });
};

scenes["dp2-readout"] = async () => {
    const { Surface } = await import("../../src/components/surface");
    const pop = await import("../../src/components/popover");
    return defineComponent(() => () =>
        h("div", [
            dataField(),
            h(Surface, { tier: "floating", "data-witness": "readout", style: "position:fixed;top:80px;left:180px;inline-size:320px;padding:16px;z-index:2;display:grid;gap:8px;font:14px system-ui" }, () => [
                h("strong", "California"),
                h("div", "Locations served 1,204,551"),
                h("div", "Awarded $1.86B"),
                h("div", "Unserved share 7.4%"),
            ]),
            h("div", { style: "position:fixed;top:80px;left:620px;z-index:2" }, [
                h(pop.Popover, { open: true }, () => [
                    h(pop.PopoverTrigger, { "data-witness": "options-trigger" }, () => "Options"),
                    h(pop.PopoverContent, { "data-witness": "options" }, () => [
                        h("div", { style: "display:grid;gap:8px;font:14px system-ui" }, [
                            h("strong", "Options"),
                            h("div", "Colour by Awarded"),
                            h("div", "Show unserved locations"),
                            h("div", "Scale per capita"),
                        ]),
                    ]),
                ]),
            ]),
        ]),
    );
};

scenes["dp2-dock"] = async () => {
    const { default: GlassDock } = await import("../../src/components/dock/GlassDock.vue");
    const { default: DockControl } = await import("../../src/components/dock/DockControl.vue");
    return defineComponent(() => () =>
        h("div", [
            dataField(),
            h("div", { style: "position:fixed;left:50%;bottom:24px;translate:-50% 0;inline-size:min(358px, calc(100vw - 32px));z-index:3" }, [
                h(GlassDock, { collapse: false, "data-witness": "dock" }, () =>
                    Array.from({ length: 18 }, (_, i) =>
                        h(DockControl, { "aria-label": `Item ${i + 1}` }, () => String.fromCharCode(65 + i)),
                    ),
                ),
            ]),
        ]),
    );
};

// ── Design pass 3 (glass lane) witnesses ─────────────────────────────────────────
// P3-filters-21 / P3-motion-25: a toggle group mounted while OFF SCREEN, inside a
// reveal whose entrance scale is still running when the group first measures. It
// arrives on a card so the dark arm's pill-against-track contrast reads as it does in
// a plate (P3-filters-22).
scenes["dp3-tabs"] = async () =>
    defineComponent(() => {
        const mounted = ref(false);
        const revealed = ref(false);
        const model = ref("all");
        w.__mountGroup = () => (mounted.value = true);
        w.__reveal = () => (revealed.value = true);
        return () =>
            h("div", { style: "padding:24px" }, [
                h("div", { style: "block-size:180vh" }, "Above the fold"),
                h(
                    "div",
                    {
                        "data-witness": "reveal",
                        style: `inline-size:340px;padding:16px;border-radius:16px;background:var(--card);transform-origin:0 0;transition:scale 400ms ease;scale:${revealed.value ? 1 : 0.6}`,
                    },
                    mounted.value
                        ? [
                              h(SegmentedTabs, {
                                  options: [
                                      { label: "All", value: "all" },
                                      { label: "School year", value: "school-year" },
                                      { label: "Month", value: "month" },
                                  ],
                                  modelValue: model.value,
                                  "onUpdate:modelValue": (v: string) => (model.value = v),
                                  ariaLabel: "By",
                                  "data-witness": "group",
                              }),
                          ]
                        : [],
                ),
                h("div", { style: "block-size:120vh" }),
            ]);
    });

// P3-dock-2/-3/-9, P3-filters-24: the chrome plate register on a dock (with its border
// progress), a popover and a select, over the data field; a Command input for the
// coarse floor.
scenes["dp3-chrome"] = async () => {
    const { default: GlassDock } = await import("../../src/components/dock/GlassDock.vue");
    const { default: DockControl } = await import("../../src/components/dock/DockControl.vue");
    const { default: ScrollProgressRim } = await import(
        "../../src/components/scroll-progress-rim/ScrollProgressRim.vue"
    );
    const pop = await import("../../src/components/popover");
    const sel = await import("../../src/components/select");
    const cmd = await import("../../src/components/command");
    return defineComponent(() => {
        const section = ref("i");
        const progress = ref(Number(params.get("progress") ?? "0.5"));
        w.__progress = (v: number) => (progress.value = v);
        return () =>
            h("div", [
                dataField(),
                h("div", { style: "position:fixed;left:50%;bottom:24px;translate:-50% 0;z-index:3" }, [
                    h(GlassDock, { collapse: false, "data-witness": "dock" }, {
                        default: () =>
                            Array.from({ length: 4 }, (_, i) =>
                                h(DockControl, { "aria-label": `Item ${i + 1}` }, () => String.fromCharCode(65 + i)),
                            ),
                        persistent: () => h(ScrollProgressRim, { edge: "border", value: progress.value }),
                    }),
                ]),
                h("div", { style: "position:fixed;top:24px;left:24px;z-index:2;display:grid;gap:12px;inline-size:277px" }, [
                    h(sel.Select, { modelValue: section.value, "onUpdate:modelValue": (v: string) => (section.value = v) }, () => [
                        h(sel.SelectTrigger, { "aria-label": "Section", "data-witness": "pager" }, () => h(sel.SelectValue)),
                        h(sel.SelectContent, { "data-witness": "menu" }, () => [
                            h(sel.SelectItem, { value: "i" }, () => "I. Bandwidth"),
                            h(sel.SelectItem, { value: "v" }, () => "V. Contract expiration"),
                        ]),
                    ]),
                    h(cmd.Command, { "data-witness": "command" }, () => [
                        h(cmd.CommandInput, { placeholder: "Search by name", "data-witness": "finder" }),
                    ]),
                ]),
                h("div", { style: "position:fixed;top:24px;left:620px;z-index:2" }, [
                    h(pop.Popover, { open: params.get("popover") !== "0" }, () => [
                        h(pop.PopoverTrigger, () => "Options"),
                        h(pop.PopoverContent, { "data-witness": "options" }, () => h("div", "Colour by Awarded")),
                    ]),
                ]),
            ]);
    });
};

// P3-dock-1/-8/-13, P3-motion-16: the filter sheet, opened on demand so its opening
// frames can be counted; `full=1` seats a right detented sheet at the full rung.
scenes["dp3-sheet"] = async () => {
    const { Dialog, DialogTitle, DialogDescription } = await import("../../src/components/dialog");
    const { SheetContent } = await import("../../src/components/sheet");
    const side = (params.get("side") ?? "right") as "right" | "bottom";
    return defineComponent(() => {
        const open = ref(false);
        w.__open = (v: boolean) => (open.value = v);
        return () =>
            h("div", [
                dataField(),
                h(Dialog, { open: open.value, modal: false, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                    h(SheetContent, { side, detents: [0.3, 1], detent: 1, "data-witness": "sheet", style: params.get("full") ? undefined : "max-inline-size:26rem" }, () => [
                        h(DialogTitle, () => "Filters"),
                        h(DialogDescription, { class: "sr-only" }, () => "Filter the view."),
                        h("p", { style: "padding:16px" }, "NSLP · Contracted speed"),
                    ]),
                ]),
            ]);
    });
};

// ── Design pass 4 (glass lane) witnesses ─────────────────────────────────────────
// P4-filters-10 / P3-crit-14 / P3-crit-13: two range filters on a card, one at its
// bounds and one narrowed, under a segmented period strip.
scenes["dp4-filters"] = async () => {
    const { Slider } = await import("../../src/components/slider");
    return defineComponent(() => {
        const bounds = ref([50, 161000]);
        const narrowed = ref([2000, 90000]);
        const period = ref("one");
        return () =>
            h("div", { style: "padding:24px;max-inline-size:390px" }, [
                h("div", { style: "display:grid;gap:20px;padding:16px;border-radius:24px;background:var(--card)" }, [
                    h(SegmentedTabs, {
                        options: [
                            { label: "One year", value: "one" },
                            { label: "All years", value: "all" },
                            { label: "Compare", value: "compare" },
                        ],
                        modelValue: period.value,
                        "onUpdate:modelValue": (v: string) => (period.value = v),
                        ariaLabel: "Period",
                        size: "sm",
                        "data-witness": "tabs",
                    }),
                    h("label", { style: "font:600 13px system-ui", id: "enroll" }, "Enrollment (ADM)"),
                    h(Slider, {
                        modelValue: bounds.value,
                        min: 50,
                        max: 161000,
                        step: 50,
                        "aria-labelledby": "enroll",
                        "data-witness": "bounds",
                        "onUpdate:modelValue": (v: number[] | undefined) => v && (bounds.value = v),
                    }),
                    h("label", { style: "font:600 13px system-ui", id: "cost" }, "Line total cost"),
                    h(Slider, {
                        modelValue: narrowed.value,
                        min: 0,
                        max: 120000,
                        step: 1000,
                        "aria-labelledby": "cost",
                        "data-witness": "narrowed",
                        "onUpdate:modelValue": (v: number[] | undefined) => v && (narrowed.value = v),
                    }),
                ]),
            ]);
    });
};

// P4-dock-5 / P4-dock-8: a cockpit pill dock open and a two-cell collapsed bar over a
// PLAIN page ground, so the band just outside the plate can be read against it.
scenes["dp4-dock"] = async () => {
    const { default: GlassDock } = await import("../../src/components/dock/GlassDock.vue");
    const { default: DockControl } = await import("../../src/components/dock/DockControl.vue");
    return defineComponent(() => () =>
        h("div", { style: "min-block-size:100vh;background:var(--background);padding:120px 80px;display:grid;gap:120px;justify-items:start;align-items:start;align-content:start" }, [
            h(GlassDock, { collapse: false, shape: "pill", "data-preset": "cockpit", "data-witness": "dock" }, () =>
                ["Options", "Download", "Enlarge", "Close"].map((label) =>
                    h(DockControl, { "aria-label": label }, () => label[0]),
                ),
            ),
            h(GlassDock, { collapse: "closed", shape: "pill", "data-preset": "cockpit", "data-witness": "bar" }, {
                persistent: () => h(DockControl, { "aria-label": "Table view" }, () => "T"),
                collapsed: () => h("span", { "aria-hidden": "true" }, "⋯"),
                default: () => [h(DockControl, { "aria-label": "Close" }, () => "×")],
            }),
        ]),
    );
};

// P4-crit-22: a detented right sheet whose title sits in a DialogHeader beside the ✕.
scenes["dp4-sheet"] = async () => {
    const { Dialog, DialogTitle, DialogDescription, DialogHeader } = await import("../../src/components/dialog");
    const { SheetContent } = await import("../../src/components/sheet");
    return defineComponent(() => {
        const open = ref(true);
        return () =>
            h(Dialog, { open: open.value, modal: false, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                h(SheetContent, { side: "right", detents: [0.3, 1], detent: 1, "data-witness": "sheet", style: "max-inline-size:26rem" }, () => [
                    h(DialogHeader, { "data-witness": "header" }, () => [
                        h(DialogTitle, { "data-witness": "title" }, () => "Filters for the school connectivity view"),
                    ]),
                    h(DialogDescription, { class: "sr-only" }, () => "Filter the view."),
                    h("p", { style: "padding:16px" }, "Enrollment (ADM)"),
                ]),
            ]);
    });
};

// GS-03 (U/OW glass-shell): the growing rule. A vertical dock anchored top-left whose
// open face carries labels (both axes differ between postures), and an always-open
// horizontal dock whose label changes width (a resize morph). `expand-on="press"` keeps
// the pointer out of it; the spec drives `expand()`/`collapse()` and the label.
scenes["gs-dock"] = async () => {
    const { default: GlassDock } = await import("../../src/components/dock/GlassDock.vue");
    const { default: DockControl } = await import("../../src/components/dock/DockControl.vue");
    return defineComponent(() => {
        const rail = ref<{ expand: () => void; collapse: () => void } | null>(null);
        const label = ref("I");
        w.__expand = () => rail.value?.expand();
        w.__collapse = () => rail.value?.collapse();
        w.__label = (v: string) => (label.value = v);
        const SEATS = ["Overview", "Bandwidth", "Contracts", "Funding"];
        return () =>
            h("div", { style: "min-block-size:100vh;background:var(--background);position:relative" }, [
                h("div", { style: "position:absolute;left:40px;top:40px;display:flex" }, [
                    h(GlassDock, { ref: rail, orientation: "vertical", collapse: "closed", expandOn: "press", anchor: "start", "data-witness": "rail" }, {
                        collapsed: () => h("span", { "aria-hidden": "true" }, "≡"),
                        default: () =>
                            SEATS.map((name) =>
                                h(DockControl, { "aria-label": name, "data-witness": "seat" }, () => [
                                    h("span", { "aria-hidden": "true" }, name[0]),
                                    h("span", { style: "padding-inline:8px" }, name),
                                ]),
                            ),
                    }),
                ]),
                h("div", { style: "position:absolute;left:400px;top:40px;display:flex" }, [
                    h(GlassDock, { collapse: false, anchor: "start", "data-witness": "bar" }, () => [
                        h(DockControl, { "aria-label": "Previous" }, () => "‹"),
                        h("span", { "data-witness": "label", style: "padding-inline:8px;white-space:nowrap" }, label.value),
                        h(DockControl, { "aria-label": "Next" }, () => "›"),
                    ]),
                ]),
            ]);
    });
};

// GS-02: a border rim mounted at 0.5 paints at 0.5 in its first frame (no transition).
scenes["gs-rim"] = async () => {
    const { default: GlassDock } = await import("../../src/components/dock/GlassDock.vue");
    const { default: DockControl } = await import("../../src/components/dock/DockControl.vue");
    const { default: ScrollProgressRim } = await import("../../src/components/scroll-progress-rim/ScrollProgressRim.vue");
    return defineComponent(() => {
        const shown = ref(false);
        w.__mount = () => (shown.value = true);
        return () =>
            h("div", { style: "padding:80px;display:flex" }, [
                h(GlassDock, { collapse: false, "data-witness": "dock" }, {
                    default: () => ["A", "B", "C"].map((l) => h(DockControl, { "aria-label": l }, () => l)),
                    persistent: () => (shown.value ? [h(ScrollProgressRim, { edge: "border", value: 0.5, "data-witness": "rim" })] : []),
                }),
            ]);
    });
};

// GS-04: a floating right sheet inset 20px whose travel clears the inset, and a plain
// right sheet forced 200px taller than its content.
scenes["gs-sheet"] = async () => {
    const { Dialog, DialogTitle, DialogDescription, DialogHeader } = await import("../../src/components/dialog");
    const { SheetContent } = await import("../../src/components/sheet");
    const variant = params.get("variant") ?? "inset";
    return defineComponent(() => {
        const open = ref(false);
        w.__open = (v: boolean) => (open.value = v);
        const style =
            variant === "inset"
                ? "top:20px;right:20px;bottom:20px;height:auto;inline-size:22rem;--sheet-travel:calc(100% + 20px)"
                : "top:0;right:0;inline-size:22rem;block-size:var(--gs-tall)";
        return () =>
            h(Dialog, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                h(SheetContent, { side: "right", "data-witness": "sheet", style }, () => [
                    h(DialogHeader, { "data-witness": "first" }, () => [h(DialogTitle, () => "Filters")]),
                    h(DialogDescription, { class: "sr-only" }, () => "Filter the view."),
                    h("p", { "data-witness": "last", style: "margin:0" }, "Enrollment (ADM)"),
                ]),
            ]);
    });
};

// GS-05: a pill SegmentedTabs seated in a 52px dock beside a DockTrigger label, and a
// ToggleGroup whose selection must move no box.
scenes["gs-segmented"] = async () => {
    const { default: GlassDock } = await import("../../src/components/dock/GlassDock.vue");
    const { default: DockTrigger } = await import("../../src/components/dock/DockTrigger.vue");
    const { DropdownMenu, DropdownMenuContent, DropdownMenuItem } = await import("../../src/components/menu");
    const { default: ToggleGroup } = await import("../../src/components/toggle-group/ToggleGroup.vue");
    const { default: ToggleGroupItem } = await import("../../src/components/toggle-group/ToggleGroupItem.vue");
    return defineComponent(() => {
        const scene = ref("total");
        const year = ref("2026");
        const pick = ref("a");
        w.__pick = (v: string) => (scene.value = v);
        w.__toggle = (v: string) => (pick.value = v);
        return () =>
            h("div", { style: "min-block-size:100vh;background:var(--background);padding:80px;display:grid;gap:40px;justify-items:start;align-items:start;align-content:start" }, [
                h(GlassDock, { collapse: false, "data-witness": "dock" }, () => [
                    h(SegmentedTabs, {
                        options: [
                            { label: "Total", value: "total" },
                            { label: "Per student", value: "per" },
                        ],
                        modelValue: scene.value,
                        "onUpdate:modelValue": (v: string) => (scene.value = v),
                        ariaLabel: "Measure",
                        "data-witness": "seg",
                    }),
                    h(DropdownMenu, null, () => [
                        h(DockTrigger, { for: "dropdown", "aria-label": "Year", "data-witness": "trigger" }, () => h("span", { "data-witness": "trigger-label" }, year.value)),
                        h(DropdownMenuContent, () => [h(DropdownMenuItem, () => "2026")]),
                    ]),
                ]),
                h(ToggleGroup, { type: "single", modelValue: pick.value, "aria-label": "Program", "data-witness": "toggles" }, () => [
                    h(ToggleGroupItem, { value: "a", "data-witness": "t-a" }, () => "E-Rate"),
                    h(ToggleGroupItem, { value: "b", "data-witness": "t-b" }, () => "Rural schools"),
                    h(ToggleGroupItem, { value: "c", "data-witness": "t-c" }, () => "Consortia"),
                ]),
            ]);
    });
};

// U/OW-R2 (glass repair) — the three rows the 2026-11-11 judge filed against glass.
//
// RG-F2: atlas's dashboard rail, reduced to its morph. A vertical dock fixed at the
// page's top-left (`anchor="start"`), a crest region that carries a site layer when
// open and the crest alone on the disc, and a foot. The consumer yields the site layer,
// the run and the foot on `.collapsed:not([data-morphing])` and takes the site layer and
// foot out of flow during a collapsing morph, as atlas's Dock.css does.
scenes["rg-rail"] = async () => {
    const { default: GlassDock } = await import("../../src/components/dock/GlassDock.vue");
    const { default: DockControl } = await import("../../src/components/dock/DockControl.vue");
    const style = document.createElement("style");
    style.textContent = `
        .rg-rail { position: fixed; inset-block-start: 20px; inset-inline-start: 20px; --dock-collapsed-padding: 0px; }
        .rg-rail .rg-crest { inline-size: 44px; block-size: 44px; border-radius: 50%; background: #c33; display: grid; place-items: center; color: white; font: 600 13px system-ui; }
        .rg-rail .rg-site { display: grid; gap: 8px; }
        .rg-rail .dock-layer--full { inline-size: 72px; }
        .rg-rail.collapsed:not([data-morphing]) .dock-layers,
        .rg-rail.collapsed:not([data-morphing]) .dock-persistent-end,
        .rg-rail.collapsed:not([data-morphing]) .rg-site { display: none; }
        .rg-rail.collapsed[data-morphing] .dock-persistent > .rg-site { position: absolute; inset-block-start: 52px; inset-inline: 0; }
        .rg-rail.collapsed[data-morphing] .dock-persistent-end { position: absolute; inset-block-end: 8px; inset-inline: 0; margin: 0; }
    `;
    document.head.append(style);
    return defineComponent(() => {
        const rail = ref<{ expand: () => void; collapse: () => void } | null>(null);
        w.__expand = () => rail.value?.expand();
        w.__collapse = () => rail.value?.collapse();
        return () =>
            h("div", { style: "min-block-size:100vh;background:var(--background)" }, [
                h(GlassDock, { ref: rail, orientation: "vertical", anchor: "start", collapse: "closed", expandOn: "press", class: "rg-rail", "data-witness": "rail" }, {
                    persistent: () => [
                        h("div", { class: "rg-crest", "data-witness": "crest" }, "TIL"),
                        h("div", { class: "rg-site", "data-witness": "site" }, [
                            h(DockControl, { "aria-label": "Dashboards" }, () => "D"),
                            h(DockControl, { "aria-label": "Search" }, () => "S"),
                        ]),
                    ],
                    default: () => ["I", "II", "III", "IV"].map((n) => h(DockControl, { "aria-label": `Section ${n}` }, () => n)),
                    "persistent-end": () => [
                        h("div", { "data-witness": "foot", style: "display:grid;gap:8px" }, [
                            h(DockControl, { "aria-label": "Filters" }, () => "F"),
                            h(DockControl, { "aria-label": "Theme" }, () => "T"),
                        ]),
                    ],
                }),
            ]);
    });
};

// RG-M-01: a horizontal plate dock whose run overflows, on a page long enough to scroll.
scenes["rg-wheel"] = async () => {
    const { default: GlassDock } = await import("../../src/components/dock/GlassDock.vue");
    const { default: DockControl } = await import("../../src/components/dock/DockControl.vue");
    return defineComponent(() => () =>
        h("div", { style: "min-block-size:400vh;background:var(--background);padding:600px 80px" }, [
            h("div", { style: "inline-size:240px" }, [
                h(GlassDock, { collapse: false, "data-witness": "dock" }, () =>
                    Array.from({ length: 14 }, (_, i) => h(DockControl, { "aria-label": `Control ${i + 1}` }, () => String(i + 1))),
                ),
            ]),
        ]),
    );
};

// RG-F1: the deck's pager, as atlas mounts it — the rail's dot token is the rem one.
scenes["rg-worm"] = async () => {
    const { PagerDots } = await import("../../src/components/pager-dots");
    return defineComponent(() => {
        const active = ref(0);
        w.__go = (i: number) => (active.value = i);
        return () =>
            h("div", { style: "padding:120px" }, [
                h(PagerDots, { count: 7, active: active.value, ring: false, "data-witness": "pager", "onUpdate:active": (i: number) => (active.value = i) }),
            ]);
    });
};

// ── U/ST glass rows (2026-11-12): the witnesses tests-visual/u-st-glass.spec.ts reads ──

// G-01: the lede Metric, stacked and end-aligned, and a fitted one in a 320 px box.
scenes["st-metric"] = async () => {
    const { Metric } = await import("../../src/components/metric");
    return defineComponent(() => () =>
        h("div", { style: "padding:24px;display:grid;gap:24px" }, [
            h("div", { style: "inline-size:600px" }, [
                h(Metric, { "data-witness": "lede", size: "2xl", posture: "stacked", align: "end", value: "743.6", unit: "Gbps", label: "Bandwidth" }),
            ]),
            h("div", { "data-witness": "fit-box", style: "inline-size:320px;outline:1px solid red" }, [
                h(Metric, { "data-witness": "fit", size: "2xl", posture: "stacked", fit: true, value: "1,234,567" }),
            ]),
        ]),
    );
};

// G-02/G-03/G-08: three plain-run figure docks (hover, 120 ms intent) with content wider
// than the dock, on a page that scrolls.
scenes["st-docks"] = async () => {
    const { default: GlassDock } = await import("../../src/components/dock/GlassDock.vue");
    const { default: DockControl } = await import("../../src/components/dock/DockControl.vue");
    const dock = (i: number) =>
        h("div", { style: "inline-size:220px;margin-block:40px" }, [
            h(GlassDock, { run: "plain", hoverIntent: 120, "data-witness": `dock-${i}`, collapsedLabel: `Tools ${i}` }, {
                default: () => Array.from({ length: 12 }, (_, k) => h(DockControl, { "aria-label": `Control ${k + 1}` }, () => String(k + 1))),
                collapsed: () => h("span", "⋯"),
            }),
        ]);
    return defineComponent(() => () =>
        h("div", { style: "min-block-size:300vh;background:var(--background);padding:200px 80px" }, [dock(0), dock(1), dock(2)]),
    );
};

// G-04: an ExpandableContainer with an origin box; window hooks open and close it and
// count settle events.
scenes["st-expand"] = async () => {
    const { ExpandableContainer } = await import("../../src/components/expandable-container");
    return defineComponent(() => {
        const open = ref(false);
        const settles: string[] = [];
        w.__settles = settles;
        w.__open = () => (open.value = true);
        w.__close = () => (open.value = false);
        return () =>
            h("div", { style: "padding:120px 200px" }, [
                h("div", { style: "inline-size:320px;block-size:200px", "data-witness": "slot" }, [
                    h(ExpandableContainer, {
                        open: open.value,
                        "onUpdate:open": (v: boolean) => (open.value = v),
                        onSettle: (s: string) => settles.push(s),
                        "data-witness": "expand",
                    }, {
                        default: () => h("div", { style: "inline-size:100%;block-size:200px;background:#c33" }, "figure"),
                    }),
                ]),
            ]);
    });
};

// G-05: a table one to three px wider than its box, and a table taller than its box.
scenes["st-table"] = async () => {
    const { Table, TableBody, TableRow, TableCell } = await import("../../src/components/table");
    const rows = (n: number) => Array.from({ length: n }, (_, i) => h(TableRow, null, () => [h(TableCell, null, () => `Row ${i}`), h(TableCell, null, () => String(i * 7))]));
    return defineComponent(() => () =>
        h("div", { style: "padding:24px;display:grid;gap:24px" }, [
            h("div", { "data-witness": "narrow", style: "inline-size:300px" }, [
                h(Table, { style: "inline-size:302px;min-inline-size:302px" }, () => h(TableBody, null, () => rows(3))),
            ]),
            h("div", { "data-witness": "tall", style: "inline-size:300px;block-size:160px;display:flex;flex-direction:column" }, [
                h(Table, null, () => h(TableBody, null, () => rows(30))),
            ]),
        ]),
    );
};

// G-06: a hover popover holding a link, followed by a button.
scenes["st-note"] = async () => {
    const { Popover, PopoverTrigger, PopoverContent } = await import("../../src/components/popover");
    return defineComponent(() => () =>
        h("div", { style: "padding:160px" }, [
            h(Popover, { trigger: "hover", openDelay: 100, closeDelay: 150 }, () => [
                h(PopoverTrigger, { "data-witness": "trigger" }, () => "743.6 Gbps"),
                h(PopoverContent, { "aria-label": "About this number", "data-witness": "note" }, () => [
                    "Total bandwidth. ",
                    h("a", { href: "#rows", "data-witness": "link", onClick: (e: Event) => { e.preventDefault(); w.__linkClicked = true; } }, "Open the rows"),
                ]),
            ]),
            h("button", { "data-witness": "after", style: "margin-inline-start:40px" }, "After"),
        ]),
    );
};

// G-07: each still ground on a plain div.
scenes["st-grounds"] = async () => {
    const { auroraFallbackGround, DEFAULT_AURORA_CONFIG } = await import("../../src/components/aurora");
    const { StillConstellation } = await import("../../src/components/constellation");
    const ground = auroraFallbackGround(DEFAULT_AURORA_CONFIG, { raster: false, grid: 4 });
    const pts = Array.from({ length: 302 }, (_, i) => [((i * 37) % 302) / 302, ((i * 91) % 302) / 302] as const);
    return defineComponent(() => () =>
        h("div", { style: "padding:24px;display:grid;gap:24px" }, [
            h("div", { "data-witness": "aurora", style: `inline-size:400px;block-size:200px;background:${ground.background}` }),
            h("div", { "data-witness": "constellation", style: "inline-size:400px;block-size:200px" }, [
                h(StillConstellation, { nodes: pts, aspect: 2, maxNodes: 160 }),
            ]),
            h("div", { "data-witness": "grid", class: "paper-grid", style: "inline-size:400px;block-size:200px;--paper-grid-opacity:0.3" }),
            h("div", { "data-witness": "grid-default", class: "paper-grid", style: "inline-size:400px;block-size:200px" }),
        ]),
    );
};

const make = scenes[scene];
if (!make) throw new Error(`unknown scene "${scene}"`);
createApp(await make()).mount("#app");
w.__ready = true;
