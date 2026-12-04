// A finger resting on a slider inside an open dock keeps the dock open past its idle
// window, as a mouse press there does. The slider holds a touch or pen press until it
// shows its axis; the dock stays open from the press, and only the hand's look waits for
// the slide. With no press the dock folds at its idle window.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { Slider } from "@glass/components/slider";

const RECT = {
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    right: 200,
    bottom: 20,
    width: 200,
    height: 20,
};

/** The browser's own events are trusted, so these are marked so. */
function pointer(
    el: EventTarget,
    type: string,
    pointerType: string,
    x = 100,
    y = 10,
    pointerId = 7,
): void {
    const event = new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId,
        pointerType,
        isPrimary: true,
        clientX: x,
        clientY: y,
        button: 0,
        buttons: type === "pointerup" ? 0 : 1,
    });
    Object.defineProperty(event, "isTrusted", { value: true });
    el.dispatchEvent(event);
}

const wrappers: Array<{ unmount: () => void }> = [];

beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
        RECT as DOMRect,
    );
});
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

async function openDock() {
    const w = mount(GlassDock, {
        props: { collapse: "open" },
        slots: {
            default: () => [h(Slider, { modelValue: [50], "aria-label": "Volume" })],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    wrappers.push(w);
    await nextTick();
    const root = w.element.querySelector('[data-slot="slider"]') as HTMLElement;
    const track = (root.querySelector(".slider-track") as HTMLElement | null) ?? root;
    const expanded = () => w.classes().includes("expanded");
    return { root, track, expanded };
}

it.each([
    ["touch", "rests"],
    ["pen", "rests"],
    ["mouse", "rests"],
    ["touch", "slides"],
])(
    "a %s press that %s 7 s on a slider in an open dock keeps the dock open",
    async (pointerType, how) => {
        const { track, expanded } = await openDock();
        expect(expanded(), "open at mount").toBe(true);
        pointer(track, "pointerdown", pointerType);
        if (pointerType === "touch")
            track.dispatchEvent(new Event("touchstart", { bubbles: true }));
        if (how === "slides") {
            pointer(window, "pointermove", pointerType, 112, 10);
            pointer(window, "pointermove", pointerType, 124, 10);
        }
        vi.advanceTimersByTime(7000);
        await nextTick();
        const open = expanded();
        pointer(window, "pointerup", pointerType);
        expect(open, `open 7 s after a ${pointerType} press that ${how}`).toBe(true);
    },
);

it("two fingers resting 7 s on a slider in an open dock keep it open until both lift", async () => {
    const { track, expanded } = await openDock();
    for (const [x, id] of [
        [100, 7],
        [40, 8],
    ]) {
        pointer(track, "pointerdown", "touch", x, 10, id);
        track.dispatchEvent(new Event("touchstart", { bubbles: true }));
    }
    vi.advanceTimersByTime(7000);
    await nextTick();
    const open = expanded();
    pointer(window, "pointerup", "touch", 40, 10, 8);
    pointer(window, "pointerup", "touch", 100, 10, 7);
    vi.advanceTimersByTime(7000);
    await nextTick();
    expect(open, "open 7 s under two resting fingers").toBe(true);
    expect(expanded(), "folded at its idle window once both have lifted").toBe(false);
});

it("folds at its idle window with no press", async () => {
    const { expanded } = await openDock();
    expect(expanded()).toBe(true);
    vi.advanceTimersByTime(7000);
    await nextTick();
    expect(expanded()).toBe(false);
});

it("gives the dock back to its idle window when a swipe goes to the page", async () => {
    const { track, expanded } = await openDock();
    pointer(track, "pointerdown", "touch");
    pointer(window, "pointermove", "touch", 102, 30);
    pointer(track, "pointercancel", "touch", 102, 30);
    vi.advanceTimersByTime(7000);
    await nextTick();
    expect(expanded()).toBe(false);
});
