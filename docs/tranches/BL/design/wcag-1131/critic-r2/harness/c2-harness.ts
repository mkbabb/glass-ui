// The round-2 critic's page, mounted from the tree's src with the demo's cascade.
// Query: theme=dark; ground=<css colour> (the page under every part); fg=mix (a site whose
// --foreground is a color-mix() in each scheme); red=mix (a site whose --destructive is a
// color-mix() too); turn=1 (the scheme turns 600 ms after load);
// page=main | dialog | mixsite.
import "../../demo/demo.css";
import { createApp, h } from "vue";
import { SegmentedTabs } from "../../src/components/tabs";
import { DataTable } from "../../src/components/data-table";
import { Input } from "../../src/components/input";
import { LabeledField } from "../../src/components/labeled-field";
import { Card, CardContent } from "../../src/components/card";
import { Popover, PopoverTrigger, PopoverContent } from "../../src/components/popover";
import { Button } from "../../src/components/button";
import { Badge } from "../../src/components/badge";
import { Dialog, DialogContent, DialogTitle } from "../../src/components/dialog";

const q = new URLSearchParams(location.search);
document.documentElement.classList.toggle("dark", q.get("theme") === "dark");
const rules: string[] = [];
if (q.get("ground")) rules.push(`html:root, html:root.dark { background-color: ${q.get("ground")}; }`);
if (q.get("fg") === "mix")
    rules.push(
        ":root { --site-ink: hsl(24 10% 10%); --site-tint: hsl(20 60% 30%); --foreground: color-mix(in oklab, var(--site-ink) 90%, var(--site-tint)); }",
        ":root.dark { --site-ink: hsl(30 14% 90%); --site-tint: hsl(40 60% 80%); --foreground: color-mix(in oklab, var(--site-ink) 90%, var(--site-tint)); }",
    );
if (q.get("red") === "mix")
    rules.push(
        ":root { --site-red: hsl(350 80% 42%); --destructive: color-mix(in oklab, var(--site-red) 85%, black); }",
        ":root.dark { --site-red: hsl(350 85% 70%); --destructive: color-mix(in oklab, var(--site-red) 85%, white); }",
    );
rules.push(`.c2 { padding: 12px 16px; display: grid; gap: 12px; max-width: 560px; }`);
rules.push(`.c2-row { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }`);
const sheet = document.createElement("style");
sheet.textContent = rules.join("\n");
document.head.append(sheet);

const rows = [
    { _id: "a", school: "Apex Elementary", grade: "B", score: "71.4" },
    { _id: "b", school: "Brier Creek Middle", grade: "C", score: "62.0" },
];
const columns = [
    { key: "school", label: "School", rowHeader: true, sortable: true },
    { key: "grade", label: "Grade" },
    { key: "score", label: "Score", align: "right" as const },
];
const tabs = [
    { value: "map", label: "Map" },
    { value: "table", label: "Table" },
    { value: "notes", label: "Notes" },
];
const errorField = (label: string, probe: string) =>
    h(LabeledField, { label, invalid: true, "data-probe": probe }, {
        default: (p: { controlId: string }) => h(Input, { id: p.controlId, modelValue: "Wake" }),
        error: () => "Enter a district code",
    });
const destructives = (scope: string) =>
    h("div", { class: "c2-row" }, [
        h(Button, { tone: "destructive", emphasis: "primary", "data-probe": `${scope}-btn-primary` }, () => "Remove reply"),
        h(Button, { tone: "destructive", "data-probe": `${scope}-btn-secondary` }, () => "Delete"),
        h(Button, { tone: "destructive", emphasis: "quiet", "data-probe": `${scope}-btn-quiet` }, () => "Remove row"),
        h(Badge, { tone: "destructive", "data-probe": `${scope}-badge` }, () => "Failed"),
    ]);
const pill = (probe: string, extra: Record<string, unknown> = {}) =>
    h("div", { "data-probe": probe }, h(SegmentedTabs, { options: tabs, modelValue: "table", ariaLabel: `View ${probe}`, ...extra }));

const page = q.get("page") ?? "main";
const App = {
    setup() {
        if (page === "dialog")
            return () =>
                h(Dialog, { defaultOpen: true }, () =>
                    h(DialogContent, { "data-probe": "overlay" }, () => [
                        h(DialogTitle, null, () => "Remove this reply?"),
                        pill("pill-dialog"),
                        errorField("Reason", "err-dialog"),
                        h(Input, { placeholder: "Search schools", "data-probe": "ph-dialog" }),
                        destructives("dialog"),
                    ]),
                );
        if (page === "mixsite")
            return () =>
                h("main", { class: "c2" }, [
                    pill("pill-page"),
                    errorField("District", "err-page"),
                    destructives("page"),
                    h(Card, null, () => h(CardContent, null, () => [pill("pill-card"), destructives("card")])),
                ]);
        return () =>
            h("main", { class: "c2", style: "padding-bottom: 420px" }, [
                pill("pill-page"),
                h(Card, null, () => h(CardContent, null, () => pill("pill-card"))),
                pill("pill-vertical", { orientation: "vertical" }),
                h("div", { "data-probe": "table" }, h(DataTable, { rows, columns, ariaLabel: "Schools" })),
                h("div", { "data-probe": "cards" }, h(DataTable, { rows, columns, responsive: true, ariaLabel: "Schools cards" })),
                h(Input, { placeholder: "Search schools", "data-probe": "ph-rest" }),
                h(Input, { placeholder: "Search schools", "data-probe": "ph-hover" }),
                h(Input, { placeholder: "Search schools", "data-probe": "ph-focus" }),
                h(Input, { placeholder: "Search schools", invalid: true, "data-probe": "ph-invalid" }),
                errorField("District", "err-page"),
                destructives("page"),
                h(Card, null, () => h(CardContent, null, () => [errorField("County", "err-card"), destructives("card")])),
                h(Popover, { defaultOpen: true }, () => [
                    h(PopoverTrigger, { asChild: true }, () => h(Button, null, () => "Filters")),
                    h(PopoverContent, { side: "bottom", align: "start" }, () => errorField("Year", "err-popover")),
                ]),
            ]);
    },
};
createApp(App).mount("#app");
if (q.get("turn") === "1")
    setTimeout(() => {
        document.documentElement.classList.toggle("dark");
        (window as unknown as { __turned: boolean }).__turned = true;
    }, 600);
(window as unknown as { __ready: boolean }).__ready = true;
