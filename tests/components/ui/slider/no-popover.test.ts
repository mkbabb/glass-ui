// A site's own unit tests run a glass Slider where the DOM has no popover: jsdom has no
// `showPopover`, and jsdom 26's selector engine throws on `:popover-open`, a pseudo-class
// it does not know. The Slider's body floats in a popover while it is in use, so it reads
// that state on a hover, a move and a press, and as it is let go or removed. None of
// them may ask such a DOM. happy-dom has no popover either but answers the selector
// `false`, so this file refuses it as jsdom 26 does.
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";

describe("a Slider where the page has no popover", () => {
    const matches = Element.prototype.matches;
    let asked: string[] = [];

    beforeEach(() => {
        asked = [];
        vi.spyOn(Element.prototype, "matches").mockImplementation(function (this: Element, selector: string) {
            if (selector.includes(":popover-open")) {
                asked.push(selector);
                throw new SyntaxError("unknown pseudo-class selector ':popover-open'");
            }
            return matches.call(this, selector);
        });
    });
    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });

    const settle = async () => {
        await nextTick();
        await new Promise((ok) => setTimeout(ok, 50));
    };

    it("has none", () => {
        expect("showPopover" in document.createElement("div")).toBe(false);
        expect(() => document.body.matches(":popover-open")).toThrow(SyntaxError);
    });

    it("is hovered, moved over, pressed, let go and removed without asking for one", async () => {
        const wrapper = mount(Slider, {
            props: { modelValue: [20], "aria-label": "Level" },
            attachTo: document.body,
        });
        await settle();
        const root = wrapper.element as HTMLElement;
        const send = (type: string, pointerType: string) => {
            const event = new PointerEvent(type, { pointerType, pointerId: 1, button: 0, bubbles: true, cancelable: true });
            Object.defineProperty(event, "isTrusted", { value: true });
            root.dispatchEvent(event);
        };
        send("pointerenter", "mouse");
        await settle();
        send("pointermove", "mouse");
        send("pointerleave", "mouse");
        await settle();
        send("pointerdown", "touch");
        send("pointerup", "touch");
        await settle();
        wrapper.unmount();
        expect(asked).toEqual([]);
    });
});
