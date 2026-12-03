import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { DOCK_COLLAPSE_DELAY_MS } from "@glass/components/dock/constants";

/**
 * A reading for the tracker's question (open at rest, foldable by a press) on the merge of 11.1.4 into 11.2.0, with
 * the idle window as it stays under `expandOn="press"`: a dock mounted `collapse="open"`, `expand-on="press"`, held
 * with the exposed `keepOpen()` from mount; a button beside it stands in for the capsule beside the tracker's pages'
 * dock. Copied into a tree's dock tests to run, and removed after.
 */

type Dock = { expanded: boolean; keepOpen: () => void; release: () => void; collapse: () => void };

const wrappers: VueWrapper[] = [];
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.useRealTimers();
    document.body.innerHTML = "";
});

function mountPair(hold: boolean) {
    const dock = ref<Dock | null>(null);
    const Pair = defineComponent(() => () =>
        h("div", [
            h(
                GlassDock,
                { ref: dock, collapse: "open", expandOn: "press", backdropMode: "static" },
                {
                    default: () => [h("button", { "data-seat": "a" }, "A"), h("button", { "data-seat": "b" }, "B")],
                    collapsed: () => h("span", { class: "face" }, "Today"),
                },
            ),
            h("button", { "data-seat": "capsule" }, "Search"),
        ]),
    );
    const w = mount(Pair, { attachTo: document.body });
    wrappers.push(w);
    if (hold) dock.value!.keepOpen();
    const root = w.find(".glass-dock").element as HTMLElement;
    const q = (s: string) => document.querySelector<HTMLElement>(s)!;
    return { root, q, api: () => dock.value! };
}

const open = (root: HTMLElement) => root.classList.contains("expanded");
const settle = async (ms: number) => {
    vi.advanceTimersByTime(ms);
    await nextTick();
};
/** Timers, frames and the morph's clock are faked, the wall clock is not (Vue drops a DOM event stamped in the
 *  millisecond its listener was attached, so each press waits for the next one). */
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

describe('collapse="open", expand-on="press", on the merge', () => {
    it("no hold (control): it folds one idle window after mount", async () => {
        fake();
        const { root } = mountPair(false);
        await nextTick();
        await settle(DOCK_COLLAPSE_DELAY_MS - 100);
        expect(open(root), "open just inside the window").toBe(true);
        await settle(200);
        expect(open(root), "folded just past it").toBe(false);
    });

    it("held from mount: open past three idle windows and a press on the capsule beside it", async () => {
        fake();
        const { root, q } = mountPair(true);
        await nextTick();
        await settle(DOCK_COLLAPSE_DELAY_MS * 3);
        expect(open(root), "open after three windows").toBe(true);
        pressOn(q('[data-seat="capsule"]'));
        await settle(50);
        expect(open(root), "open after a press beside it").toBe(true);
    });

    it("held, then release(): the idle window runs from the release (a grace of 800 ms, then the window)", async () => {
        fake();
        const { root, api } = mountPair(true);
        await nextTick();
        await settle(DOCK_COLLAPSE_DELAY_MS * 2);
        api().release();
        await settle(800 + DOCK_COLLAPSE_DELAY_MS - 100);
        expect(open(root), "open just inside grace and window").toBe(true);
        await settle(200);
        expect(open(root), "folded just past them").toBe(false);
    });

    it("held, then collapse(): it folds at once; a press on the face opens it, and a press outside folds it", async () => {
        fake();
        const { root, q, api } = mountPair(true);
        await nextTick();
        api().release();
        api().collapse();
        await settle(50);
        expect(open(root), "folded by collapse()").toBe(false);
        await settle(DOCK_COLLAPSE_DELAY_MS * 2);
        pressOn(q(".dock-layer--summary"));
        await settle(50);
        expect(open(root), "a press on the folded face opens it").toBe(true);
        await settle(DOCK_COLLAPSE_DELAY_MS * 2);
        expect(open(root), "pinned by the press, past two windows").toBe(true);
        pressOn(q('[data-seat="capsule"]'));
        await settle(50);
        expect(open(root), "a press outside folds it").toBe(false);
    });
});
