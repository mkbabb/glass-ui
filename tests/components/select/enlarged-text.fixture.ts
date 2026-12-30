// The page the enlarged-text witness reads: a Select trigger at each height a site can give
// it, or one in each type class the witness names, holding a value longer than its line.

import "./enlarged-text.fixture.css";
import { createApp, h } from "vue";
import { Select, SelectTrigger, SelectValue } from "@glass/components/select";

type Props = { class?: string; style?: string };

const TRIGGERS: Record<string, Props> = {
    rung: {},
    "small rung": { style: "--control-h-md: var(--control-h-xs)" },
    "set by class": { class: "h-8" },
    "set by class, padded": { class: "h-8 py-2" },
    "set by rule": { style: "height: 32px" },
    "padded by rule": { class: "own-padding" },
    "a least height": { style: "min-height: 44px" },
    "its content's": { class: "h-auto" },
    "its content's, fit": { class: "h-fit" },
    "its content's, over a least": { class: "h-auto min-h-8" },
    "its content's, unpadded": { class: "p-0 h-fit" },
    "its content's, padded": { class: "h-auto py-3" },
    "all of no height": { class: "h-full" },
    "half of no height": { class: "h-1/2" },
    "set by class, unpadded": { class: "h-8 p-0" },
    "set by class, flat": { class: "h-8 py-0" },
    "large type": { class: "text-2xl" },
    "larger type, set by class": { class: "h-12 text-3xl" },
    "large type, its content's": { class: "h-auto text-2xl" },
    "set by class, over a size": { class: "size-fit" },
    heading: { class: "text-heading" },
    title: { class: "text-title" },
    "tall lines": { class: "leading-10" },
    "its content's, at least": { class: "min-h-fit" },
    "laid out as a block": { class: "block" },
    "laid out in a column": { class: "flex-col" },
    "sized by its content box": { class: "box-content" },
    "value at the top": { class: "items-start" },
    "padded above": { class: "pt-3" },
};

export function mount(dark: boolean, types?: string[]): void {
    const triggers = types ? Object.fromEntries(types.map((name) => [name, { class: name }])) : TRIGGERS;
    document.documentElement.classList.toggle("dark", dark);
    const sheet = document.head.appendChild(document.createElement("style"));
    sheet.textContent = ".own-padding { padding: 0.75rem; }";
    const host = document.body.appendChild(document.createElement("main"));
    createApp(() =>
        h(
            "div",
            { style: "display: grid; grid-template-columns: 100%; gap: 24px; padding: 24px; inline-size: 208px; justify-items: stretch" },
            Object.entries(triggers).map(([name, props]) =>
                h("div", { key: name, id: name }, [
                    h(Select, { modelValue: "a" }, () => h(SelectTrigger, { "aria-label": name, ...props }, () => h(SelectValue, null, () => "Every county in the state"))),
                ]),
            ),
        ),
    ).mount(host);
}
