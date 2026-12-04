// The round-4 critic's reading: a finger resting on a slider inside an open dock, past
// the dock's idle window. On the heads the slider's press takes the dock's keep-open
// token at once. A mouse press and a sliding finger are the controls.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { Slider } from "@glass/components/slider";

const RECT = { x: 0, y: 0, left: 0, top: 0, right: 200, bottom: 20, width: 200, height: 20 };

function pointer(el: EventTarget, type: string, pointerType: string, x = 100, y = 10): void {
    const event = new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId: 7,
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

function touch(el: EventTarget, type: string): void {
    const event = new Event(type, { bubbles: true, cancelable: true }) as Event & {
        touches: unknown[];
        changedTouches: unknown[];
    };
    event.touches = [{}];
    event.changedTouches = [{}];
    el.dispatchEvent(event);
}

const wrappers: Array<{ unmount: () => void }> = [];

beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(RECT as DOMRect);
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
    const expanded = () => w.classes().includes("expanded");
    return { root, expanded };
}

it.each([
    ["touch", "rests"],
    ["mouse", "rests"],
    ["touch", "slides"],
])("a %s press that %s 7 s on a slider in an open dock keeps the dock open", async (pointerType, how) => {
    const { root, expanded } = await openDock();
    expect(expanded(), "open at mount").toBe(true);
    const at = (root.querySelector(".slider-track") as HTMLElement | null) ?? root;
    pointer(at, "pointerdown", pointerType);
    if (pointerType === "touch") touch(at, "touchstart");
    if (how === "slides") {
        pointer(window, "pointermove", pointerType, 112, 10);
        pointer(window, "pointermove", pointerType, 124, 10);
    }
    vi.advanceTimersByTime(7000);
    await nextTick();
    const open = expanded();
    pointer(window, "pointerup", pointerType);
    expect(open, `open 7 s after a ${pointerType} press that ${how}`).toBe(true);
});
