// The page the enlarged-text witness reads: a Select trigger at each height a site can give
// it, or one in each type class the witness names, holding a value longer than its line.

import "./enlarged-text.fixture.css";
import { createApp, h, KeepAlive, ref } from "vue";
import { Select, SelectTrigger, SelectValue } from "@glass/components/select";

/** `in` is the style of the box the trigger stands in. */
type Props = { class?: string; style?: string; in?: string };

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
    "a least height, by class": { class: "min-h-[44px]" },
    "no least height": { class: "min-h-0" },
    "a least height over a set one": { class: "h-8 min-h-[44px]" },
    "a least height, none by rule": { style: "min-height: 0" },
    "its content's by rule, over a least": { style: "height: auto; min-height: 44px; padding: 0 8px" },
    "its content's, over a taller least": { class: "h-auto min-h-[44px]" },
    "its content's, at most": { class: "h-auto max-h-8" },
    "at most, by rule": { style: "max-height: 40px" },
    "all of a set height": { class: "h-full", in: "height: 40px" },
    "its content's in a wide window": { class: "h-8 sm:h-auto" },
    "a least height in a wide window": { class: "sm:min-h-[44px]" },
    "a least height in a narrow window": { class: "max-md:min-h-[44px]" },
    "set by rule in a narrow window": { class: "own-narrow" },
};

/** Whether the triggers' tab is the one on the page. The other tab is empty, and both are kept. */
export const shown = ref(true);

export function mount(dark: boolean, types?: string[]): void {
    const triggers = types ? Object.fromEntries(types.map((name) => [name, { class: name }])) : TRIGGERS;
    document.documentElement.classList.toggle("dark", dark);
    const sheet = document.head.appendChild(document.createElement("style"));
    sheet.textContent = `.own-padding { padding: 0.75rem; }
        .own-narrow { height: auto; min-height: 32px; padding-block: 0; }
        @media (max-width: 719px) { .own-narrow { height: 40px; min-height: 40px; } }`;
    const host = document.body.appendChild(document.createElement("main"));
    const Other = { render: () => h("p", "Another tab") };
    const Triggers = { render: () =>
        h(
            "div",
            { style: "display: grid; grid-template-columns: 100%; gap: 24px; padding: 24px; inline-size: 208px; justify-items: stretch" },
            Object.entries<Props>(triggers).map(([name, { in: style, ...props }]) =>
                h("div", { key: name, id: name, style }, [
                    h(Select, { modelValue: "a" }, () => h(SelectTrigger, { "aria-label": name, ...props }, () => h(SelectValue, null, () => "Every county in the state"))),
                ]),
            ),
        ),
    };
    createApp(() => h(KeepAlive, null, () => h(shown.value ? Triggers : Other))).mount(host);
}
