// A finger resting on any of an open dock's controls holds the dock open, as a resting
// mouse does. A touch never hovers, so the dock's rest, which reads a hovering pointer,
// never saw it, and the dock folded under the finger when its wait ran out.
//
// The lift is the engine's own sequence for a tap: the pointer's release, then the
// compatibility mouse events (over, enter, move, down, the focus, up) and the click.
// After it the dock is as after any tap on a phone: W-I.8 R-2 (touch), a tap's dock
// lingers from the lift and folds when the linger ends, and a press elsewhere folds it
// at once.

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { DOCK_COLLAPSE_DELAY_MS } from "@glass/components/dock/constants";

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    document.body.innerHTML = "";
    vi.clearAllTimers();
    vi.useRealTimers();
});

const touch = { bubbles: true, composed: true, isPrimary: true, pointerType: "touch" };
const compat = { bubbles: true, composed: true, cancelable: true, button: 0 };

/** The events an engine sends when a finger lifts from a tap on `seat`. */
function lift(root: HTMLElement, seat: HTMLElement) {
    seat.dispatchEvent(new PointerEvent("pointerup", touch));
    seat.dispatchEvent(new MouseEvent("mouseover", compat));
    root.dispatchEvent(new MouseEvent("mouseenter", { ...compat, bubbles: false }));
    seat.dispatchEvent(new MouseEvent("mousemove", compat));
    if (seat.dispatchEvent(new MouseEvent("mousedown", compat))) seat.focus();
    seat.dispatchEvent(new MouseEvent("mouseup", compat));
    seat.dispatchEvent(new MouseEvent("click", compat));
}

function mountOpen() {
    const w = mount(GlassDock, {
        props: { collapse: "open" },
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Options" }, () => "o"),
                h(DockControl, { "aria-label": "More" }, () => "m"),
            ],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    const root = w.element as HTMLElement;
    return { w, root, seat: root.querySelector<HTMLElement>("[aria-label=More]")! };
}

it("holds an open dock under a resting finger", async () => {
    const { w, root, seat } = mountOpen();
    await nextTick();
    expect(root.classList.contains("expanded")).toBe(true);
    seat.dispatchEvent(new PointerEvent("pointerdown", touch));
    vi.advanceTimersByTime(DOCK_COLLAPSE_DELAY_MS * 3);
    await nextTick();
    expect(root.classList.contains("expanded"), "the finger rests on a seat").toBe(true);
    w.unmount();
});

it("after the lift, the dock is as after a tap: it lingers from the lift (R-2)", async () => {
    const { w, root, seat } = mountOpen();
    await nextTick();
    vi.advanceTimersByTime(20);
    seat.dispatchEvent(new PointerEvent("pointerdown", touch));
    vi.advanceTimersByTime(DOCK_COLLAPSE_DELAY_MS * 3);
    lift(root, seat);
    vi.advanceTimersByTime(DOCK_COLLAPSE_DELAY_MS - 50);
    await nextTick();
    expect(root.classList.contains("expanded"), "after the lift").toBe(true);
    expect(document.activeElement, "the tapped seat keeps focus").toBe(seat);
    vi.advanceTimersByTime(100);
    await nextTick();
    expect(root.classList.contains("collapsed"), "the linger from the lift").toBe(true);
    w.unmount();
});

it("after the lift, a press elsewhere folds it at once", async () => {
    const { w, root, seat } = mountOpen();
    await nextTick();
    vi.advanceTimersByTime(20);
    seat.dispatchEvent(new PointerEvent("pointerdown", touch));
    lift(root, seat);
    await nextTick();
    expect(root.classList.contains("expanded"), "after the lift").toBe(true);

    // A press elsewhere on the page folds it, as after any tap.
    document.body.dispatchEvent(new PointerEvent("pointerdown", touch));
    vi.advanceTimersByTime(50);
    await nextTick();
    expect(root.classList.contains("collapsed"), "a press elsewhere").toBe(true);
    w.unmount();
});
