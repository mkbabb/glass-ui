// A press between a dock's seats keeps focus where it was. The run's pane and a layer's
// active face carry tabindex="-1" so the dock can hand them focus; a press that landed on
// either focused it, and a key pressed after ringed the whole run or face. A press on a
// control or on editable text still focuses it, a press that can start a drag or a text
// selection keeps its default, and the keyboard's fallback onto the pane stands.

import { mount } from "@vue/test-utils";
import { afterEach, expect, it } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import DockLayer from "@glass/components/dock/DockLayer.vue";
import DockLayerGroup from "@glass/components/dock/DockLayerGroup.vue";

afterEach(() => {
    document.body.innerHTML = "";
});

/** Whether a mouse press on the element keeps its default (moving focus, for the main
 *  button). */
function pressMovesFocus(el: Element, button = 0): boolean {
    const e = new MouseEvent("mousedown", { bubbles: true, cancelable: true, composed: true, button });
    el.dispatchEvent(e);
    return !e.defaultPrevented;
}

it("a press on the run's pane moves no focus; a press on a seat does", async () => {
    const w = mount(GlassDock, {
        props: { collapse: "open" },
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Bold" }, () => "b"),
                h("span", { class: "gap" }, "·"),
            ],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    await nextTick();
    const root = w.element as HTMLElement;
    const pane = root.querySelector(".dock-layer--full")!;
    expect(pressMovesFocus(pane), "the pane").toBe(false);
    expect(pressMovesFocus(root.querySelector(".gap")!), "a span between seats").toBe(false);
    expect(pressMovesFocus(root.querySelector("[aria-label=Bold]")!), "a seat").toBe(true);
    expect(pressMovesFocus(pane, 1), "a middle press keeps its default").toBe(true);
    w.unmount();
});

// happy-dom has no `draggable` property, so the drag case sets it on the element, as the
// browser does for draggable="true", an image or a link; the browser cells read the drag.
it("a press that can start a drag or a text selection between seats keeps its default", async () => {
    const w = mount(GlassDock, {
        props: { collapse: "open" },
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Bold" }, () => "b"),
                h("span", { class: "grip" }, [h("i", { class: "grip-dot" }, "⋮")]),
                h("output", { class: "readout", style: "user-select: text" }, "0.4271"),
                h("span", { class: "still" }, "·"),
            ],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    await nextTick();
    const root = w.element as HTMLElement;
    Object.defineProperty(root.querySelector(".grip")!, "draggable", { value: true });
    expect(pressMovesFocus(root.querySelector(".grip")!), "a draggable element").toBe(true);
    expect(pressMovesFocus(root.querySelector(".grip-dot")!), "inside a draggable element").toBe(true);
    expect(pressMovesFocus(root.querySelector(".readout")!), "selectable text").toBe(true);
    expect(pressMovesFocus(root.querySelector(".still")!), "a span between seats").toBe(false);
    w.unmount();
});

// `user-select` is not inherited: an element's `auto` takes its parent's value, which
// Firefox leaves as `auto` in the computed style. The root's `none` stands for the shell's.
it("a press on text whose user-select is auto takes the value it inherits", async () => {
    const w = mount(GlassDock, {
        props: { collapse: "open" },
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Bold" }, () => "b"),
                h("span", { class: "plain", style: "user-select: auto" }, "·"),
                h("span", { style: "user-select: text" }, [
                    h("i", { class: "in-text", style: "user-select: auto" }, "0.4271"),
                ]),
            ],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    await nextTick();
    const root = w.element as HTMLElement;
    root.style.userSelect = "none";
    expect(pressMovesFocus(root.querySelector(".plain")!), "auto under the dock's none").toBe(false);
    expect(pressMovesFocus(root.querySelector(".in-text")!), "auto under selectable text").toBe(true);
    w.unmount();
});

// happy-dom reads contenteditable="" as "inherit" (its getter), where the browser reads an
// editing host, so that form is read in the browser cells only.
it("a press on editable text in the run focuses it; one on text that is not editable does not", async () => {
    const w = mount(GlassDock, {
        props: { collapse: "open" },
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Bold" }, () => "b"),
                h("span", { contenteditable: "plaintext-only", class: "pto" }, "plain"),
                h("span", { contenteditable: "true", class: "truthy" }, [
                    h("b", { class: "inner" }, "bold"),
                    h("span", { contenteditable: "false", class: "island" }, "island"),
                    h("span", { contenteditable: "inherit", class: "within" }, "within"),
                ]),
                h("span", { contenteditable: "TRUE", class: "upper" }, "upper"),
                h("span", { contenteditable: "false", class: "off" }, "off"),
                h("span", { contenteditable: "inherit", class: "inh" }, "inherit"),
                h("span", { contenteditable: "yes", class: "nokey" }, "no keyword"),
                h("input", { type: "text", class: "field" }),
            ],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    await nextTick();
    const root = w.element as HTMLElement;
    for (const name of ["pto", "truthy", "inner", "island", "within", "upper", "field"]) {
        expect(pressMovesFocus(root.querySelector(`.${name}`)!), name).toBe(true);
    }
    for (const name of ["off", "inh", "nokey"]) {
        expect(pressMovesFocus(root.querySelector(`.${name}`)!), name).toBe(false);
    }
    w.unmount();
});

it("a press on a layer's active face moves no focus; a press on its tab does", async () => {
    const w = mount(GlassDock, {
        props: { collapse: "open" },
        slots: {
            default: () =>
                h(DockLayerGroup, { active: "a" }, () => [
                    h(DockLayer, { id: "a", label: "Draw" }, () => [
                        h(DockControl, { "aria-label": "Pen" }, () => "p"),
                    ]),
                    h(DockLayer, { id: "b", label: "Shape" }, () => [
                        h(DockControl, { "aria-label": "Box" }, () => "x"),
                    ]),
                ]),
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    await nextTick();
    const root = w.element as HTMLElement;
    const face = root.querySelector(".dock-face.is-active")!;
    expect(face.getAttribute("tabindex")).toBe("-1");
    expect(pressMovesFocus(face), "the active face").toBe(false);
    expect(pressMovesFocus(root.querySelector("[aria-label=Pen]")!), "a seat").toBe(true);
    const tab = root.querySelector("[role=tab]");
    if (tab) expect(pressMovesFocus(tab), "a layer tab").toBe(true);
    w.unmount();
});

it("the keyboard's fallback still puts focus on the pane when no seat can take it", async () => {
    const w = mount(GlassDock, {
        props: { expandOn: "press", collapsedLabel: "Status" },
        slots: {
            default: () => [h("span", "Saved"), h("span", "Three readers")],
            collapsed: () => h("span", "Status"),
        },
        attachTo: document.body,
    });
    await nextTick();
    const root = w.element as HTMLElement;
    const summary = root.querySelector<HTMLElement>(".dock-layer--summary")!;
    summary.focus();
    summary.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    await nextTick();
    await nextTick();
    await new Promise((r) => setTimeout(r, 0));
    expect(document.activeElement).toBe(root.querySelector(".dock-layer--full"));
    w.unmount();
});
