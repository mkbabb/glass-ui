// A tray along the page's foot and the panel it opens: placed against the whole tray, grown from
// the one button that was pressed. Built by `harness.ts`.
import { createApp, defineComponent, h, reactive } from "vue";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import "./presentations.fixture.css";

export type Kind = "popover" | "menu";
const open = reactive({ panel: false });

function mount(kind: Kind, origin: "button" | "null" = "button", over = false, trigger = false): void {
    const button = () => document.getElementById("index")!;
    // The whole tray, or for a panel that covers the button a line 184px above the button.
    const line = { getBoundingClientRect: () => new DOMRect(300, 540, 400, 0) };
    const tray = () => (over ? line : document.getElementById("tray"));
    const from = () => (origin === "null" ? null : button);
    const round = "width:44px;height:44px;border-radius:22px;background:#ddd";
    const press = (id: string) => h("button", { id, style: round, onClick: () => id === "index" && (open.panel = !open.panel) }, id[0]);
    const rows = ["First", "Second", "Third", "Fourth"];
    const panel = () =>
        h(Popover, { open: open.panel, "onUpdate:open": (on: boolean) => (open.panel = on), origin: from() }, () => [
            trigger ? h(PopoverTrigger, { asChild: true }, () => h("button", { id: "index", style: round }, "i")) : null,
            h(PopoverContent, { ariaLabel: "Index", side: over ? "bottom" : "top", align: "center", reference: tray() ?? undefined }, () => h("ol", rows.map((r) => h("li", { key: r, style: "padding:12px" }, r)))),
        ]);
    const Page = defineComponent(() => () => [
        h("div", { id: "tray", style: "position:fixed;left:50%;bottom:24px;translate:-50% 0;width:min(560px,90vw);padding:8px;display:flex;justify-content:space-between;background:#f4f1ea;border-radius:30px" }, [
            press("back"),
            trigger ? panel() : press("index"),
            kind === "menu"
                ? h(DropdownMenu, { origin: from() }, () => [h(DropdownMenuTrigger, null, () => "Menu"), h(DropdownMenuContent, { side: "top", align: "end" }, () => rows.map((r) => h(DropdownMenuItem, { key: r }, () => r)))])
                : null,
            press("next"),
        ]),
        kind === "popover" && !trigger ? panel() : null,
    ]);
    createApp(Page).mount(document.body.appendChild(document.createElement("main")));
}
(window as unknown as { fixture: unknown }).fixture = { mount, open };
