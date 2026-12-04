// The round-4 critic's reading: a site that takes a slider's press in the capture phase
// and waits for its release on `window`, as daraksha's two dock scrubs do
// (`@pointerdown.capture="grab"`, then `addEventListener("pointerup" | "pointercancel")`
// on window). A press that goes to the page: a swipe across the track, which the browser
// ends with a cancel, and a press that wanders, which ends with a release. A tap and a
// slide are the controls.
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";

const RECT = { x: 0, y: 0, left: 0, top: 0, right: 200, bottom: 20, width: 200, height: 20 };
let id = 40;

function pointer(el: EventTarget, type: string, x: number, y: number): void {
    const event = new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId: id,
        pointerType: "touch",
        isPrimary: true,
        clientX: x,
        clientY: y,
        button: 0,
        buttons: type === "pointerup" || type === "pointercancel" ? 0 : 1,
    });
    Object.defineProperty(event, "isTrusted", { value: true });
    el.dispatchEvent(event);
}

const frame = async () => {
    for (let i = 0; i < 2; i++) await new Promise((r) => requestAnimationFrame(r));
    await nextTick();
};

beforeEach(() => {
    id++;
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(RECT as DOMRect);
});
afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

it.each([
    ["a swipe across, ended by the browser's cancel", [[150, 22], [151, 40]], "pointercancel"],
    ["a press that wanders, ended by a release", [[162, 15]], "pointerup"],
    ["a tap", [], "pointerup"],
    ["a slide along", [[165, 10], [180, 10]], "pointerup"],
] as const)("a site's window hears the end of %s", async (_name, moves, end) => {
    const heard = { press: 0, end: 0 };
    const onEnd = () => heard.end++;
    const grab = () => {
        heard.press++;
        window.addEventListener("pointerup", onEnd);
        window.addEventListener("pointercancel", onEnd);
    };
    const wrapper = mount(Slider, {
        props: { modelValue: [50], "aria-label": "Time" },
        attrs: { onPointerdownCapture: grab },
        attachTo: document.body,
    });
    await frame();
    const root = wrapper.element as HTMLElement;
    const at = (root.querySelector(".slider-track") as HTMLElement | null) ?? root;
    pointer(at, "pointerdown", 150, 10);
    for (const [x, y] of moves) pointer(window, "pointermove", x, y);
    pointer(at, end, moves.length ? moves[moves.length - 1]![0] : 150, moves.length ? moves[moves.length - 1]![1] : 10);
    await frame();
    window.removeEventListener("pointerup", onEnd);
    window.removeEventListener("pointercancel", onEnd);
    wrapper.unmount();
    expect(heard.press, "the site saw the press").toBeGreaterThan(0);
    expect(heard.end, "the site's window heard the end").toBeGreaterThan(0);
});
