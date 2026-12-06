// The round-5 critic's hint cases. A glass hint opens on any focus its trigger takes that a
// press on that trigger did not cause, so the focus a menu, select or popover hands back
// after a mouse pick opens the trigger's hint, and it stays open while that focus stays.
// The hint carries the dock's owner stamp and `data-reveal="tooltip"`.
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
    /** An overlay of its own, teleported out of the dock: `reveal` is its role's register. */
    const overlay = (reveal: "tooltip" | "menu") => {
        const id = root.querySelector("[id$='-full']")!.id.replace(/-full$/, "");
        const el = document.body.appendChild(document.createElement("div"));
        el.setAttribute("data-glass-dock-portal", "");
        el.setAttribute("data-glass-dock-owner", id);
        el.setAttribute("data-reveal", reveal);
        return el;
    };
    const hoverOpen = async () => {
        root.dispatchEvent(new MouseEvent("mouseenter"));
        await w.trigger("pointermove", { screenX: 5, screenY: 5 });
        await wait(HOVER_INTENT_MS + 1);
        expect(expanded(), "the hover opened it").toBe(true);
    };
    const leave = () =>
        root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
    return { root, expanded, wait, overlay, hoverOpen, leave };
}

it("a hint its returned focus opened does not keep the dock open past the longest wait", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    d.overlay("tooltip");
    d.leave();
    await d.wait(6050);
    expect(d.expanded(), "folded 6,050 ms after the leave").toBe(false);
});

it("a hint its returned focus opened does not hold the dock: the leave folds it by the dwell", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    // A mouse pick; the select hands focus back to its trigger, whose hint opens on it.
    d.overlay("tooltip");
    d.leave();
    await d.wait(450);
    expect(d.expanded(), "open 450 ms after the leave (a dwell of 1 s lingers 500 ms)").toBe(true);
    await d.wait(150);
    expect(d.expanded(), "folded 600 ms after the leave").toBe(false);
});

it("an open menu of its own still holds the dock until it closes", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    const menu = d.overlay("menu");
    d.leave();
    await d.wait(5000);
    expect(d.expanded(), "its menu is open").toBe(true);
    menu.remove();
    await d.wait(600);
    expect(d.expanded(), "folded within a wait of its close").toBe(false);
});
