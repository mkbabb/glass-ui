import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Dialog, DialogDescription, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

// The plate and its frost sampler are siblings, so a site's fade of the plate alone leaves
// the frost whole. Both sit in one root that lays out no box, and both paint at the fade
// it carries: a site fades the sheet whole by animating `--sheet-fade` on the root.
function mountSheet(opts: { motion?: "off"; detents?: number[] } = {}) {
    const open = ref(false);
    const heard: number[] = [];
    const Harness = defineComponent({
        components: { Dialog, SheetContent, DialogDescription, DialogTitle },
        setup: () => ({ open, opts, heard }),
        template: `
            <Dialog :open="open">
                <SheetContent
                    side="bottom"
                    :motion="opts.motion"
                    :detents="opts.detents"
                    @leave-finished="heard.push(1)"
                >
                    <DialogTitle>Versions</DialogTitle>
                    <DialogDescription>Three versions</DialogDescription>
                </SheetContent>
            </Dialog>
        `,
    });
    const wrapper = mount(Harness, {
        attachTo: document.body,
        global: { stubs: { teleport: false } },
    });
    return { wrapper, open, heard };
}
const plate = () => document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
const halo = () => document.querySelector<HTMLElement>('[data-slot="glass-graded-halo"]');

afterEach(() => vi.unstubAllGlobals());

describe("SheetContent root", () => {
    it("holds the plate and the frost for as long as the plate is mounted", async () => {
        const { wrapper, open } = mountSheet({ detents: [0.5, 0.9] });
        await nextTick();
        // A fade a site leaves on the root ends with the sheet it ran on.
        expect(document.querySelector('[data-slot="sheet"]')).toBeNull();

        open.value = true;
        await nextTick();
        await nextTick();
        const root = document.querySelector<HTMLElement>('[data-slot="sheet"]');
        expect(root?.style.display).toBe("contents");
        expect(root?.querySelector(':scope > [data-slot="sheet-content"]')).not.toBeNull();
        expect(root?.querySelector(':scope > [data-slot="glass-graded-halo"]')).not.toBeNull();
        // Nothing fades at rest: neither writes an opacity, and the stylesheet paints both
        // at `--sheet-fade`.
        expect(plate()?.style.opacity).toBe("");
        expect(halo()?.style.opacity).toBe("");
        wrapper.unmount();
    });

    it("writes glass's own fade times the site's on the plate and the frost alike", async () => {
        vi.stubGlobal("matchMedia", (query: string) => ({
            matches: query.includes("reduce"),
            media: query,
            addEventListener() {},
            removeEventListener() {},
        }));
        const { wrapper, open } = mountSheet();
        open.value = true;
        await nextTick();
        await nextTick();
        const own = plate()?.style.getPropertyValue("opacity");
        expect(own).toMatch(/^calc\(var\(--sheet-fade\) \* [\d.]+\)$/);
        expect(halo()?.style.getPropertyValue("opacity")).toBe(own);
        wrapper.unmount();
    });

    it("announces leave-finished at the close when motion is off", async () => {
        const { wrapper, open, heard } = mountSheet({ motion: "off" });
        open.value = true;
        await nextTick();
        await nextTick();
        expect(plate()).not.toBeNull();

        open.value = false;
        await nextTick();
        await nextTick();
        expect(heard).toEqual([1]);
        expect(plate()).toBeNull();
        wrapper.unmount();
    });
});
