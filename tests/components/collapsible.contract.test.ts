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
        // reka stamps the region's own `data-state` only while it is CLOSED — an open
        // force-mounted region carries none, so its ABSENCE is the open assertion here.
        expect(content.attributes("data-state")).toBeUndefined();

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
        expect(content.get(".body").element.parentElement).toBe(content.element);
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

// Design pass 2 (P2-motion-17): a body mounted in either state does not animate; only a
// state change after mount arms the keyframes.
describe("Collapsible — animates only on a change after mount", () => {
    it("mounts closed and open un-armed, and arms on the first toggle", async () => {
        for (const open of [false, true]) {
            const wrapper = mountCollapsible(open);
            await nextTick();
            const content = () =>
                document.querySelector<HTMLElement>('[data-slot="collapsible-content"]')!;
            expect(content().hasAttribute("data-armed")).toBe(false);
            await wrapper.get("button").trigger("click");
            await nextTick();
            expect(content().hasAttribute("data-armed")).toBe(true);
            wrapper.unmount();
            document.body.innerHTML = "";
        }
    });

    it("keys every disclosure keyframe on the armed attribute", async () => {
        const { readFileSync } = await import("node:fs");
        const css = readFileSync("src/components/_shared/disclosure/disclosure.css", "utf8")
            .replace(/\/\*[\s\S]*?\*\//g, "");
        for (const m of css.matchAll(/([^{}]+)\{[^{}]*animation-name:\s*disclosure/g)) {
            expect(m[1]).toContain("[data-armed]");
        }
        // The fade leg is its own animation on the effects bezier.
        expect(css).toMatch(/@keyframes disclosure-open\s*\{\s*from\s*\{\s*block-size: 0;\s*\}/);
        expect(css).toMatch(/animation-timing-function:\s*var\(--spring-present\),\s*var\(--ease-out\)/);
    });
});
