// Glass Buttons on the page and in a Card, off and on, and glass laid on a Card's own picture.
import "../presentations/presentations.fixture.css";
import { createApp, h } from "vue";
import { Button } from "@glass/components/button";
import { Card } from "@glass/components/card";
import { Chip } from "@glass/components/chip";

const buttons = (ground: string) =>
    h("div", { style: "display:flex;gap:16px;padding:16px" }, (["primary", "secondary"] as const).flatMap((emphasis) =>
        (["neutral", "destructive"] as const).flatMap((tone) =>
            [false, true].map((on) =>
                h(Button, { emphasis, tone, "aria-pressed": on, "data-step": `${ground} ${emphasis} ${tone}${on ? " on" : ""}`, style: "width:90px" }, () => "x"),
            ),
        ),
    ));
const at = (left: number, top: number) => `position:absolute;left:${left}px;top:${top}px`;
const STRIPES = "position:absolute;inset:0;background:repeating-linear-gradient(90deg,#111 0 6px,#f4f4f4 6px 12px)";

export function mount(dark: boolean): void {
    document.documentElement.classList.toggle("dark", dark);
    document.body.style.cssText = "margin:0;background:var(--background)";
    createApp(() => [
        buttons("page"),
        h(Card, () => buttons("card")),
        h(Card, { style: "width:420px" }, () =>
            h("div", { style: "position:relative;height:150px" }, [
                h("div", { "data-picture": "", style: STRIPES }),
                h(Button, { "data-on-picture": "", style: at(16, 16) }, () => "Open"),
                h(Chip, { "data-on-picture": "", style: at(200, 16) } as never, () => "Filter"),
                h("div", { class: "glass-floating", "data-on-picture": "", style: `${at(16, 90)};width:180px;padding:12px` }, "A caption"),
            ]),
        ),
    ]).mount(document.body.appendChild(document.createElement("div")));
}
