// Each part that grows over its button, in a dock or under `grow`, and what it says was chosen in it.
// Built by `harness.ts`.
import { createApp, h, reactive } from "vue";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";
import { Popover, PopoverContent } from "@glass/components/popover";
import { Select, SelectContent, SelectItem, SelectValue } from "@glass/components/select";
import { SheetContent } from "@glass/components/sheet";
import "./presentations.fixture.css";

export type Kind = "select" | "popover" | "menu" | "dialog" | "sheet" | "card" | "card-in-place";
const said = reactive<{ chosen: string[] }>({ chosen: [] });

function mount(kind: Kind): void {
    const rows = ["2018", "2019", "2020", "2021", "2022", "2023"];
    const chose = (what: string) => void said.chosen.push(what);
    const button = (what: string) => h("button", { key: what, "data-row": what, style: "display:block;width:280px;height:44px", onClick: () => chose(what) }, what);
    const dock = (part: () => unknown) => h(GlassDock, { collapse: false, "aria-label": "Years" }, part);
    // A Dialog's or a Sheet's own controls lie where the button stands.
    const full = () => h("div", { style: "position:fixed;inset:0" }, Array.from({ length: 18 }, (_, i) => h("button", { key: i, style: "display:block;width:100%;height:44px", onClick: () => chose(`${i}`) }, `${i}`)));
    // A card's content is its own rows once it is enlarged.
    const card = (origin: string | null) => h(ExpandableContainer, { id: "card", origin: origin ? () => document.querySelector(origin) : null }, { default: ({ fullscreen }: { fullscreen: boolean }) => (fullscreen ? full() : null), "fullscreen-chrome": () => null, "expand-trigger": ({ expand }: { expand: () => void }) => h("button", { "data-press": "", style: "width:96px;height:44px", onClick: expand }, "Enlarge") });
    const parts: Record<Kind, () => unknown> = {
        select: () => dock(() => h(Select, { defaultValue: "2023", "onUpdate:modelValue": (v: unknown) => chose(String(v)) }, () => [h(DockTrigger, { for: "select", "data-press": "", "aria-label": "Year" }, () => h(SelectValue)), h(SelectContent, null, () => rows.map((r) => h(SelectItem, { key: r, value: r, "data-row": r }, () => r)))])),
        popover: () => dock(() => h(Popover, null, () => [h(DockTrigger, { for: "popover", "data-press": "" }, () => "Years"), h(PopoverContent, { ariaLabel: "Years" }, () => rows.map(button))])),
        menu: () => dock(() => h(DropdownMenu, null, () => [h(DockTrigger, { for: "dropdown", "data-press": "", "aria-label": "Years" }, () => "Years"), h(DropdownMenuContent, null, () => rows.map((r) => h(DropdownMenuItem, { key: r, "data-row": r, onSelect: () => chose(r) }, () => r)))])),
        dialog: () => h(Dialog, { grow: true }, () => [h(DialogTrigger, { asChild: true }, () => h("button", { "data-press": "", style: "width:96px;height:44px" }, "Open")), h(DialogContent, { style: "width:340px;height:700px" }, () => [h(DialogTitle, () => "Years"), full()])]),
        sheet: () => h(Dialog, { grow: true }, () => [h(DialogTrigger, { asChild: true }, () => h("button", { "data-press": "", style: "width:96px;height:44px" }, "Open")), h(SheetContent, { side: "end", style: "width:340px" }, () => [h(DialogTitle, () => "Years"), full()])]),
        card: () => card("#card"),
        "card-in-place": () => card(null),
    };
    createApp(() => h("div", { style: `position:fixed;left:150px;top:${kind === "dialog" ? 200 : 8}px` }, parts[kind]() as never)).mount(document.body.appendChild(document.createElement("main")));
}
(window as unknown as { fixture: unknown }).fixture = { mount, said };
