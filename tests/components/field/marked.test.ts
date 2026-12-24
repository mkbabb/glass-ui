// A field a blocked submit marked is read again when its rules change and when the form goes.
import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, reactive } from "vue";
import { Input } from "@glass/components/input";

// happy-dom has no `:user-invalid`: here it is the platform's rule, once a check has failed.
const asked = new WeakSet<Element>();
beforeEach(() => {
    const matches = Element.prototype.matches;
    vi.spyOn(Element.prototype, "matches").mockImplementation(function (this: Element, s: string) {
        const el = this as HTMLInputElement;
        return s === ":user-invalid" ? asked.has(el) && el.willValidate && !el.validity.valid : matches.call(this, s);
    });
});
afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

async function blocked(rules: Record<string, unknown>) {
    const state = reactive({ rules });
    const wrapper = mount(
        defineComponent(() => () => h("form", {}, h(Input, { name: "field", "aria-label": "Field", ...state.rules }))),
        { attachTo: document.body },
    );
    await flushPromises();
    const input = wrapper.find("input").element as HTMLInputElement;
    if (rules.title) input.setCustomValidity("Taken");
    asked.add(input);
    input.dispatchEvent(new Event("invalid"));
    await flushPromises();
    const marked = () => input.getAttribute("aria-invalid") === "true";
    expect(marked()).toBe(true);
    return { state, wrapper, input, marked };
}

describe("a marked field", () => {
    it("is cleared as `required` goes, and marked again as it comes back", async () => {
        const { state, marked } = await blocked({ required: true });
        state.rules = {};
        await vi.waitFor(() => expect(marked()).toBe(false));
        state.rules = { required: true };
        await vi.waitFor(() => expect(marked()).toBe(true));
    });

    it("is cleared as the site takes its own message back", async () => {
        const { input, marked } = await blocked({ title: "own rule" });
        input.setCustomValidity("");
        await flushPromises();
        expect(marked()).toBe(false);
    });

    it("leaves the element's own `setCustomValidity` as it found it", async () => {
        const { input, wrapper } = await blocked({ required: true });
        expect(Object.hasOwn(input, "setCustomValidity")).toBe(true);
        wrapper.unmount();
        expect(Object.hasOwn(input, "setCustomValidity")).toBe(false);
    });
});
