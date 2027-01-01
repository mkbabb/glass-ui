// PagerDots names its dots from `slideLabel`, in a glass Tooltip. Without the prop the
// rail is what it was: "Go to slide n of N" and no tooltip nodes. With it, a touch or pen
// press held for half a second shows the name while the finger stays down, and the lift
// that follows selects nothing; a tap selects and shows nothing. The hover and the
// keyboard-focus paths are reka's, read in a browser.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const NAMES = ["Materials", "Methods", "Results"];
const wrappers: Array<{ unmount: () => void }> = [];

function mountRail(props: Record<string, unknown> = {}) {
    const wrapper = mount(PagerDots, { props: { count: 3, ...props }, attachTo: document.body });
    wrappers.push(wrapper);
    return wrapper;
}

// The test renderer stubs the portal, so the name's state is read off its trigger: reka
// writes `data-state` (open: "instant-open" or "delayed-open") and `aria-describedby`.
const named = (el: { attributes: (k: string) => string | undefined }) =>
    (el.attributes("data-state") ?? "closed") !== "closed";

function pointer(el: Element, type: string, init: PointerEventInit = {}) {
    el.dispatchEvent(
        new PointerEvent(type, { bubbles: true, pointerType: "touch", clientX: 10, clientY: 10, ...init }),
    );
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
});

describe("PagerDots without slideLabel", () => {
    it("names each dot by its number and renders no tooltip", () => {
        const w = mountRail();
        const dots = w.findAll('[data-slot="pager-dot"]');
        expect(dots.map((d) => d.attributes("aria-label"))).toEqual([
            "Go to slide 1 of 3",
            "Go to slide 2 of 3",
            "Go to slide 3 of 3",
        ]);
        expect(dots[0]!.attributes("data-state")).toBeUndefined();
    });

    it("selects on a long press, as before", async () => {
        const w = mountRail();
        const dot = w.findAll('[data-slot="pager-dot"]')[1]!;
        pointer(dot.element, "pointerdown");
        vi.advanceTimersByTime(700);
        pointer(dot.element, "pointerup");
        await dot.trigger("click", { detail: 1 });
        expect(w.emitted("update:active")?.at(-1)).toEqual([1]);
        expect(named(dot)).toBe(false);
    });
});

describe("PagerDots with slideLabel", () => {
    const slideLabel = (i: number) => NAMES[i]!;

    it("names each dot by what it opens", () => {
        const w = mountRail({ slideLabel });
        expect(w.findAll('[data-slot="pager-dot"]').map((d) => d.attributes("aria-label"))).toEqual(
            ["Materials, 1 of 3", "Methods, 2 of 3", "Results, 3 of 3"],
        );
    });

    it("shows the name while a long touch press stays down, and the lift selects nothing", async () => {
        const w = mountRail({ slideLabel });
        const dot = w.findAll('[data-slot="pager-dot"]')[2]!;
        pointer(dot.element, "pointerdown");
        vi.advanceTimersByTime(499);
        await nextTick();
        expect(named(dot)).toBe(false);
        vi.advanceTimersByTime(1);
        await nextTick();
        expect(named(dot)).toBe(true);
        expect(dot.attributes("aria-describedby")).toBeTruthy();
        pointer(dot.element, "pointerup");
        await dot.trigger("click", { detail: 1 });
        await nextTick();
        expect(w.emitted("update:active")).toBeUndefined();
        expect(named(dot)).toBe(false);
    });

    it("selects on a key after a long press whose lift sent no click", async () => {
        // A touch screen's long press can end with no click (Safari on iOS, or a press the
        // browser turned into its context menu). The click a key sends next carries
        // `detail` 0 and has no pointerdown before it.
        const w = mountRail({ slideLabel });
        const dots = w.findAll('[data-slot="pager-dot"]');
        pointer(dots[2]!.element, "pointerdown");
        vi.advanceTimersByTime(600);
        pointer(dots[2]!.element, "pointerup");
        await nextTick();
        (dots[1]!.element as HTMLButtonElement).click();
        await nextTick();
        expect(w.emitted("update:active")?.at(-1)).toEqual([1]);
    });


    it("selects on a tap and shows no name", async () => {
        const w = mountRail({ slideLabel });
        const dot = w.findAll('[data-slot="pager-dot"]')[1]!;
        pointer(dot.element, "pointerdown");
        vi.advanceTimersByTime(120);
        pointer(dot.element, "pointerup");
        await dot.trigger("click", { detail: 1 });
        vi.advanceTimersByTime(1000);
        await nextTick();
        expect(w.emitted("update:active")?.at(-1)).toEqual([1]);
        expect(named(dot)).toBe(false);
    });

    it("lets the next tap select after a long press that fired no click", async () => {
        const w = mountRail({ slideLabel });
        const dot = w.findAll('[data-slot="pager-dot"]')[1]!;
        pointer(dot.element, "pointerdown");
        vi.advanceTimersByTime(600);
        pointer(dot.element, "pointerup");
        pointer(dot.element, "pointerdown");
        pointer(dot.element, "pointerup");
        await dot.trigger("click", { detail: 1 });
        expect(w.emitted("update:active")?.at(-1)).toEqual([1]);
    });

    it("drops the long press once the finger travels past the slop", async () => {
        const w = mountRail({ slideLabel });
        const dot = w.findAll('[data-slot="pager-dot"]')[1]!;
        pointer(dot.element, "pointerdown");
        pointer(dot.element, "pointermove", { clientX: 10, clientY: 30 });
        vi.advanceTimersByTime(700);
        await nextTick();
        expect(named(dot)).toBe(false);
    });

    it("opens nothing for a mouse held down", async () => {
        const w = mountRail({ slideLabel });
        const dot = w.findAll('[data-slot="pager-dot"]')[1]!;
        pointer(dot.element, "pointerdown", { pointerType: "mouse" });
        vi.advanceTimersByTime(700);
        await nextTick();
        expect(named(dot)).toBe(false);
    });
});
