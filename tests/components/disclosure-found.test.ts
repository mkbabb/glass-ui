// With `unmountOnHide` false, closed content rests as `hidden="until-found"`: the browser finds
// it, says `beforematch`, and the region opens through its own model. By default it leaves the page.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { provideRowList } from "@glass/components/_shared/menu/rowList";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@glass/components/accordion";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glass/components/collapsible";
import { ConfiguratorLayer } from "@glass/components/configurator";

const frames = () => new Promise((ok) => setTimeout(ok, 60));
const found = (el: Element) => el.dispatchEvent(new Event("beforematch", { bubbles: true }));
afterEach(() => {
    document.body.innerHTML = "";
});

function collapsible(props: Record<string, unknown> = {}, content: Record<string, unknown> = {}, inner?: () => unknown) {
    const open = ref(false);
    const Host = defineComponent(() => () =>
        h("div", {}, h(Collapsible, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v), unmountOnHide: false, ...props }, () => [
            h(CollapsibleTrigger, {}, () => "Title"),
            h(CollapsibleContent, { "data-c": "", ...content }, inner ?? (() => "pelican")),
        ])));
    const wrapper = mount(Host, { attachTo: document.body });
    return { open, wrapper, region: () => document.querySelector<HTMLElement>("[data-c]")! };
}

describe("closed content can be found", () => {
    it("a closed Collapsible keeps its content, hidden, and opens on a find", async () => {
        const { open, region } = collapsible();
        await frames();
        expect(region().textContent).toContain("pelican");
        expect(region().hasAttribute("hidden")).toBe(true);
        found(region());
        await frames();
        expect(open.value).toBe(true);
    });

    it("by default it leaves the page, and a force-mounted region stays as it was", async () => {
        const plain = collapsible({ unmountOnHide: undefined });
        await frames();
        expect(plain.region().textContent).not.toContain("pelican");
        expect(plain.region().getAttribute("hidden")).toBe("");
        plain.wrapper.unmount();
        const { region } = collapsible({ unmountOnHide: undefined }, { forceMount: true });
        await frames();
        expect(region().textContent).toContain("pelican");
        expect(region().hasAttribute("hidden")).toBe(false);
    });

    it("a force-mounted region rests hidden too", async () => {
        const { region } = collapsible({}, { forceMount: true });
        await frames();
        expect(region().textContent).toContain("pelican");
        expect(region().hasAttribute("hidden")).toBe(true);
    });

    it("a disabled region, which nothing can open, leaves the page while closed", async () => {
        const { region } = collapsible({ disabled: true });
        await frames();
        expect(region().textContent).not.toContain("pelican");
    });

    it("a region opened by a find says so until it closes", async () => {
        const { open, region } = collapsible();
        await frames();
        found(region());
        await frames();
        expect(region().hasAttribute("data-found")).toBe(true);
        open.value = false;
        await frames();
        expect(region().hasAttribute("data-found")).toBe(false);
    });

    it("a failed check opens the region only where it moves focus into it", async () => {
        const { open, region } = collapsible({}, {}, () => h("input", { required: true }));
        await frames();
        const field = region().querySelector("input")!;
        field.dispatchEvent(new Event("invalid"));
        await frames();
        expect(open.value).toBe(false);
        expect(region().hasAttribute("hidden")).toBe(true);
        field.dispatchEvent(new Event("invalid"));
        field.focus();
        await frames();
        expect(open.value).toBe(true);
    });

    it("a disabled region that is force-mounted stays shut, and hidden, on a find", async () => {
        const { open, region } = collapsible({ disabled: true }, { forceMount: true });
        await frames();
        region().removeAttribute("hidden");
        found(region());
        await frames();
        expect(open.value).toBe(false);
        expect(region().hasAttribute("hidden")).toBe(true);
    });

    it("a find inside a nested region leaves the one that holds it as it was", async () => {
        const { open, region } = collapsible({}, {}, () => h("p", { "data-n": "" }, "nested"));
        open.value = true;
        await frames();
        found(region().querySelector("[data-n]")!);
        await frames();
        expect(open.value).toBe(true);
    });

    it("an Accordion opens the item, and one item can answer `unmountOnHide` for itself", async () => {
        const at = ref<string | undefined>("a");
        const Host = defineComponent(() => () =>
            h(Accordion, { type: "single", modelValue: at.value, "onUpdate:modelValue": (v: string | string[] | undefined) => (at.value = v as string) }, () =>
                ["a", "b", "c"].map((value) =>
                    h(AccordionItem, { value, unmountOnHide: value === "b" ? false : undefined }, () => [
                        h(AccordionTrigger, {}, () => value),
                        h(AccordionContent, { [`data-${value}`]: "" }, () => `body ${value}`),
                    ]))));
        mount(Host, { attachTo: document.body });
        await frames();
        const b = document.querySelector("[data-b]")!;
        expect(b.hasAttribute("hidden")).toBe(true);
        expect(document.querySelector("[data-c]")?.textContent ?? "").not.toContain("body c");
        found(b);
        await frames();
        expect(at.value).toBe("b");
    });

    it("a found item asks the item closing for it when it is done, and never the page", async () => {
        const page = vi.fn(() => []);
        const own = Object.getOwnPropertyDescriptor(document, "getAnimations");
        Object.defineProperty(document, "getAnimations", { configurable: true, value: page });
        mount(defineComponent(() => () =>
            h(Accordion, { type: "single", defaultValue: "a", unmountOnHide: false }, () => ["a", "b"].map((value) =>
                h(AccordionItem, { value }, () => [h(AccordionTrigger, {}, () => value), h(AccordionContent, { [`data-${value}`]: "" }, () => value)])))), { attachTo: document.body });
        await frames();
        const asked = vi.fn(() => []);
        document.querySelector<HTMLElement>("[data-a]")!.getAnimations = asked;
        found(document.querySelector("[data-b]")!);
        await frames();
        expect(asked).toHaveBeenCalled();
        expect(page).not.toHaveBeenCalled();
        if (own) Object.defineProperty(document, "getAnimations", own);
        else delete (document as Partial<Document>).getAnimations;
    });

    it("the arrow keys go by an Accordion's own headers once an item keeps its content", async () => {
        const inner = () => h("button", { "data-reka-collection-item": "", "data-in": "" }, "x");
        for (const [keep, next] of [[false, "b"], [undefined, "in"]] as const) {
            const wrapper = mount(defineComponent(() => () =>
                h(Accordion, { type: "single", defaultValue: "a", unmountOnHide: keep }, () => ["a", "b"].map((value) =>
                    h(AccordionItem, { value }, () => [h(AccordionTrigger, { [`data-${value}`]: "" }, () => value), h(AccordionContent, {}, inner)])))), { attachTo: document.body });
            await frames();
            const first = document.querySelector<HTMLElement>("[data-a]")!;
            first.focus();
            first.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
            expect(document.activeElement?.hasAttribute(`data-${next}`)).toBe(true);
            wrapper.unmount();
        }
    });

    // Where no trigger can take it, the browser cells read that the overlay does.
    it("a region that closes round the focus gives it to its trigger", async () => {
        const { open, region } = collapsible({}, {}, () => h("button", {}, "Done"));
        open.value = true;
        await frames();
        region().querySelector("button")!.focus();
        open.value = false;
        await nextTick();
        expect(document.activeElement).toBe(document.querySelector("[data-slot=collapsible-trigger]"));
    });

    // The browser focuses the field a link names right after it has said `beforematch`.
    it("a link to a field in a region closed before leaves the focus on the field", async () => {
        const { open, region } = collapsible({}, {}, () => h("input", {}));
        open.value = true;
        await frames();
        open.value = false;
        await frames();
        found(region());
        region().querySelector("input")!.focus();
        await frames();
        expect(open.value).toBe(true);
        expect(document.activeElement).toBe(region().querySelector("input"));
    });

    it("a link to a field in a region its page holds shut gives the focus to the trigger", async () => {
        const { region } = collapsible({ "onUpdate:open": () => {} }, {}, () => h("input", {}));
        await frames();
        found(region());
        region().querySelector("input")!.focus();
        await frames();
        expect(region().hasAttribute("hidden")).toBe(true);
        expect(document.activeElement).toBe(document.querySelector("[data-slot=collapsible-trigger]"));
    });

    it("among a menu's or a Command's rows it leaves the page whatever it is asked", async () => {
        const Rows = defineComponent((_, { slots }) => { provideRowList(); return () => slots.default?.(); });
        mount(defineComponent(() => () => h(Rows, {}, () => h(Collapsible, { unmountOnHide: false }, () => h(CollapsibleContent, { "data-c": "" }, () => "pelican")))), { attachTo: document.body });
        await frames();
        expect(document.querySelector("[data-c]")!.textContent).not.toContain("pelican");
    });

    it("a ConfiguratorLayer is `inert` while closed, and findable only where it is asked", async () => {
        const wrapper = mount(ConfiguratorLayer, { props: { label: "Layer", defaultOpen: false }, attachTo: document.body });
        await frames();
        const body = () => wrapper.get("[role=region]");
        expect([body().attributes("inert"), body().attributes("aria-hidden"), body().attributes("hidden")]).toEqual(["", "true", undefined]);
        wrapper.unmount();
    });
});
