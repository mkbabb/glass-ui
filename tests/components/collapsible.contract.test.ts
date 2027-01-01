import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { nextTick } from "vue";

import * as CollapsibleSurface from "@glass/components/collapsible";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@glass/components/collapsible";
import { Button } from "@glass/components/button";

afterEach(() => {
    document.body.innerHTML = "";
});

function mountCollapsible(open = false, disabled = false) {
    return mount(
        {
            components: { Collapsible, CollapsibleContent, CollapsibleTrigger },
            data: () => ({ disabled, open }),
            template: `
      <Collapsible v-model:open="open" :disabled="disabled">
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsibleContent force-mount>Disclosure body</CollapsibleContent>
      </Collapsible>
    `,
        },
        { attachTo: document.body },
    );
}

describe("Collapsible product contract", () => {
    it("publishes only the root, trigger, and content owners", () => {
        expect(Object.keys(CollapsibleSurface).sort()).toEqual([
            "Collapsible",
            "CollapsibleContent",
            "CollapsibleTrigger",
        ]);
    });

    it("keeps the trigger and region linked while controlled state changes", async () => {
        const wrapper = mountCollapsible(true);
        const root = wrapper.get('[data-slot="collapsible"]');
        const trigger = wrapper.get('[data-slot="collapsible-trigger"]');
        const content = wrapper.get('[data-slot="collapsible-content"]');

        expect(trigger.attributes("aria-controls")).toBe(content.attributes("id"));
        expect(content.attributes("role")).toBe("region");
        expect(content.attributes("aria-labelledby")).toBe(trigger.attributes("id"));
        expect(trigger.attributes("aria-expanded")).toBe("true");
        expect(root.attributes("data-state")).toBe("open");

        await trigger.trigger("click");
        await nextTick();

        expect((wrapper.vm as unknown as { open: boolean }).open).toBe(false);
        expect(trigger.attributes("aria-expanded")).toBe("false");
        expect(root.attributes("data-state")).toBe("closed");
        expect(content.attributes("data-state")).toBe("closed");

        wrapper.unmount();
    });

    // An uncontrolled disclosure. `open?: boolean` with no own `default` key compiles to
    // `{ type: Boolean }`, and Vue casts an ABSENT Boolean prop to `false`; bound onto
    // `CollapsibleRoot` that reads controlled-and-shut, so `default-open` never paints.
    it("honours default-open when the controlled prop is absent", async () => {
        const wrapper = mount({
            components: { Collapsible, CollapsibleContent, CollapsibleTrigger },
            template: `
        <Collapsible default-open>
          <CollapsibleTrigger>Details</CollapsibleTrigger>
          <CollapsibleContent force-mount>Disclosure body</CollapsibleContent>
        </Collapsible>
      `,
        });

        const root = wrapper.get('[data-slot="collapsible"]');
        const trigger = wrapper.get('[data-slot="collapsible-trigger"]');
        const content = wrapper.get('[data-slot="collapsible-content"]');
        await nextTick();

        expect(root.attributes("data-state")).toBe("open");
        expect(trigger.attributes("aria-expanded")).toBe("true");
        expect(content.attributes("data-state")).toBe("open");

        wrapper.unmount();
    });

    it("uses a native button for Enter and Space activation semantics", () => {
        const wrapper = mountCollapsible();
        const trigger = wrapper.get('[data-slot="collapsible-trigger"]');

        expect(trigger.element.tagName).toBe("BUTTON");
        expect(trigger.attributes("type")).toBe("button");
        (trigger.element as HTMLElement).focus();
        expect(document.activeElement).toBe(trigger.element);

        wrapper.unmount();
    });

    it("prevents activation when the disclosure is disabled", async () => {
        const wrapper = mountCollapsible(false, true);
        const trigger = wrapper.get('[data-slot="collapsible-trigger"]');

        expect(trigger.attributes("disabled")).toBeDefined();
        expect(trigger.attributes("data-disabled")).toBe("");
        await trigger.trigger("click");

        expect((wrapper.vm as unknown as { open: boolean }).open).toBe(false);
        expect(trigger.attributes("aria-expanded")).toBe("false");

        wrapper.unmount();
    });

    it("pins root, trigger, and region hosts when retired vendor attrs are supplied", () => {
        const wrapper = mount({
            components: { Collapsible, CollapsibleContent, CollapsibleTrigger },
            data: () => ({
                contentAttrs: { as: "section", asChild: true },
                rootAttrs: { as: "article", asChild: true, unmountOnHide: false },
                triggerAttrs: { as: "a" },
            }),
            template: `
        <Collapsible v-bind="rootAttrs" default-open>
          <CollapsibleTrigger v-bind="triggerAttrs">Details</CollapsibleTrigger>
          <CollapsibleContent v-bind="contentAttrs" force-mount>
            <span class="body">Disclosure body</span>
          </CollapsibleContent>
        </Collapsible>
      `,
        });

        const root = wrapper.get('[data-slot="collapsible"]');
        const trigger = wrapper.get('[data-slot="collapsible-trigger"]');
        const content = wrapper.get('[data-slot="collapsible-content"]');

        expect(root.element.tagName).toBe("DIV");
        expect(trigger.element.tagName).toBe("BUTTON");
        expect(content.element.tagName).toBe("DIV");
        // The class and the padding sit on the box round the slot, inside the region that clips.
        const body = content.get(".disclosure-content-body").element;
        expect(content.get(".body").element.parentElement).toBe(body);
        expect(body.parentElement).toBe(content.element);
    });

    it("retains the consumed asChild trigger composition with one real button", () => {
        const wrapper = mount({
            components: { Button, Collapsible, CollapsibleContent, CollapsibleTrigger },
            template: `
        <Collapsible default-open>
          <CollapsibleTrigger as-child>
            <Button emphasis="quiet">Details</Button>
          </CollapsibleTrigger>
          <CollapsibleContent force-mount>Disclosure body</CollapsibleContent>
        </Collapsible>
      `,
        });

        const trigger = wrapper.get('[data-slot="collapsible-trigger"]');
        const content = wrapper.get('[data-slot="collapsible-content"]');

        expect(trigger.element.tagName).toBe("BUTTON");
        expect(wrapper.findAll("button")).toHaveLength(1);
        expect(trigger.attributes("aria-controls")).toBe(content.attributes("id"));
    });
});

// A region moves only while its state changes: one mounted in either state is already where
// it belongs.
describe("Collapsible — the height engine", () => {
    const content = () => document.querySelector<HTMLElement>('[data-slot="collapsible-content"]')!;
    const mountPlain = () =>
        mount(
            {
                components: { Collapsible, CollapsibleContent, CollapsibleTrigger },
                template: `<Collapsible default-open><CollapsibleTrigger>Details</CollapsibleTrigger><CollapsibleContent>Disclosure body</CollapsibleContent></Collapsible>`,
            },
            { attachTo: document.body },
        );

    it("arms on a change, holds the content until its row has closed, then lets it go", async () => {
        const wrapper = mountPlain();
        await nextTick();
        expect(content().hasAttribute("data-armed")).toBe(false);
        let land!: () => void;
        const finished = new Promise<void>((ok) => (land = ok));
        content().getAnimations = () => [
            { transitionProperty: "grid-template-rows", finished } as unknown as Animation,
        ];
        await wrapper.get("button").trigger("click");
        await nextTick();
        expect(content().getAttribute("data-armed")).toBe("true");
        expect(content().getAttribute("data-state")).toBe("closed");
        expect(content().hasAttribute("hidden")).toBe(false);
        expect(content().textContent).not.toBe("");
        land();
        await new Promise((ok) => setTimeout(ok));
        expect(content().hasAttribute("data-armed")).toBe(false);
        expect(content().getAttribute("hidden")).toBe("");
        expect(content().textContent).toBe("");
        wrapper.unmount();
        document.body.innerHTML = "";
    });

    it("a press mid-close keeps the region, and the close it cut short never lands", async () => {
        const wrapper = mountPlain();
        await nextTick();
        let cancel!: () => void;
        const finished = new Promise<void>((_, no) => (cancel = no));
        content().getAnimations = () => [
            { transitionProperty: "grid-template-rows", finished } as unknown as Animation,
        ];
        await wrapper.get("button").trigger("click");
        await nextTick();
        content().getAnimations = () => [];
        await wrapper.get("button").trigger("click");
        cancel();
        await new Promise((ok) => setTimeout(ok));
        expect(content().getAttribute("data-state")).toBe("open");
        expect(content().hasAttribute("hidden")).toBe(false);
        expect(content().textContent).not.toBe("");
        wrapper.unmount();
        document.body.innerHTML = "";
    });

    it("measures nothing and writes no height", async () => {
        const wrapper = mountCollapsible(true);
        await nextTick();
        expect(content().getAttribute("style") ?? "").not.toContain("--reka");
        const { readFileSync } = await import("node:fs");
        const sheet = readFileSync("src/components/_shared/disclosure/disclosure.css", "utf8");
        expect(sheet).not.toContain("--reka-");
        wrapper.unmount();
        document.body.innerHTML = "";
    });
});
