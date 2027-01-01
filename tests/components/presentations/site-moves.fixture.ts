// The page site-moves.browser.test.ts reads: parts as the sites that moved to 12.0.0 write them.

import "./presentations.fixture.css";
import { createApp, h } from "vue";
import { Button } from "@glass/components/button";
import { Card, CardContent } from "@glass/components/card";
import { FadingScroll } from "@glass/components/fading-scroll";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";

const WORDS =
    "A curve picker asks for more room than a note does, so its words run on and on, past the width of a phone and past the twenty-one rem that a panel takes by itself.";

export function mount(dark: boolean): void {
    document.documentElement.classList.toggle("dark", dark);
    const lines = () => ["One", "Two", "Three", "Four"].map((line) => h("p", { style: "margin:0;line-height:24px" }, line));
    createApp(() =>
        h("main", { style: "display:flex;gap:16px;align-items:start;padding:16px" }, [
            h(Button, { id: "off-primary", emphasis: "primary", disabled: true }, () => "Add two colors"),
            h(Card, { id: "card-plain" }, () => h(CardContent, () => h("div", lines()))),
            h(Card, { id: "card-fade" }, () => h(CardContent, () => h(FadingScroll, { axis: "y" }, lines))),
            ...["plain", "wide"].map((id) =>
                h(Popover, null, () => [
                    h(PopoverTrigger, { asChild: true }, () => h(Button, { id: `open-${id}` }, () => `Open ${id}`)),
                    h(
                        PopoverContent,
                        { class: `pop-${id}`, align: "start", style: id === "wide" ? { "--overlay-inline-cap": "42rem" } : undefined },
                        () => WORDS,
                    ),
                ]),
            ),
        ]),
    ).mount(document.body.appendChild(document.createElement("div")));
}
