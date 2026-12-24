// What a reader hears of a glass part, it hears once.
import { mount } from "@vue/test-utils";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { provideStepAnnouncer, useStepAnnouncer } from "@glass/components/deck/announcer";
import { NumberField, NumberFieldInput } from "@glass/components/number-field";
import { Slider } from "@glass/components/slider";

afterEach(() => {
    document.body.innerHTML = "";
});

describe("one voice a sequence", () => {
    const Speaker = defineComponent({
        props: { count: { type: Number, required: true }, index: { type: Number, default: 0 }, wants: { type: Boolean, default: true } },
        setup(props) {
            const speaks = useStepAnnouncer(() => ({ count: props.count, index: props.index }), () => props.wants);
            return () => h("i", {}, speaks.value ? "yes" : "no");
        },
    });
    const Root = defineComponent((_, { slots }) => {
        provideStepAnnouncer();
        return () => h("div", {}, slots.default?.());
    });
    const said = (el: Element) => [...el.querySelectorAll("i")].map((i) => i.textContent);

    it("the first speaker says the step; a rail that counts something else still speaks", async () => {
        const first = ref(true);
        const Host = defineComponent(() => () =>
            h(Root, {}, () => [h(Speaker, { count: 8, wants: first.value }), h(Speaker, { count: 8 }), h(Speaker, { count: 3 })]));
        const w = mount(Host);
        expect(said(w.element)).toEqual(["yes", "no", "yes"]);
        first.value = false;
        await nextTick();
        expect(said(w.element)).toEqual(["no", "yes", "yes"]);
    });

    it("a rail of the same count that steps by itself is another sequence, from then on", async () => {
        const deck = ref(0);
        const photo = ref(0);
        const Host = defineComponent(() => () =>
            h(Root, {}, () => [h(Speaker, { count: 3, index: deck.value }), h(Speaker, { count: 3, index: deck.value }), h(Speaker, { count: 3, index: photo.value })]));
        const w = mount(Host);
        deck.value = 1;
        photo.value = 1;
        await nextTick();
        expect(said(w.element)).toEqual(["yes", "no", "no"]);
        photo.value = 2;
        await nextTick();
        await nextTick();
        expect(said(w.element)).toEqual(["yes", "no", "yes"]);
        photo.value = 1;
        await nextTick();
        expect(said(w.element)).toEqual(["yes", "no", "yes"]);
    });

    it("a part outside any sequence speaks", () => {
        const w = mount(defineComponent(() => () => h("div", {}, [h(Speaker, { count: 8 }), h(Speaker, { count: 8 })])));
        expect(said(w.element)).toEqual(["yes", "yes"]);
    });
});

it("a Slider's name is on its thumb, not on its root", async () => {
    const w = mount(Slider, { props: { modelValue: [40] }, attrs: { "aria-label": "Zoom", id: "z", "data-x": "1" }, attachTo: document.body });
    await nextTick();
    expect(w.element.getAttribute("aria-label")).toBeNull();
    expect(w.element.getAttribute("data-x")).toBe("1");
    expect(w.get("[role=slider]").attributes("aria-label")).toBe("Zoom");
    w.unmount();
});

it("an inline Command names its list by its field and leaves the page around it readable", async () => {
    const Host = defineComponent(() => () =>
        h("div", {}, [
            h("p", { id: "beside" }, "beside"),
            h(Command, {}, () => [h(CommandInput, { "aria-label": "Find a place" }), h(CommandList, {}, () => h(CommandItem, { value: "a" }, () => "A"))]),
        ]));
    mount(Host, { attachTo: document.body });
    await new Promise((ok) => setTimeout(ok, 50));
    expect(document.querySelector("#beside")?.closest("[aria-hidden=true]")).toBeNull();
    const list = document.querySelector("[role=listbox]")!;
    expect(document.querySelector("[role=combobox]")?.getAttribute("aria-controls")).toBe(list.id);
    expect(list.getAttribute("aria-label")).toBe("Find a place");
});

it("a NumberField's name reaches the input a person tabs to, unless the input has its own", () => {
    const field = (attrs: Record<string, unknown>) =>
        mount(NumberField, { attrs: { "aria-label": "Quantity" }, slots: { default: () => h(NumberFieldInput, attrs) } })
            .get("[role=spinbutton]")
            .attributes("aria-label");
    expect(field({})).toBe("Quantity");
    expect(field({ "aria-label": "How many" })).toBe("How many");
    expect(field({ id: "qty" })).toBeUndefined();
});

it("a hint's second copy, kept for the description, is not drawn", () => {
    const css = readFileSync("src/styles/glass/overlay-plate.css", "utf8");
    expect(css).toMatch(/\[data-slot="tooltip-content"\] > \[role="tooltip"\]\s*\{\s*display:\s*none;/);
});
