// The rail's number: the `#count` slot sits inside the rail after the dots, takes the
// rail's step, and is hidden from assistive tech; `--pager-text-ink` is its ink.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { mount } from "@vue/test-utils";
import { defineComponent } from "vue";
import { describe, expect, it } from "vitest";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const Counted = defineComponent({
    components: { PagerDots },
    data: () => ({ active: 6, count: 18 }),
    template: `<PagerDots v-model:active="active" :count="count">
        <template #count="{ active, count }"><b>{{ active + 1 }}</b>/{{ count }}</template>
    </PagerDots>`,
});

describe("PagerDots #count", () => {
    it("reads the rail's own position, inside the rail, after the dots", () => {
        const wrapper = mount(Counted);
        const number = wrapper.get('[data-slot="pager-count"]');
        expect(number.get(".pager-count-now").text()).toBe("7/18");
        expect(number.attributes("aria-hidden")).toBe("true");
        expect(number.element.parentElement).toBe(wrapper.get('[data-slot="pager-dots"]').element);
        expect(number.element.previousElementSibling?.classList.contains("pager-track")).toBe(true);
    });

    it("steps with the dots", async () => {
        const wrapper = mount(Counted);
        await wrapper.get('[tabindex="0"]').trigger("keydown", { key: "ArrowRight" });
        expect(wrapper.get(".pager-count-now").text()).toBe("8/18");
        await wrapper.get('[tabindex="0"]').trigger("keydown", { key: "End" });
        expect(wrapper.get(".pager-count-now").text()).toBe("18/18");
    });

    it("holds the room of its last step from the first, unseen, so a new digit moves nothing", async () => {
        const wrapper = mount(Counted);
        const room = wrapper.get(".pager-count-room");
        expect(room.text()).toBe("18/18");
        await wrapper.get('[tabindex="0"]').trigger("keydown", { key: "Home" });
        expect(wrapper.get(".pager-count-now").text()).toBe("1/18");
        expect(wrapper.get(".pager-count-room").text()).toBe("18/18");
        const sfc = readFileSync(
            resolve(__dirname, "../../../src/components/pager-dots/PagerDots.vue"),
            "utf8",
        ).replace(/\/\*[\s\S]*?\*\//g, "");
        expect(sfc).toMatch(/\.pager-count-now,\s*\.pager-count-room\s*\{[^}]*grid-area:\s*1 \/ 1/);
        expect(sfc).toMatch(/\.pager-count-room\s*\{[^}]*visibility:\s*hidden/);
    });

    it("lets the track shrink to one cell, and no further", () => {
        const sfc = readFileSync(
            resolve(__dirname, "../../../src/components/pager-dots/PagerDots.vue"),
            "utf8",
        ).replace(/\/\*[\s\S]*?\*\//g, "");
        const track = sfc.match(/\.pager-track\s*\{([^}]*)\}/)?.[1] ?? "";
        expect(track).toMatch(/min-inline-size:\s*min-content;/);
        expect(track).toMatch(/min-block-size:\s*min\(var\(--pager-hit-cell\), var\(--_pager-room\)\);/);
    });

    it("renders nothing of its own without the slot", () => {
        const wrapper = mount(PagerDots, { props: { count: 4 } });
        expect(wrapper.find('[data-slot="pager-count"]').exists()).toBe(false);
    });

    it("inks the number with --pager-text-ink, set apart from the resting pip ink", () => {
        const sfc = readFileSync(
            resolve(__dirname, "../../../src/components/pager-dots/PagerDots.vue"),
            "utf8",
        ).replace(/\/\*[\s\S]*?\*\//g, "");
        const ink = sfc.match(/--pager-text-ink:\s*([^;]+);/)?.[1];
        const resting = sfc.match(/--pager-dot-inactive:\s*([^;]+);/)?.[1];
        expect(ink).toBe("color-mix(in srgb, var(--foreground) 72%, transparent)");
        expect(ink).not.toBe(resting);
        expect(sfc).toMatch(/\.pager-count\s*\{[^}]*color:\s*var\(--pager-text-ink\)/);
    });
});
