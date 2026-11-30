// The round-4 critic's unit cell, copied into a cure tree's tests/components/_shared/:
// a trigger re-laid during the leave, then a scroll that does not move it (a fixed dock,
// a stuck bar, or any other scroller on the page): the held box must not take the re-lay.
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import { useLeavingPopper } from "@glass/components/_shared/overlay/leaving-popper";

describe("useLeavingPopper latch, a re-lay then a scroll", () => {
    it("holds the box through a re-lay that a later scroll does not carry", async () => {
        const open = ref(true);
        const [trigger, content, other] = ["button", "div", "div"].map((t) => document.createElement(t));
        document.body.append(trigger, content, other);
        let at = { x: 16, y: 700 };
        trigger.getBoundingClientRect = () => new DOMRect(at.x, at.y, 120, 44);
        let leaving: ReturnType<typeof useLeavingPopper> | undefined;
        const wrapper = mount(
            defineComponent({
                setup() {
                    leaving = useLeavingPopper({
                        open: () => open.value,
                        anchor: () => trigger,
                        trigger: () => trigger,
                        content: () => content,
                    });
                    return () => h("div");
                },
            }),
            { attachTo: document.body },
        );
        open.value = false;
        await nextTick();
        const held = () => leaving!.reference.value!.getBoundingClientRect();
        // The trigger is re-laid 30 px (a dock's label grows on a section pick).
        at = { x: 16, y: 730 };
        expect(held()).toMatchObject({ x: 16, y: 700 });
        // Then a scroller the trigger does not sit in scrolls (fourier's <main> after the
        // route change; the trigger is in a fixed dock).
        other.dispatchEvent(new Event("scroll"));
        expect(held()).toMatchObject({ x: 16, y: 700 });
        wrapper.unmount();
        [trigger, content, other].forEach((el) => el.remove());
    });
});
