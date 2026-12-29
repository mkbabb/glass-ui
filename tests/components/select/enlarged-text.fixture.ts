// The page the enlarged-text witness reads: a Select trigger at each height a site can give
// it, holding a value longer than its line.

import "../presentations/presentations.fixture.css";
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
};

export function mount(dark: boolean): void {
    document.documentElement.classList.toggle("dark", dark);
    const sheet = document.head.appendChild(document.createElement("style"));
    sheet.textContent = ".own-padding { padding: 0.75rem; }";
    const host = document.body.appendChild(document.createElement("main"));
    createApp(() =>
        h(
            "div",
            { style: "display: grid; gap: 24px; padding: 24px; inline-size: 208px; justify-items: stretch" },
            Object.entries(TRIGGERS).map(([name, props]) =>
                h("div", { key: name, id: name }, [
                    h(Select, { modelValue: "a" }, () => h(SelectTrigger, { "aria-label": name, ...props }, () => h(SelectValue, null, () => "Every county in the state"))),
                ]),
            ),
        ),
    ).mount(host);
}
