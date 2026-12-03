// SelectTrigger opts into the shared coarse-pointer 44px floor.
//
// `[data-control-target]` (styles/utilities/responsive.css) gives a face a
// `min-block-size` and `min-inline-size` of `--touch-target` under `(pointer: coarse)`.
// Button, SegmentedTabs and Slider already carry it. Without it a Select trigger whose
// height a consumer sets lower (a compact `h-8`) paints under the touch target on a
// phone. The command field needs no stamp here: it takes `--control-h-md`, which holds
// the same floor under a coarse pointer.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent } from "vue";

import Select from "@glass/components/select/Select.vue";
import SelectTrigger from "@glass/components/select/SelectTrigger.vue";
import SelectValue from "@glass/components/select/SelectValue.vue";

const mounted: Array<ReturnType<typeof mount>> = [];
afterEach(() => {
    while (mounted.length) mounted.pop()?.unmount();
});

describe("coarse-pointer touch floor on the Select trigger", () => {
    it("stamps the Select trigger with data-control-target", () => {
        const Host = defineComponent({
            components: { Select, SelectTrigger, SelectValue },
            template: `
                <Select>
                    <SelectTrigger class="h-8"><SelectValue placeholder="Pick" /></SelectTrigger>
                </Select>
            `,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        mounted.push(wrapper);
        const trigger = wrapper.get('[data-slot="select-trigger"]');
        expect(trigger.attributes()).toHaveProperty("data-control-target");
    });
});
