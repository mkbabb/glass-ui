// GlassDock's `run`: `"plain"` writes `data-run="plain"` on the root, which run.css reads
// to lay the run out as a plain row (no scroll container, no cap). The default writes
// nothing, so every existing dock keeps its snap scroller. The computed overflow, the
// plate's corner and the page pan are read in a browser.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";

const wrappers: Array<{ unmount: () => void }> = [];

function mountDock(props: Record<string, unknown> = {}) {
    const wrapper = mount(GlassDock, {
        props,
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Options" }, () => "o"),
                h(DockControl, { "aria-label": "Download" }, () => "d"),
            ],
        },
        attachTo: document.body,
    });
    wrappers.push(wrapper);
    return wrapper;
}

afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
});

describe("GlassDock run", () => {
    it("writes nothing by default, so the run stays a snap scroller", () => {
        expect(mountDock().attributes("data-run")).toBeUndefined();
        expect(mountDock({ run: "scroll" }).attributes("data-run")).toBeUndefined();
    });

    it('marks the root data-run="plain" in both postures', async () => {
        const w = mountDock({ run: "plain", collapse: "open" });
        expect(w.attributes("data-run")).toBe("plain");
        await w.setProps({ collapse: "closed" });
        await nextTick();
        expect(w.attributes("data-run")).toBe("plain");
        await w.setProps({ run: "scroll" });
        expect(w.attributes("data-run")).toBeUndefined();
    });
});
