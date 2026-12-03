import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { DOCK_COLLAPSE_DELAY_MS } from "@glass/components/dock/constants";

/** The round-1 critic's read of collapse="open" with and without expand-on="press": does the dock fold by itself
 *  after the idle window when nothing has touched it? (README: under "press" the idle timer is inert.) */
afterEach(() => vi.useRealTimers());

describe('collapse="open" at rest', () => {
    for (const expandOn of ["hover", "press"] as const) {
        it(`expand-on="${expandOn}": folded after the idle window with no pointer or focus?`, async () => {
            vi.useFakeTimers();
            const w = mount(GlassDock, {
                attachTo: document.body,
                props: { collapse: "open", expandOn, backdropMode: "static" },
                slots: { default: () => [h("button", "A")], collapsed: () => h("span", "Face") },
            });
            const root = w.find(".glass-dock").element as HTMLElement;
            await nextTick();
            const atMount = root.classList.contains("expanded");
            vi.advanceTimersByTime(DOCK_COLLAPSE_DELAY_MS + 100);
            await nextTick();
            const after = root.classList.contains("expanded");
            console.log(`expand-on=${expandOn}: expanded at mount ${atMount}, after ${DOCK_COLLAPSE_DELAY_MS + 100} ms ${after}`);
            expect(atMount).toBe(true);
            // Read: hover folds (the documented idle window); press is documented inert.
            expect({ expandOn, after }).toEqual({ expandOn, after: expandOn === "press" }); 
            w.unmount();
        });
    }
});
