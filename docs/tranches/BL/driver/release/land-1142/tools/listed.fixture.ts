// The Select triggers whose heights at rest 11.4.2 changes, or might: read by heights.mjs with ENTRY.
import "@glass/../tests/components/select/enlarged-text.fixture.css";
import { createApp, h } from "vue";
import { Select, SelectTrigger, SelectValue } from "@glass/components/select";
const T: Record<string, [Record<string, string>, (() => unknown)?]> = {
    "large type by css": [{ style: "font-size:24px;line-height:32px" }],
    "large type by css, content height": [{ class: "h-auto", style: "font-size:24px;line-height:32px" }],
    "large type by css, clamp of its own": [{ class: "one", style: "font-size:24px;line-height:32px" }],
    "height auto with a least": [{ style: "height:auto;min-height:40px" }],
    "height auto and padding by css": [{ class: "own" }],
    "height auto by css, no padding set": [{ style: "height:auto" }],
    "height 100% by css, no parent height": [{ style: "height:100%" }],
    "h-6, shorter than its line": [{ class: "h-6" }],
    "a 16px icon": [{}, () => h("div", { style: "inline-size:16px;block-size:16px" })],
    "two lines slotted": [{}, () => h("div", [h("div", "Name"), h("div", "Second")])],
    "a 48px picture": [{}, () => h("div", { style: "inline-size:48px;block-size:48px" })],
    "a map key's choice, wrapped": [{ class: "key" }, () => h("span", { class: "face" }, ["Color by ", h("span", "growth in reading since last year")])],
    "the same with h-auto": [{ class: "key h-auto" }, () => h("span", { class: "face" }, ["Color by ", h("span", "growth in reading since last year")])],
    "uneven padding by css": [{ style: "padding-block:12px 0" }],
};
export function mount(dark: boolean): void {
    document.documentElement.classList.toggle("dark", dark);
    document.head.appendChild(document.createElement("style")).textContent = ".one > span{-webkit-line-clamp:1} .key.key{height:auto;min-height:32px;padding:4px 8px;display:block;white-space:normal;text-align:start;font-size:14px;line-height:20px}.key > .face{display:inline} .own{height:auto;padding:12px}";
    createApp(() => h("div", { style: "display:grid;gap:24px;padding:24px;inline-size:208px" }, Object.entries(T).map(([id, [props, slot]]) => h("div", { id, key: id }, [h(Select, { modelValue: "a" }, () => h(SelectTrigger, { "aria-label": id, ...props }, slot ?? (() => h(SelectValue, null, () => "Every county in the state"))))])))).mount(document.body.appendChild(document.createElement("main")));
}
