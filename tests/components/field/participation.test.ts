// A form's reset and a disabled `<fieldset>` reach every glass field: its value, the site's
// model, what the form sends and what a person can press.
import { flushPromises, mount } from "@vue/test-utils";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { defineComponent, h, reactive, type Component, type VNode } from "vue";
import { Checkbox } from "@glass/components/checkbox";
import { Input } from "@glass/components/input";
import { NumberField, NumberFieldInput } from "@glass/components/number-field";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";
import { Select, SelectTrigger, SelectValue } from "@glass/components/select";
import { Slider } from "@glass/components/slider";
import { Switch } from "@glass/components/switch";
import { Textarea } from "@glass/components/textarea";

// happy-dom keeps a MutationObserver's callback in a WeakRef, so a collection between two
// lines ends the observer; a browser keeps it for as long as it observes.
class Held<T extends object> {
    constructor(private readonly held: T) {}
    deref(): T {
        return this.held;
    }
}
beforeAll(() => void vi.stubGlobal("WeakRef", Held));
afterAll(() => void vi.unstubAllGlobals());
afterEach(() => {
    document.body.innerHTML = "";
});

const later = async () => {
    await flushPromises();
    await new Promise((ok) => setTimeout(ok, 20));
    await flushPromises();
};

interface Case {
    part: Component;
    first: unknown;
    next: unknown;
    children?: () => VNode[];
    control: string;
}
const CASES: Record<string, Case> = {
    Checkbox: { part: Checkbox, first: false, next: true, control: "[role=checkbox]" },
    Switch: { part: Switch, first: true, next: false, control: "[role=switch]" },
    RadioGroup: {
        part: RadioGroup, first: "a", next: "b", control: "[role=radio]",
        children: () => ["a", "b"].map((value) => h(RadioGroupItem, { value, "aria-label": value })),
    },
    NumberField: { part: NumberField, first: 3, next: 9, control: "[role=spinbutton]", children: () => [h(NumberFieldInput)] },
    Select: { part: Select, first: "a", next: "b", control: "[role=combobox]", children: () => [h(SelectTrigger, { "aria-label": "S" }, () => h(SelectValue))] },
    Slider: { part: Slider, first: [40], next: [70], control: "[role=slider]" },
    Input: { part: Input, first: "one", next: "two", control: "input" },
    Textarea: { part: Textarea, first: "one", next: "two", control: "textarea" },
};

function form(c: Case, off = false) {
    const state = reactive({ value: c.first, off, emitted: 0 });
    const Host = defineComponent(() => () =>
        h("form", {}, h("fieldset", { disabled: state.off }, h("div", {}, h(c.part, {
            name: "field",
            "aria-label": "Field",
            modelValue: state.value,
            "onUpdate:modelValue": (v: unknown) => { state.value = v; state.emitted += 1; },
        }, c.children ? { default: c.children } : undefined)))));
    const wrapper = mount(Host, { attachTo: document.body });
    const el = wrapper.element as HTMLFormElement;
    // happy-dom's `closest` and a control's `form` hand back two objects for one form, so the
    // reset is sent as each; a field answers the one that is its own.
    const reset = () => {
        for (const target of [el, el.querySelector("fieldset")!.closest("form")]) {
            const event = new Event("reset", { bubbles: true, cancelable: true });
            Object.defineProperty(event, "target", { value: target });
            el.dispatchEvent(event);
        }
    };
    return { state, wrapper, el, reset };
}

describe("a form's reset reaches every glass field", () => {
    for (const [name, c] of Object.entries(CASES)) {
        it(`${name}: a person's change goes back to the value the site gave`, async () => {
            const { state, wrapper, reset } = form(c);
            await later();
            // The part's own change, as a person makes it.
            const part = wrapper.findComponent(c.part);
            if (name === "Input" || name === "Textarea") await part.find(c.control).setValue(c.next);
            else part.findComponent({ name: `${name}Root` }).vm.$emit("update:modelValue", c.next);
            await later();
            expect(state.value).toEqual(c.next);
            reset();
            await later();
            expect(state.value).toEqual(c.first);
        });

        it(`${name}: a value the site loads later is the one a reset returns to`, async () => {
            const { state, reset } = form(c);
            await later();
            state.value = c.next;
            await later();
            reset();
            await later();
            expect(state.value).toEqual(c.next);
        });

        it(`${name}: a value the site gives after the person's own, and equal to it, is the site's`, async () => {
            const { state, wrapper, reset } = form(c);
            await later();
            const part = wrapper.findComponent(c.part);
            if (name === "Input" || name === "Textarea") await part.find(c.control).setValue(c.next);
            else part.findComponent({ name: `${name}Root` }).vm.$emit("update:modelValue", c.next);
            await later();
            for (const value of [c.first, c.next]) {
                state.value = value;
                await later();
            }
            reset();
            await later();
            expect(state.value).toEqual(c.next);
        });

        it(`${name}: a cancelled reset changes nothing`, async () => {
            const { state, el, reset } = form(c);
            await later();
            el.addEventListener("reset", (e) => e.preventDefault());
            const before = state.emitted;
            reset();
            await later();
            expect(state.emitted).toBe(before);
        });
    }
});

describe("a disabled fieldset reaches every glass field", () => {
    for (const [name, c] of Object.entries(CASES)) {
        it(`${name}: says disabled while it is, and works again after`, async () => {
            const { state, el } = form(c, true);
            await later();
            const said = () => {
                for (let at = el.querySelector(c.control); at && at.tagName !== "FIELDSET"; at = at.parentElement) {
                    if (at.hasAttribute("data-disabled") || at.getAttribute("data-state") === "disabled") return true;
                }
                return false;
            };
            await vi.waitFor(() => expect(said()).toBe(true));
            state.off = false;
            await vi.waitFor(() => expect(said()).toBe(false));
        });
    }
});
