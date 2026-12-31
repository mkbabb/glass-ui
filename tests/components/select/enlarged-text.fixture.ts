// The page the enlarged-text witness reads: a Select trigger at each height a site can give
// it, holding a value longer than its line.

import "./enlarged-text.fixture.css";
import { createApp, h, KeepAlive, ref } from "vue";
import { Select, SelectTrigger, SelectValue } from "@glass/components/select";

/** `in` is the style of the box the trigger stands in. */
type Props = { class?: string; style?: string; lines?: true; in?: string };

const TRIGGERS: Record<string, Props> = {
    rung: {},
    "small rung": { style: "--control-h-md: var(--control-h-xs)" },
    "set by class": { class: "h-8" },
    "set by class, padded": { class: "h-8 py-2" },
    "set by class, padded all round": { class: "h-9 p-2" },
    "set by rule": { style: "height: 32px" },
    "set by rule, padded": { class: "py-2", style: "height: 32px" },
    "padded by rule": { class: "own-padding" },
    "a least height": { style: "min-height: 44px" },
    "its content's": { class: "h-auto" },
    "its content's, fit": { class: "h-fit" },
    "its content's, over a least": { class: "h-auto min-h-8" },
    "its content's, unpadded": { class: "p-0 h-fit" },
    "its content's, padded": { class: "h-auto py-3" },
    "its content's, both ways": { class: "size-fit" },
    "all of no height": { class: "h-full" },
    "half of no height": { class: "h-1/2" },
    "set by class, unpadded": { class: "h-8 p-0" },
    "set by class, flat": { class: "h-8 py-0" },
    "less than a line": { class: "h-6" },
    "large type": { class: "text-2xl" },
    "larger type, set by class": { class: "h-12 text-3xl" },
    "large type, its content's": { class: "h-auto text-2xl" },
    heading: { class: "text-heading" },
    title: { class: "text-title" },
    "tall lines": { class: "leading-10" },
    "large type by rule": { style: "font-size: 24px; line-height: 32px" },
    "its content's by rule": { style: "height: auto" },
    "two lines of its own": { lines: true },
    "a least height, by class": { class: "min-h-[44px]" },
    "no least height": { class: "min-h-0" },
    "a least height over a set one": { class: "h-8 min-h-[44px]" },
    "a least height, none by rule": { style: "min-height: 0" },
    "its content's by rule, over a least": { style: "height: auto; min-height: 44px; padding: 0 8px" },
    "its content's, over a taller least": { class: "h-auto min-h-[44px]" },
    "its content's, at most": { class: "h-auto max-h-8" },
    "at most, by rule": { style: "max-height: 40px" },
    "all of a set height": { class: "h-full", in: "height: 40px" },
    "laid out as a block": { class: "block" },
    "value at the top": { class: "items-start" },
    "a least height in a narrow window": { class: "max-md:min-h-[44px]" },
    "set by rule in a narrow window": { class: "own-narrow" },
};

/** Whether the triggers' tab is the one on the page. The other tab is empty, and both are kept. */
export const shown = ref(true);

export function mount(dark: boolean, types?: string[]): void {
    const triggers: Record<string, Props> = types ? Object.fromEntries(types.map((name) => [name, { class: name }])) : TRIGGERS;
    document.documentElement.classList.toggle("dark", dark);
    const sheet = document.head.appendChild(document.createElement("style"));
    // The site's own rules.
    sheet.textContent = `.own-padding { padding: 0.75rem; }
        .own-narrow { height: auto; min-height: 32px; padding-block: 0; }
        @media (max-width: 719px) { .own-narrow { height: 40px; min-height: 40px; } }`;
    const host = document.body.appendChild(document.createElement("main"));
    const Other = { render: () => h("p", "Another tab") };
    const Triggers = { render: () =>
        h(
            "div",
            { style: "display: grid; grid-template-columns: 100%; gap: 24px; padding: 24px; inline-size: 208px; justify-items: stretch" },
            Object.entries(triggers).map(([name, { lines, in: style, ...props }]) =>
                h("div", { key: name, id: name, style }, [
                    h(Select, { modelValue: "a" }, () => h(SelectTrigger, { "aria-label": name, ...props }, () => (lines ? h("div", [h("div", "Every county"), h("div", "in the state")]) : h(SelectValue, null, () => "Every county in the state")))),
                ]),
            ),
        ),
    };
    createApp(() => h(KeepAlive, null, () => h(shown.value ? Triggers : Other))).mount(host);
}
