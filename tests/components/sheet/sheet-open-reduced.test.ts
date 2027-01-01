// A Sheet mounted already open under Reduce Motion. Its fade reads its clock in the tree the
// sheet is drawn in, through a node it names before the sheet renders; that read must not reach
// past what the setup has made, or the sheet never renders.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";
import { Dialog, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const reduce = (q: string) => ({
    matches: q.includes("reduce"),
    media: q,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
});

beforeEach(() => {
    vi.stubGlobal("matchMedia", reduce);
    window.matchMedia = reduce as never;
});
afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

it.each(["end", "bottom"] as const)("a %s Sheet mounted open under Reduce Motion renders", async (side) => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const warns = vi.spyOn(console, "warn").mockImplementation(() => {});
    const w = mount(
        { render: () => h(Dialog, { open: true }, () => h(SheetContent, { side }, () => h(DialogTitle, () => "Layers"))) },
        { attachTo: document.body, global: { stubs: { teleport: false } } },
    );
    for (let i = 0; i < 4; i++) await nextTick();
    expect(document.querySelector('[role="dialog"]')).not.toBeNull();
    const thrown = [...errors.mock.calls, ...warns.mock.calls].flat().map(String).filter((m) => /before initialization|Unhandled error/.test(m));
    expect(thrown).toEqual([]);
    w.unmount();
});

it("a Sheet opens where there is no IntersectionObserver, as in a site's tests in jsdom", async () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const warns = vi.spyOn(console, "warn").mockImplementation(() => {});
    const w = mount(
        { render: () => h(Dialog, { open: true }, () => h(SheetContent, null, () => h(DialogTitle, () => "Layers"))) },
        { attachTo: document.body, global: { stubs: { teleport: false } } },
    );
    for (let i = 0; i < 4; i++) await nextTick();
    expect(document.querySelector('[role="dialog"]')).not.toBeNull();
    expect([...errors.mock.calls, ...warns.mock.calls].flat().map(String).filter((m) => /IntersectionObserver|Unhandled error/.test(m))).toEqual([]);
    w.unmount();
});
