import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { nextTick } from "vue";
import { NumberField, NumberFieldInput } from "@glass/components/number-field";
import { Metric, coalesceMetric } from "@glass/components/metric";

/* No face prints a trailing ".0" by default: a whole value reads "167", never "167.0".
   The numbers glass prints itself are NumberField's value (through Intl, on reka-ui's
   formatter) and Metric's value and delta (as written, or Intl's compact form). A page
   that asks for fixed decimals through `formatOptions` still gets them. */

describe("numbers print no trailing zero by default", () => {
    it("NumberField prints a whole value whole, at any step", async () => {
        for (const [value, step] of [
            [167, 0.1],
            [3, 0.5],
            [0, 0.25],
        ] as const) {
            const wrapper = mount({
                components: { NumberField, NumberFieldInput },
                data: () => ({ value }),
                template: `<NumberField v-model="value" :step="${step}" locale="en-US"><NumberFieldInput /></NumberField>`,
            });
            await nextTick();
            expect((wrapper.find("input").element as HTMLInputElement).value).toBe(String(value));
            wrapper.unmount();
        }
    });

    it("Metric prints a whole value and a whole compact value whole", () => {
        expect(coalesceMetric(167, {}).display).toBe("167");
        expect(coalesceMetric(12000, { compact: true, locale: "en-US" }).display).toBe("12K");
        expect(coalesceMetric(2, { signed: true }).display).toBe("+2");
        const wrapper = mount(Metric, { props: { label: "Price", value: 167, delta: 2 } });
        expect(wrapper.text()).not.toMatch(/\d\.0(?!\d)/);
    });
});
