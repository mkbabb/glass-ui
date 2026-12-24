// Arrows follow the page's reading: in a page read from the right, the left arrow goes on.
import { afterEach, describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { handleDeckKey } from "@glass/components/deck/composables/useDeckKeyboard";
import { PagerDots } from "@glass/components/pager-dots";
import { Timeline } from "@glass/components/timeline";

function place(dir: "ltr" | "rtl"): HTMLElement {
    const el = document.createElement("div");
    el.style.direction = dir;
    document.body.append(el);
    return el;
}
afterEach(() => (document.body.innerHTML = ""));

describe.each([
    ["ltr", "ArrowRight", "ArrowLeft"],
    ["rtl", "ArrowLeft", "ArrowRight"],
] as const)("%s", (dir, ahead, behind) => {
    it("the deck", () => {
        const deck = { next: vi.fn(), prev: vi.fn(), first: vi.fn(), last: vi.fn(), go: vi.fn() };
        const el = place(dir);
        el.addEventListener("keydown", (e) => handleDeckKey(e, deck as never));
        el.dispatchEvent(new KeyboardEvent("keydown", { key: ahead }));
        expect([deck.next.mock.calls.length, deck.prev.mock.calls.length]).toEqual([1, 0]);
        el.dispatchEvent(new KeyboardEvent("keydown", { key: behind }));
        expect(deck.prev).toHaveBeenCalledTimes(1);
    });

    it("PagerDots", async () => {
        const wrapper = mount(PagerDots, { props: { active: 1, count: 4, ariaLabel: "Pages" }, attachTo: place(dir) });
        (wrapper.element as HTMLElement).style.direction = dir;
        await wrapper.trigger("keydown", { key: ahead });
        expect(wrapper.emitted("select")).toEqual([[2]]);
        wrapper.unmount();
    });

    it("Timeline", async () => {
        const segments = [0.3, 0.6, 1].map((at, i) => ({ key: `k${i}`, label: `S${i}`, at, state: "pending" as const }));
        const wrapper = mount(Timeline, { props: { segments, label: "Steps" }, attachTo: place(dir) });
        (wrapper.element as HTMLElement).style.direction = dir;
        await wrapper.findAll("button")[0]!.trigger("keydown", { key: ahead });
        await nextTick();
        expect(wrapper.findAll("button")[1]!.attributes("tabindex")).toBe("0");
        wrapper.unmount();
    });
});
