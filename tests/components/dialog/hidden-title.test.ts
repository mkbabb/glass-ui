// `ariaLabel` on DialogContent and SheetContent: a title for screen readers only, which
// names the surface when it shows no DialogTitle of its own.
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

// Each mount is unmounted here, so a failed assertion leaves no live tree for the next test.
const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount();
    document.body.innerHTML = "";
    vi.restoreAllMocks();
});

async function open(
    content: typeof DialogContent | typeof SheetContent,
    props: Record<string, unknown>,
    title = false,
) {
    const Host = defineComponent({
        setup: () => () =>
            h(Dialog, { open: true }, () => [
                h(content, props, () => [title ? h(DialogTitle, () => "Layers") : null, h("p", "body")]),
            ]),
    });
    const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
    mounted.push(wrapper);
    await nextTick();
    await nextTick();
    return wrapper;
}

describe.each([
    ["DialogContent", DialogContent, "dialog-content"],
    ["SheetContent", SheetContent, "sheet-content"],
] as const)("%s ariaLabel", (_name, content, slot) => {
    it("names the surface with a title only a screen reader reads", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        await open(content, { ariaLabel: "Choose a layer" });
        const surface = document.querySelector(`[data-slot="${slot}"]`) as HTMLElement;
        const titleId = surface.getAttribute("aria-labelledby");
        expect(titleId).toBeTruthy();
        const title = document.getElementById(titleId!)!;
        expect(title.textContent).toBe("Choose a layer");
        expect(title.classList.contains("sr-only")).toBe(true);
        expect(surface.contains(title)).toBe(true);
        // reka's dev check for a missing DialogTitle stays quiet.
        expect(warn.mock.calls.flat().join(" ")).not.toMatch(/DialogTitle/);
    });

    it("says so in the dev build when a DialogTitle is drawn beside it", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        await open(content, { ariaLabel: "Choose a layer" }, true);
        const said = warn.mock.calls.map((call) => String(call[0])).filter((m) => m.startsWith("[glass-ui]"));
        expect(said).toHaveLength(1);
        expect(said[0]).toContain(`<${_name}> was given aria-label "Choose a layer" beside a <DialogTitle>`);
    });

    it("renders no title of its own without it", async () => {
        await open(content, {});
        const surface = document.querySelector(`[data-slot="${slot}"]`) as HTMLElement;
        const titleId = surface.getAttribute("aria-labelledby");
        expect(titleId ? document.getElementById(titleId) : null).toBeNull();
    });
});
