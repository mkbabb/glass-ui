// The critic's page, mounted from the tree's src with the demo's cascade.
// Query: theme=dark; page=dialog-table | row5 | row5-page | row5-card | pill | pill-card; fg=mix; sitered=<css colour>
// (a site's --destructive at its root); turn=1 (pill: the scheme turns after load).
import "../../demo/demo.css";
import { createApp, h } from "vue";
import { SegmentedTabs } from "../../src/components/tabs";
import { DataTable } from "../../src/components/data-table";
import { Input } from "../../src/components/input";
import { LabeledField } from "../../src/components/labeled-field";
import { Card, CardContent } from "../../src/components/card";
import { Button } from "../../src/components/button";
import { Badge } from "../../src/components/badge";
import { Dialog, DialogContent, DialogTitle } from "../../src/components/dialog";

const q = new URLSearchParams(location.search);
const dark = q.get("theme") === "dark";
document.documentElement.classList.toggle("dark", dark);
const root: string[] = [];
if (q.get("sitered")) root.push(`--destructive: ${q.get("sitered")};`);
// fg=mix: each scheme's --foreground is a color-mix() of the site's own ink and tint
const mix = q.get("fg") === "mix"
    ? ":root { --site-ink: hsl(24 10% 10%); --site-tint: hsl(20 60% 30%); --foreground: color-mix(in oklab, var(--site-ink) 90%, var(--site-tint)); }" +
      " :root.dark { --site-ink: hsl(30 14% 90%); --site-tint: hsl(40 60% 80%); --foreground: color-mix(in oklab, var(--site-ink) 90%, var(--site-tint)); }"
    : "";
const sheet = document.createElement("style");
sheet.textContent = `:root, :root.dark { ${root.join(" ")} } ${mix} .crit { padding: 12px 16px; display: grid; gap: 12px; max-width: 560px; }`;
document.head.append(sheet);

const rows = [
    { _id: "a", school: "Apex Elementary", grade: "B", score: "71.4" },
    { _id: "b", school: "Brier Creek Middle", grade: "C", score: "62.0" },
];
const columns = [
    { key: "school", label: "School", rowHeader: true },
    { key: "grade", label: "Grade" },
    { key: "score", label: "Score", align: "right" as const },
];
const tabs = [
    { value: "map", label: "Map" },
    { value: "table", label: "Table" },
    { value: "notes", label: "Notes" },
];
const errorField = (label: string) =>
    h(LabeledField, { label, invalid: true }, {
        default: (p: { controlId: string }) => h(Input, { id: p.controlId, modelValue: "Wake" }),
        error: () => "Enter a district code",
    });
const destructives = () =>
    h("div", { style: "display:flex; gap:12px; align-items:center; flex-wrap:wrap" }, [
        h(Button, { tone: "destructive", emphasis: "primary", "data-probe": "btn-primary" }, () => "Remove reply"),
        h(Button, { tone: "destructive", "data-probe": "btn-secondary" }, () => "Delete"),
        h(Badge, { tone: "destructive", "data-probe": "badge" }, () => "Failed"),
    ]);

const page = q.get("page") ?? "pill";
const App = {
    setup() {
        if (page === "dialog-table")
            return () =>
                h(Dialog, { defaultOpen: true }, () =>
                    h(DialogContent, { "data-probe": "overlay" }, () => [
                        h(DialogTitle, null, () => "Schools"),
                        h(DataTable, { rows, columns, responsive: true, ariaLabel: "Schools", "data-probe": "cards" }),
                    ]),
                );
        if (page === "row5-page")
            return () => h("main", { class: "crit" }, [h("section", { "data-cell": "page" }, [errorField("District"), destructives()])]);
        if (page === "row5")
            return () =>
                h("main", { class: "crit" }, [
                    h(Dialog, { defaultOpen: true }, () =>
                        h(DialogContent, { "data-probe": "overlay" }, () => [
                            h(DialogTitle, null, () => "Remove this reply?"),
                            errorField("Reason"),
                            destructives(),
                        ]),
                    ),
                ]);
        if (page === "row5-card")
            return () => h("main", { class: "crit" }, [h(Card, { "data-cell": "card" }, () => h(CardContent, null, () => [errorField("County"), destructives()]))]);
        if (page === "pill-card")
            return () =>
                h("main", { class: "crit" }, [
                    h(Card, null, () => h(CardContent, null, () => h(SegmentedTabs, { options: tabs, modelValue: "table", ariaLabel: "View", "data-probe": "pill" }))),
                ]);
        return () => h("main", { class: "crit" }, [h(SegmentedTabs, { options: tabs, modelValue: "table", ariaLabel: "View", "data-probe": "pill" })]);
    },
};
createApp(App).mount("#app");
if (q.get("turn") === "1")
    setTimeout(() => {
        document.documentElement.classList.toggle("dark");
        (window as unknown as { __turned: boolean }).__turned = true;
    }, 600);
(window as unknown as { __ready: boolean }).__ready = true;
