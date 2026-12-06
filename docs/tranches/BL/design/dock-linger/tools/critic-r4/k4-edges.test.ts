// The round-4 critic's two edges, run on the base, the cure and the probe tree (copied into
// tests/components/custom/dock/ for the run, then removed).
// 1. A modifier pressed alone after a mouse press (Meta; Shift): the focus the press left is
//    still the pointer's. No engine draws a ring for Meta; WebKit draws none for Shift.
// 2. A pointer that leaves the dock across a hint of its own (an element with the dock's owner
//    stamp), which then closes: the dock folds within a wait of the close.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { HOVER_INTENT_MS } from "@glass/components/dock/constants";

const undo: Array<() => void> = [];
beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const u of undo.splice(0)) u();
    document.body.innerHTML = "";
    vi.clearAllTimers();
    vi.useRealTimers();
});

function mountDock() {
    const w = mount(GlassDock, {
        props: { collapse: "closed" },
        slots: {
            default: () => [h(DockControl, { "aria-label": "Options" }, () => "o")],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    undo.push(() => w.unmount());
    const root = w.element as HTMLElement;
    const expanded = () => w.classes().includes("expanded");
    const wait = async (ms: number) => {
        vi.advanceTimersByTime(ms);
        await nextTick();
    };
    return { w, root, expanded, wait };
}

async function hoverOpen(d: ReturnType<typeof mountDock>) {
    d.root.dispatchEvent(new MouseEvent("mouseenter"));
    await d.w.trigger("pointermove", { screenX: 5, screenY: 5 });
    await d.wait(HOVER_INTENT_MS + 1);
    expect(d.expanded(), "the hover opened it").toBe(true);
}

for (const [key, mod] of [["Meta", "metaKey"], ["Shift", "shiftKey"]] as const)
it(`${key} pressed alone after a mouse press leaves the focus the pointer's`, async () => {
    const d = mountDock();
    await hoverOpen(d);
    const control = d.root.querySelector<HTMLElement>("[aria-label=Options]")!;
    const o = { bubbles: true, composed: true, isPrimary: true, pointerType: "mouse" };
    control.dispatchEvent(new PointerEvent("pointerdown", o));
    control.dispatchEvent(new PointerEvent("pointerup", o));
    control.focus();
    d.root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
    await d.wait(150);
    window.dispatchEvent(new KeyboardEvent("keydown", { key, [mod]: true }));
    await d.wait(200);
    expect(d.expanded(), "open 350 ms after the leave").toBe(true);
    await d.wait(100);
    expect(d.expanded(), "folded 450 ms after the leave").toBe(false);
});

it("a pointer that leaves across a hint of its own folds within a wait of the hint's close", async () => {
    const d = mountDock();
    await hoverOpen(d);
    await d.wait(1000);
    const id = d.root.querySelector("[id$='-full']")!.id.replace(/-full$/, "");
    const hint = document.body.appendChild(document.createElement("div"));
    hint.setAttribute("data-glass-dock-portal", "");
    hint.setAttribute("data-glass-dock-owner", id);
    d.root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: hint }));
    await d.wait(3000);
    expect(d.expanded(), "open while the hint is").toBe(true);
    hint.remove();
    await d.wait(1200);
    expect(d.expanded(), "folded within a wait of the hint's close").toBe(false);
});
