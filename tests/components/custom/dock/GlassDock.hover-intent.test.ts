// GlassDock's `hoverIntent`: the wait before a hover opens a collapsed dock. The default is
// HOVER_INTENT_MS (60 ms), as every dock waited before the prop; a figure dock passes a
// longer one. A pointer that leaves inside the wait opens nothing; focus is not delayed.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { HOVER_INTENT_MS } from "@glass/components/dock/constants";

const wrappers: Array<{ unmount: () => void }> = [];

function mountDock(props: Record<string, unknown> = {}) {
    const wrapper = mount(GlassDock, {
        props,
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Options" }, () => "o"),
                h(DockControl, { "aria-label": "Download" }, () => "d"),
            ],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    wrappers.push(wrapper);
    return wrapper;
}

const isExpanded = (w: ReturnType<typeof mountDock>) => w.classes().includes("expanded");

// The pointer comes in and moves, as a real one does, so the case reads the same whether
// the wait counts from the enter or from the first move inside. W-I.8 R-2 (RU-3), restated
// at M0: a move is one whose client coordinates differ from the last the page saw.
async function hoverFor(w: ReturnType<typeof mountDock>, ms: number) {
    await w.trigger("mouseenter");
    w.element.dispatchEvent(new MouseEvent("pointermove", { bubbles: true, clientX: 1 + Math.random() * 999, clientY: 10 }));
    vi.advanceTimersByTime(ms);
    await nextTick();
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
});

describe("GlassDock hoverIntent", () => {
    it("defaults to HOVER_INTENT_MS, the wait every dock had", async () => {
        expect(HOVER_INTENT_MS).toBe(60);
        const w = mountDock();
        await hoverFor(w, HOVER_INTENT_MS - 1);
        expect(isExpanded(w)).toBe(false);
        vi.advanceTimersByTime(1);
        await nextTick();
        expect(isExpanded(w)).toBe(true);
    });

    it("delays the open by the intent it is given", async () => {
        const w = mountDock({ hoverIntent: 120 });
        await hoverFor(w, 119);
        expect(isExpanded(w)).toBe(false);
        vi.advanceTimersByTime(1);
        await nextTick();
        expect(isExpanded(w)).toBe(true);
    });

    it("opens nothing for a pointer that leaves inside the intent", async () => {
        const w = mountDock({ hoverIntent: 120 });
        await hoverFor(w, 100);
        await w.trigger("mouseleave");
        vi.advanceTimersByTime(500);
        await nextTick();
        expect(isExpanded(w)).toBe(false);
    });

    it("reads a changed intent at the next hover", async () => {
        const w = mountDock({ hoverIntent: 120 });
        await w.setProps({ hoverIntent: 30 });
        await hoverFor(w, 30);
        expect(isExpanded(w)).toBe(true);
    });

    it("leaves focus instant", async () => {
        const w = mountDock({ hoverIntent: 400 });
        await w.trigger("focusin");
        await nextTick();
        expect(isExpanded(w)).toBe(true);
    });
});
