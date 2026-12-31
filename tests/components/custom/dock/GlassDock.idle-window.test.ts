// The waits: a dock a hover opened stays open 2.4 s after the pointer leaves, then folds;
// the idle window of a press, a mount open or a host's `expand()` is six seconds.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { DOCK_COLLAPSE_DELAY_MS, DOCK_HOVER_LINGER_MS, HOVER_INTENT_MS } from "@glass/components/dock/constants";

const wrappers: Array<{ unmount: () => void }> = [];

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
});

it("the idle window is six seconds, and a hover's wait 2.4", () => {
    expect(DOCK_COLLAPSE_DELAY_MS).toBe(6000);
    expect(DOCK_HOVER_LINGER_MS).toBe(2400);
});

it("a dock a hover opened stays open 2.4 s after the pointer leaves, then folds", async () => {
    const w = mount(GlassDock, {
        slots: {
            default: () => [h(DockControl, { "aria-label": "Options" }, () => "o")],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    wrappers.push(w);
    const expanded = () => w.classes().includes("expanded");
    await w.trigger("mouseenter");
    // W-I.8 R-2 (RU-3), restated at the merge (RU-66): the dwell counts from the first real move.
    w.element.dispatchEvent(new MouseEvent("pointermove", { bubbles: true, clientX: 1 + Math.random() * 999, clientY: 10 }));
    vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
    await nextTick();
    expect(expanded()).toBe(true);
    await w.trigger("mouseleave");
    vi.advanceTimersByTime(2300);
    await nextTick();
    expect(expanded(), "open at 2.3 s").toBe(true);
    vi.advanceTimersByTime(200);
    await nextTick();
    expect(expanded(), "folded at 2.5 s").toBe(false);
});
