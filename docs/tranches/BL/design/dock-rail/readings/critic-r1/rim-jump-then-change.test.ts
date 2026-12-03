import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { ScrollProgressRim } from "@glass/components/scroll-progress-rim";

// A jump after a pause, then one more change a frame later (a route's scroll reset, then
// its new page's measure). The second change sets `data-follow`, whose `transition: none`
// cancels the jump's running glide: the ring lands the rest of the jump in that frame.
describe("rim: a change one frame after a jump", () => {
    it("is classed as a followed value", async () => {
        let now = 1000;
        const clock = vi.spyOn(performance, "now").mockImplementation(() => now);
        try {
            const w = mount(ScrollProgressRim, { props: { value: 0.6, edge: "border" } });
            const follows = () => w.attributes("data-follow") !== undefined;
            now += 2000;
            await w.setProps({ value: 0.0 }); // the jump: glides
            const jumpGlides = !follows();
            now += 16.7;
            await w.setProps({ value: 0.004 }); // the re-measure a frame later
            const secondFollows = follows();
            now += 50;
            await w.setProps({ value: 0.01 }); // or the reader's first wheel step
            console.log(JSON.stringify({ jumpGlides, secondFollows, thirdFollows: follows() }));
            expect(jumpGlides).toBe(true);
            expect(secondFollows).toBe(true);
            w.unmount();
        } finally {
            clock.mockRestore();
        }
    });
});
