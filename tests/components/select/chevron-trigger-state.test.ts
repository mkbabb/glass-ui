// The Select chevron turns on its own Select's open state, never on an ancestor's.
//
// A closed Select inside an open Sheet or Popover showed its chevron up: the rotation was
// an `in-data-[state=open]` variant, which matches any open ancestor. It now keys on the
// chevron's own `data-turned`, which the trigger sets from its own Select root. happy-dom
// runs no Tailwind, so the variant is read from the template and the attribute from the
// mounted tree.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, nextTick } from "vue";

import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import Select from "@glass/components/select/Select.vue";
import SelectTrigger from "@glass/components/select/SelectTrigger.vue";
import SelectValue from "@glass/components/select/SelectValue.vue";

const sfc = readFileSync(join(process.cwd(), "src/components/select/SelectTrigger.vue"), "utf8");
const template = sfc.slice(sfc.indexOf("<template>"));

const mounted: Array<ReturnType<typeof mount>> = [];
afterEach(() => {
    while (mounted.length) mounted.pop()?.unmount();
});

describe("SelectTrigger chevron", () => {
    it("rotates on its own data-turned, never on an ancestor's open state", () => {
        expect(template).not.toMatch(/in-data-\[state=open\]/);
        expect(template).toMatch(/data-\[turned\]:rotate-180/);
    });

    it("stays unturned while closed inside an open Popover, and turns when it opens", async () => {
        const Host = defineComponent({
            components: { Popover, PopoverContent, PopoverTrigger, Select, SelectTrigger, SelectValue },
            props: { selectOpen: { type: Boolean, default: false } },
            template: `
                <Popover :open="true">
                    <PopoverTrigger>Filters</PopoverTrigger>
                    <PopoverContent>
                        <Select :open="selectOpen">
                            <SelectTrigger><SelectValue placeholder="Pick" /></SelectTrigger>
                        </Select>
                    </PopoverContent>
                </Popover>
            `,
        });
        const wrapper = mount(Host, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        mounted.push(wrapper);
        await nextTick();
        const chevron = () =>
            document.querySelector('[data-slot="select-trigger"] [data-slot="disclosure-chevron"]');
        expect(chevron()).not.toBeNull();
        expect(chevron()!.closest('[data-state="open"]')).not.toBeNull();
        expect(chevron()!.hasAttribute("data-turned")).toBe(false);
        await wrapper.setProps({ selectOpen: true });
        await nextTick();
        expect(chevron()!.hasAttribute("data-turned")).toBe(true);
    });
});
