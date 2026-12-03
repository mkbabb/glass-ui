import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { DOCK_COLLAPSE_DELAY_MS } from "@glass/components/dock/constants";

/**
 * The dock-hover build seat, round 4: the README's corrected press line read on the merge of 11.1.4 into 11.2.0, one
 * case for each of its claims. Under `expandOn="press"` a dock open without a press folds on the idle window only
 * where the window is armed: one window after mount for a dock mounted "open", and a short grace and one window after
 * the `release()` that lets its last hold go; `expand()` arms no window, and `keepOpen()` holds the dock open. A press
 * opens the dock pinned, with no window. Copied into a tree's dock tests to run, and removed after. Built on round 3's
 * open-hold file (tools/build-r3/GlassDock.open-hold.r3.test.ts).
 */

type Dock = { expanded: boolean; keepOpen: () => void; release: () => void; expand: () => void };

const wrappers: VueWrapper[] = [];
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.useRealTimers();
    document.body.innerHTML = "";
});

function mountDock(collapse: "open" | "closed") {
    const dock = ref<Dock | null>(null);
    const Page = defineComponent(() => () =>
        h(
            GlassDock,
            { ref: dock, collapse, expandOn: "press", backdropMode: "static" },
            {
                default: () => [h("button", { "data-seat": "a" }, "A"), h("button", { "data-seat": "b" }, "B")],
                collapsed: () => h("span", { class: "face" }, "Today"),
            },
        ),
    );
    const w = mount(Page, { attachTo: document.body });
    wrappers.push(w);
    const root = w.find(".glass-dock").element as HTMLElement;
    return { root, api: () => dock.value! };
}

const open = (root: HTMLElement) => root.classList.contains("expanded");
const settle = async (ms: number) => {
    vi.advanceTimersByTime(ms);
    await nextTick();
};
/** Timers, frames and the morph's clock are faked, the wall clock is not (Vue drops a DOM event stamped in the
 *  millisecond its listener was attached, so a press waits for the next one). */
const fake = () =>
    vi.useFakeTimers({
        toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "requestAnimationFrame", "cancelAnimationFrame", "performance"],
    });
function nextMs() {
    const t = Date.now();
    while (Date.now() <= t) {
        /* the next millisecond */
    }
}
function pressOn(el: HTMLElement) {
    nextMs();
    const init = { bubbles: true, composed: true, cancelable: true, button: 0, pointerType: "mouse", isPrimary: true, pointerId: 1 };
    el.dispatchEvent(new PointerEvent("pointerdown", init));
    el.dispatchEvent(new PointerEvent("pointerup", init));
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true, cancelable: true, button: 0 }));
}
const GRACE = Math.min(DOCK_COLLAPSE_DELAY_MS, 800);

describe("the press line, under expand-on=\"press\"", () => {
    it('mounted "open": folds one window after mount', async () => {
        fake();
        const { root } = mountDock("open");
        await nextTick();
        await settle(DOCK_COLLAPSE_DELAY_MS - 100);
        expect(open(root), "open just inside the window").toBe(true);
        await settle(200);
        expect(open(root), "folded just past it").toBe(false);
    });

    it("opened by expand() alone: no window, still open after three", async () => {
        fake();
        const { root, api } = mountDock("closed");
        await nextTick();
        api().expand();
        await settle(50);
        expect(open(root), "expand() opened it").toBe(true);
        await settle(DOCK_COLLAPSE_DELAY_MS * 3);
        expect(open(root), "open three windows after expand()").toBe(true);
    });

    it("opened by expand(), held and let go: folds a grace and one window after release()", async () => {
        fake();
        const { root, api } = mountDock("closed");
        await nextTick();
        api().expand();
        api().keepOpen();
        await settle(DOCK_COLLAPSE_DELAY_MS * 2);
        api().release();
        await settle(GRACE + DOCK_COLLAPSE_DELAY_MS - 100);
        expect(open(root), "open just inside grace and window").toBe(true);
        await settle(200);
        expect(open(root), "folded just past them").toBe(false);
    });

    it("two holds: the first release() arms nothing, the one that lets the last hold go arms the window", async () => {
        fake();
        const { root, api } = mountDock("open");
        await nextTick();
        api().keepOpen();
        api().keepOpen();
        api().release();
        await settle(DOCK_COLLAPSE_DELAY_MS * 3);
        expect(open(root), "open three windows after the first release()").toBe(true);
        api().release();
        await settle(GRACE + DOCK_COLLAPSE_DELAY_MS - 100);
        expect(open(root), "open just inside grace and window from the last release()").toBe(true);
        await settle(200);
        expect(open(root), "folded just past them").toBe(false);
    });

    it('mounted "open" and held with keepOpen(): open after three windows', async () => {
        fake();
        const { root, api } = mountDock("open");
        api().keepOpen();
        await nextTick();
        await settle(DOCK_COLLAPSE_DELAY_MS * 3);
        expect(open(root)).toBe(true);
    });

    it("opened by a press on the face: pinned, no window, held and let go or not", async () => {
        fake();
        const { root, api } = mountDock("closed");
        await nextTick();
        pressOn(document.querySelector<HTMLElement>(".dock-layer--summary")!);
        await settle(50);
        expect(open(root), "a press on the face opens it").toBe(true);
        api().keepOpen();
        api().release();
        await settle(GRACE + DOCK_COLLAPSE_DELAY_MS * 3);
        expect(open(root), "open three windows after the press and a release()").toBe(true);
    });
});
