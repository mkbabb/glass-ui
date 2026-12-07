// A LabeledSwitch names its Switch by its label without a layout read at mount. reka's
// Switch, given no aria-label, finds its <label for> and reads its innerText while it
// renders (once its element ref is set, so on the render right after the mount), which
// lays the page out there. The label is passed as the aria-label; aria-labelledby still
// names the switch.

import { mount } from "@vue/test-utils";
import { afterEach, expect, it, vi } from "vitest";
import { nextTick } from "vue";

import LabeledSwitch from "@glass/components/labeled-field/LabeledSwitch.vue";

afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

it("mounts without looking up its label's text, and keeps its name", async () => {
    const lookups: string[] = [];
    const original = document.querySelector.bind(document);
    vi.spyOn(document, "querySelector").mockImplementation((sel: string) => {
        if (sel.startsWith("[for=")) lookups.push(sel);
        return original(sel);
    });
    const w = mount(LabeledSwitch, { props: { label: "Notifications" }, attachTo: document.body });
    await nextTick();
    await nextTick();
    const sw = w.element.querySelector("[role=switch]")!;
    expect(lookups, "no lookup of the label for its text").toEqual([]);
    expect(sw.getAttribute("aria-label")).toBe("Notifications");
    const by = sw.getAttribute("aria-labelledby");
    expect(by && document.getElementById(by)?.textContent?.trim()).toBe("Notifications");
    w.unmount();
});
