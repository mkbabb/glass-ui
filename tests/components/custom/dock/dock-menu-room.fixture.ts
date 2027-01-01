// The page the menu-room witness reads: a menu in a dock, whose button has a long name.

import "../../presentations/presentations.fixture.css";
import { createApp, h } from "vue";
import { GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";

const icon = () => h("svg", { viewBox: "0 0 24 24", width: 20, height: 20 }, [h("circle", { cx: 12, cy: 12, r: 8 })]);
export function mount(): void {
    createApp(() => [
        h("div", { style: "position: fixed; top: 60px; left: 16px" }, [
            h(GlassDock, { id: "menu", collapse: false, "aria-label": "Menu" }, () => [
                h(DropdownMenu, () => [
                    h(DockTrigger, { for: "dropdown", "data-more": "", "aria-label": "Every section of this page, and the one you are reading now" }, icon),
                    h(DropdownMenuContent, () => ["Share", "Print"].map((n) => h(DropdownMenuItem, { key: n }, () => n))),
                ]),
            ]),
        ]),
    ]).mount(document.body.appendChild(document.createElement("main")));
}
