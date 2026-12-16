// The lane's one page: every part the WCAG colour rows touch, mounted from the tree's src
// with the demo's cascade, on a page ground the query names.
// Query: theme=dark; ground=<css colour> (the page under every part); muted=<css colour>
// (a site's own --muted-foreground at its root, as atlas sets one); fg=mix (a site whose
// --foreground is itself a color-mix(), light and dark; turn=1 turns the scheme 600 ms after
// load); overlay=dialog|sheet and
// scrim=default|strong (an open Dialog or bottom Sheet alone, a field's error line in it);
// page=sweep&where=page|card|dialog (round 2: the pill's edge at several light shares and the
// destructive Button's label at several inks, each instance carrying its candidate inline);
// site=wedding (round 3: the wedding admin's own sheet over glass, unlayered as the admin
// has it) with wedding=page|confirm|editor (its tabs and number field, its remove-reply
// confirm, its reply editor's answer tabs); site=atlas (round 3: atlas's ground, card, inks,
// veil and chrome paper over glass, on the main page or an overlay).
import "../../demo/demo.css";
import { createApp, h } from "vue";
import atlasCss from "./atlas-sheet.css?raw";
import weddingCss from "./wedding-admin.css?raw";

import { SegmentedTabs } from "../../src/components/tabs";
import { DataTable } from "../../src/components/data-table";
import { Input } from "../../src/components/input";
import { Textarea } from "../../src/components/textarea";
import { Command, CommandInput, CommandList, CommandItem } from "../../src/components/command";
import { LabeledField } from "../../src/components/labeled-field";
import { Card, CardContent } from "../../src/components/card";
import { Popover, PopoverTrigger, PopoverContent } from "../../src/components/popover";
import { Button } from "../../src/components/button";
import { Badge } from "../../src/components/badge";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "../../src/components/select";
import { Checkbox } from "../../src/components/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../src/components/dialog";
import { SheetContent } from "../../src/components/sheet";

const q = new URLSearchParams(location.search);
const dark = q.get("theme") === "dark";
document.documentElement.classList.toggle("dark", dark);
const rules: string[] = [];
const root: string[] = [];
if (q.get("ground")) root.push(`--wcag-ground: ${q.get("ground")};`);
if (q.get("muted")) root.push(`--muted-foreground: ${q.get("muted")};`);
rules.push(`:root, :root.dark { ${root.join(" ")} }`);
// fg=mix: each scheme's --foreground is a color-mix() of the site's own ink and tint, so a
// theme turn (turn=1, 600 ms after load) re-resolves the pill's edge over a new mix.
if (q.get("fg") === "mix")
    rules.push(
        ":root { --site-ink: hsl(24 10% 10%); --site-tint: hsl(20 60% 30%); --foreground: color-mix(in oklab, var(--site-ink) 90%, var(--site-tint)); }",
        ":root.dark { --site-ink: hsl(30 14% 90%); --site-tint: hsl(40 60% 80%); --foreground: color-mix(in oklab, var(--site-ink) 90%, var(--site-tint)); }",
    );
rules.push(`html:root, html:root.dark { background-color: var(--wcag-ground, var(--background)); }`);
rules.push(`.wcag-cell { padding: 12px 16px; display: grid; gap: 10px; max-width: 560px; }`);
rules.push(`.wcag-row { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }`);
rules.push(
    `[data-sweep-pill] .segmented-tabs:not(.segmented-tabs--underline) .segmented-indicator { box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--foreground) calc(var(--sweep) * 100%), transparent), var(--glass-rim-top), var(--glass-rim-bottom), inset 0 1px 2px var(--tab-track-recess-ink); }`,
);
rules.push(`.wcag-sweep-dialog { max-block-size: 96vh; overflow: auto; }`);
if (q.get("site") === "atlas") rules.push(atlasCss);
// The admin's sheet after glass, and its confirm's scoped rules (RemoveReply.vue:61-74).
if (q.get("site") === "wedding")
    rules.push(
        weddingCss,
        `.wedding-confirm { inline-size: min(30rem, calc(100vw - 2rem)); }`,
        `.wedding-error { margin: 0; color: var(--alert); }`,
        `.wedding-acts { display: flex; justify-content: flex-end; gap: 0.75rem; }`,
    );
const sheet = document.createElement("style");
sheet.textContent = rules.join("\n");
document.head.append(sheet);

const rows = [
    { _id: "a", school: "Apex Elementary", grade: "B", score: "71.4", growth: "Met" },
    { _id: "b", school: "Brier Creek Middle", grade: "C", score: "62.0", growth: "Exceeded" },
];
const columns = [
    { key: "school", label: "School", rowHeader: true },
    { key: "grade", label: "Grade" },
    { key: "score", label: "Score", align: "right" as const },
    { key: "growth", label: "Growth" },
];
const tabs = [
    { value: "map", label: "Map" },
    { value: "table", label: "Table" },
    { value: "notes", label: "Notes" },
];

const cell = (id: string, ...children: unknown[]) => h("section", { class: "wcag-cell", "data-cell": id }, children as never);

// The destructive command in each emphasis, and the Badge: the Button's label is text on
// the tone's tinted plate in the glass emphases (primary, and secondary, the default).
const destructives = (ink?: string) =>
    h("div", { class: "wcag-row" }, [
        h(Button, { tone: "destructive", emphasis: "primary", "data-probe": "btn-primary", style: ink }, () => "Remove reply"),
        h(Button, { tone: "destructive", "data-probe": "btn-secondary", style: ink }, () => "Delete"),
        ...(ink ? [] : [
            h(Button, { tone: "destructive", emphasis: "quiet", "data-probe": "btn-quiet" }, () => "Remove row"),
            h(Button, { tone: "destructive", emphasis: "text", "data-probe": "btn-text" }, () => "Remove all"),
            h(Badge, { tone: "destructive", "data-probe": "badge" }, () => "Failed"),
        ]),
    ]);

// page=sweep: the candidates, each on its own instance. The pill's edge is restated
// unlayered with the share an instance carries (--sweep); the label's ink rides inline.
const EDGE_SHARES = (q.get("edges") ?? "0.48,0.56,0.6,0.64,0.68,0.72").split(",").map(Number);
const INK_SHARES = (q.get("inks") ?? "0,30,50,60,65,70").split(",").map(Number);
const SweepBody = () => [
    ...EDGE_SHARES.map((a) =>
        h("div", { "data-sweep-pill": String(a), style: `--sweep: ${a}` }, h(SegmentedTabs, { options: tabs, modelValue: "table", ariaLabel: `View ${a}` })),
    ),
    ...INK_SHARES.map((p) =>
        h("div", { "data-sweep-ink": String(p) },
            destructives(`--button-ink: ${p ? `color-mix(in oklab, var(--destructive), var(--foreground) ${p}%)` : "var(--destructive)"}`)),
    ),
];
const SweepPage = {
    setup() {
        const where = q.get("where") ?? "page";
        const body = () => h("div", { class: "wcag-cell", "data-probe": "sweep" }, SweepBody());
        if (where === "card") return () => h("main", { style: "padding: 8px 0" }, [h(Card, null, () => h(CardContent, null, body))]);
        if (where === "dialog")
            return () => h(Dialog, { defaultOpen: true }, () => h(DialogContent, { "data-probe": "overlay", class: "wcag-sweep-dialog" }, () => [h(DialogTitle, null, () => "Sweep"), body()]));
        return () => h("main", { style: "padding: 8px 0" }, [body()]);
    },
};

const OverlayPage = {
    setup() {
        const scrim = q.get("scrim") === "strong" ? "strong" : "default";
        const Content = q.get("overlay") === "sheet" ? SheetContent : DialogContent;
        const extra = q.get("overlay") === "sheet" ? { side: "bottom" } : {};
        return () =>
            h(Dialog, { defaultOpen: true }, () =>
                h(Content, { ...extra, scrim, "data-probe": "overlay" }, () => [
                    h(DialogTitle, null, () => "Edit district"),
                    h(LabeledField, { label: "District", invalid: true }, {
                        default: (p: { controlId: string }) => h(Input, { id: p.controlId, modelValue: "Wake" }),
                        error: () => "Enter a district code",
                    }),
                    h(Command, null, () => [h(CommandInput, { placeholder: "Find a school" })]),
                    h(SegmentedTabs, { options: tabs, modelValue: "table", ariaLabel: "View in a dialog" }),
                    destructives(),
                ]),
            );
    },
};

// The wedding admin's parts as it mounts them: its page tabs (App.vue:46), a person's number
// field on a card (PersonLine.vue:58-70), the remove-reply confirm (RemoveReply.vue:46-58)
// and the reply editor's answer tabs (ReplyEditor.vue:55-59).
const WeddingPage = {
    setup() {
        const which = q.get("wedding") ?? "page";
        if (which === "confirm")
            return () =>
                h(Dialog, { defaultOpen: true }, () =>
                    h(DialogContent, { class: "wedding-confirm", dismiss: "deliberate", "data-probe": "overlay" }, () => [
                        h(DialogHeader, null, () => [
                            h(DialogTitle, { class: "display" }, () => "Remove the reply of Ada Byron?"),
                            h(DialogDescription, null, () => "Out of the store and the Sheet until they reply again."),
                        ]),
                        h("p", { class: "wedding-error", role: "alert" }, "The store did not answer. Try again."),
                        h(DialogFooter, { class: "wedding-acts" }, () => [
                            h(Button, { emphasis: "quiet" }, () => "Keep it"),
                            h(Button, { emphasis: "primary", tone: "destructive", "data-probe": "remove" }, () => "Remove"),
                        ]),
                    ]),
                );
        if (which === "editor")
            return () =>
                h(Dialog, { defaultOpen: true }, () =>
                    h(DialogContent, { scroll: true, "data-probe": "overlay" }, () => [
                        h(DialogHeader, null, () => [h(DialogTitle, { class: "display" }, () => "Ada Byron")]),
                        h(LabeledField, { label: "Answer", controlLabelable: false }, () =>
                            h(SegmentedTabs, { options: [{ value: "yes", label: "Coming" }, { value: "no", label: "Not coming" }], modelValue: "yes", ariaLabel: "Answer" }),
                        ),
                    ]),
                );
        return () =>
            h("main", { style: "padding: 24px 16px 400px; display: grid; gap: 24px" }, [
                cell("w-tabs", h(SegmentedTabs, { options: [{ value: "replies", label: "Replies" }, { value: "messages", label: "Messages" }], modelValue: "replies", ariaLabel: "Pages", semantics: "tabs" })),
                cell("w-number", h(Card, null, () => h(CardContent, null, () => h(Input, { type: "tel", placeholder: "Number", "aria-label": "Ada's number", "data-probe": "number" })))),
            ]);
    },
};

const App = {
    setup() {
        if (q.get("site") === "wedding") return () => h(WeddingPage);
        if (q.get("page") === "sweep") return () => h(SweepPage);
        if (q.get("overlay")) return () => h(OverlayPage);
        return () =>
            h("main", { style: "padding: 8px 0 400px" }, [
                cell("g1", h(SegmentedTabs, { options: tabs, modelValue: "table", ariaLabel: "View" })),
                cell("g1-card", h(Card, null, () => h(CardContent, null, () => h(SegmentedTabs, { options: tabs, modelValue: "table", ariaLabel: "View in a card" })))),
                cell("g2-cards", h(DataTable, { rows, columns, responsive: true, ariaLabel: "Schools" })),
                cell("g2-table", h(DataTable, { rows, columns, ariaLabel: "Schools table" })),
                cell(
                    "g3",
                    h(Input, { placeholder: "Search schools", "data-probe": "input-rest" }),
                    h(Input, { placeholder: "Search schools", "data-probe": "input-hover" }),
                    h(Input, { placeholder: "Search schools", "data-probe": "input-focus" }),
                    h(Textarea, { placeholder: "Add a note", rows: 2, "data-probe": "textarea" }),
                    h(Command, { class: "wcag-command" }, () => [
                        h(CommandInput, { placeholder: "Find a dataset" }),
                        h(CommandList, null, () => [h(CommandItem, { value: "sci" }, () => "SCI")]),
                    ]),
                ),
                cell(
                    "g6-page",
                    h(LabeledField, { label: "District", invalid: true }, {
                        default: (p: { controlId: string }) => h(Input, { id: p.controlId, modelValue: "Wake" }),
                        error: () => "Enter a district code",
                    }),
                    destructives(),
                ),
                cell(
                    "g6-card",
                    h(Card, null, () =>
                        h(CardContent, null, () => [
                            h(LabeledField, { label: "County", invalid: true }, {
                                default: (p: { controlId: string }) => h(Input, { id: p.controlId, modelValue: "Durham" }),
                                error: () => "Enter a county code",
                            }),
                            destructives(),
                        ]),
                    ),
                ),
                cell(
                    "g4g5",
                    h(Select, null, () => [
                        h(SelectTrigger, { "aria-label": "Sort by", "data-probe": "select" }, () => h(SelectValue, { placeholder: "Sort by" })),
                        h(SelectContent, null, () => h(SelectItem, { value: "name" }, () => "Name")),
                    ]),
                    h("label", { class: "wcag-row" }, [h(Checkbox, { "data-probe": "checkbox" }), "Show closed schools"]),
                ),
                cell(
                    "g6-popover",
                    h(Popover, { defaultOpen: true }, () => [
                        h(PopoverTrigger, { asChild: true }, () => h(Button, null, () => "Filters")),
                        h(PopoverContent, { side: "bottom", align: "start", "data-probe": "popover" }, () =>
                            h(LabeledField, { label: "Year", invalid: true }, {
                                default: (p: { controlId: string }) => h(Input, { id: p.controlId, modelValue: "2031" }),
                                error: () => "Enter a year from 2019 to 2026",
                            }),
                        ),
                    ]),
                ),
            ]);
    },
};
createApp(App).mount("#app");
if (q.get("turn") === "1") setTimeout(() => document.documentElement.classList.toggle("dark"), 600);
(window as unknown as { __ready: boolean }).__ready = true;
