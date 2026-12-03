// Critic round 1, M-25: a touch long press whose lift fires no click (iOS Safari's long
// press, a press the browser turned into a context menu) leaves `pressNamed` set. The next
// activation that has no pointerdown before it (Enter or Space on a focused dot, an
// assistive technology's click) is then swallowed by `press()`.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const NAMES = ["Materials", "Methods", "Results"];
const wrappers: Array<{ unmount: () => void }> = [];

function pointer(el: Element, type: string) {
    el.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: "touch", clientX: 10, clientY: 10 }));
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
});

describe("PagerDots: a keyboard activation after a long press that fired no click", () => {
    it("selects the dot the keyboard activates", async () => {
        const w = mount(PagerDots, {
            props: { count: 3, slideLabel: (i: number) => NAMES[i]! },
            attachTo: document.body,
        });
        wrappers.push(w);
        const dots = w.findAll('[data-slot="pager-dot"]');
        // A long press on the last dot: the name shows; the lift fires no click.
        pointer(dots[2]!.element, "pointerdown");
        vi.advanceTimersByTime(600);
        pointer(dots[2]!.element, "pointerup");
        await nextTick();
        // Later, the keyboard activates the second dot: a click with no pointerdown.
        (dots[1]!.element as HTMLButtonElement).click();
        await nextTick();
        expect(w.emitted("update:active")?.at(-1)).toEqual([1]);
    });
});
