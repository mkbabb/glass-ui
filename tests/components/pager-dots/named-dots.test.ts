// U/OW glass-type-mark GT-07 — a dot is named by what it opens. With `slideLabel` each
// dot's accessible name is "<label>, i of N" and hovering or focusing it shows the label
// in the glass Tooltip; without it the rail is exactly what it was, with no tooltip nodes.
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const LABELS = ["Overview", "Funding", "Schools", "Providers"];

afterEach(() => {
    document.body.innerHTML = "";
});

describe("PagerDots named dots", () => {
    it("names each dot '<label>, i of N' and shows the label in a glass tooltip on focus", async () => {
        const w = mount(PagerDots, {
            props: { count: 4, slideLabel: (i: number) => LABELS[i] },
            attachTo: document.body,
            // The suite stubs Teleport; the tooltip's plate is the thing under test here.
            global: { stubs: { teleport: false } },
        });
        const dots = w.findAll('[data-slot="pager-dot"]');
        expect(dots.map((d) => d.attributes("aria-label"))).toEqual([
            "Overview, 1 of 4",
            "Funding, 2 of 4",
            "Schools, 3 of 4",
            "Providers, 4 of 4",
        ]);
        expect(document.querySelector('[data-slot="tooltip-content"]')).toBeNull();

        (dots[1].element as HTMLButtonElement).focus();
        await dots[1].trigger("focus");
        await new Promise((r) => setTimeout(r, 30));
        await nextTick();
        expect(dots[1].attributes("data-state")).toMatch(/open/);
        const tip = document.querySelector('[data-slot="tooltip-content"]');
        expect(tip, "focusing a named dot opens no tooltip").not.toBeNull();
        expect(tip!.textContent).toContain("Funding");
        w.unmount();
    });

    it("renders no tooltip and keeps 'Go to slide N' without slideLabel", async () => {
        const w = mount(PagerDots, { props: { count: 3 }, attachTo: document.body });
        const dots = w.findAll('[data-slot="pager-dot"]');
        expect(dots.map((d) => d.attributes("aria-label"))).toEqual([
            "Go to slide 1",
            "Go to slide 2",
            "Go to slide 3",
        ]);
        await dots[1].trigger("focus");
        await nextTick();
        expect(document.querySelector('[data-slot="tooltip-content"]')).toBeNull();
        expect(w.html()).not.toMatch(/data-state="(closed|delayed-open|instant-open)"/);
        w.unmount();
    });

    it("named dots keep the roving tab stop and the paging keys", async () => {
        const w = mount(PagerDots, {
            props: { count: 4, slideLabel: (i: number) => LABELS[i] },
            attachTo: document.body,
        });
        expect(w.findAll('[data-slot="pager-dot"][tabindex="0"]')).toHaveLength(1);
        await w.get('[role="group"]').trigger("keydown", { key: "ArrowRight" });
        expect(w.emitted("update:active")?.at(-1)).toEqual([1]);
        w.unmount();
    });
});
