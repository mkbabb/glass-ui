// The page the one-row witness reads: a Button and a ToggleGroup item with a word, then with
// each thing that stands beside or in place of one.

import "../presentations/presentations.fixture.css";
import { createApp, h, type VNodeChild } from "vue";
import { Avatar } from "@glass/components/avatar";
import { Button } from "@glass/components/button";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";

const svg = (side: number) => h("svg", { class: "size-own", style: `inline-size: ${side}px; block-size: ${side}px`, viewBox: "0 0 24 24" });
const HELD: Record<string, { class?: string; style?: string; holds: () => VNodeChild }> = {
    word: { holds: () => "Raleigh" },
    avatar: { holds: () => [h(Avatar, { alt: "Wake County" }), "Raleigh"] },
    picture: { holds: () => [h("img", { alt: "", style: "inline-size: 32px; block-size: 32px; max-inline-size: none" }), "Raleigh"] },
    icon: { holds: () => [svg(28), "Raleigh"] },
    wrapped: { style: "inline-size: 120px", holds: () => [svg(16), "Every county in the state"] },
    column: { class: "flex-col", holds: () => [svg(32), h("span", "Raleigh")] },
    padded: { class: "own py-3", holds: () => [svg(32), "Raleigh"] },
};

export function mount(): void {
    const own = document.head.appendChild(document.createElement("style"));
    own.textContent = ".flex-col { flex-direction: column } .own { padding-block: 12px }";
    const part = (kind: "button" | "item") =>
        Object.entries(HELD).map(([name, { holds, ...own }]) => {
            const props = { id: `${kind} ${name}`, ...own };
            return kind === "button" ? h(Button, props, holds) : h(ToggleGroupItem, { value: name, ...props }, holds);
        });
    createApp(() =>
        h("main", { style: "display: grid; gap: 24px; justify-items: start; padding: 24px" }, [
            ...part("button"),
            h(ToggleGroup, { type: "single", "aria-label": "County", style: "flex-direction: column; align-items: start" }, () => part("item")),
        ]),
    ).mount(document.body.appendChild(document.createElement("div")));
}
