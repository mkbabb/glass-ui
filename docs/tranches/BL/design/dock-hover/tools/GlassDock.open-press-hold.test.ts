import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref, watch } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { DOCK_COLLAPSE_DELAY_MS } from "@glass/components/dock/constants";

/**
 * The invitation's dock under the wedding session's ruling: it mounts open, folds only on its own fold seat, and
 * opens only on a press of the folded face. Read on the glass that ships (11.1.3 and the hover cure): `collapse="open"`
 * with `expand-on="press"`, held open with the exposed `keepOpen()` while it is open, released when it folds, and a
 * fold seat that calls the exposed `collapse()`. Each hold case has its control without the hold, so a fold that
 * never comes reads as the hold's and not as a listener that never ran.
 */

type Dock = { expanded: boolean; keepOpen: () => void; release: () => void; collapse: () => void };

const wrappers: VueWrapper[] = [];
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.useRealTimers();
    document.body.innerHTML = "";
});

/** The consumer: the dock, a fold seat in its run, a folded face, and the hold when `hold` is set. */
function mountInvite(hold: boolean) {
    const Invite = defineComponent(() => {
        const dock = ref<Dock | null>(null);
        let held = false;
        if (hold) {
            watch(
                () => dock.value?.expanded,
                (open) => {
                    if (open && !held) {
                        dock.value?.keepOpen();
                        held = true;
                    }
                    if (!open && held) {
                        dock.value?.release();
                        held = false;
                    }
                },
            );
        }
        return () =>
            h("div", [
                h(
                    GlassDock,
                    { ref: dock, collapse: "open", expandOn: "press", backdropMode: "static" },
                    {
                        default: () => [
                            h("button", { "data-seat": "menu" }, "Menu"),
                            h("button", { "data-seat": "fold", onClick: () => dock.value?.collapse() }, "Fold"),
                        ],
                        collapsed: () => h("span", { class: "face" }, "Home"),
                    },
                ),
                h("button", { "data-seat": "outside" }, "outside"),
            ]);
    });
    const w = mount(Invite, { attachTo: document.body });
    wrappers.push(w);
    const root = w.find(".glass-dock").element as HTMLElement;
    const q = (s: string) => document.querySelector<HTMLElement>(s)!;
    return { root, q };
}

const open = (root: HTMLElement) => root.classList.contains("expanded");
const settle = async (ms: number) => {
    vi.advanceTimersByTime(ms);
    await nextTick();
};
/** Timers, frames and `performance.now()` (the morph's clock) are faked, the wall clock is not: Vue drops a DOM event
 *  stamped in the millisecond its listener was attached, so each press waits for the next one. */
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

describe('collapse="open", expand-on="press"', () => {
    for (const hold of [false, true]) {
        const tag = hold ? "held while open" : "no hold (control)";
        it(`${tag}: the idle window`, async () => {
            fake();
            const { root } = mountInvite(hold);
            await nextTick();
            expect(open(root), "open at mount").toBe(true);
            await settle(DOCK_COLLAPSE_DELAY_MS * 3);
            expect(open(root), "open after three idle windows").toBe(hold);
        });

        it(`${tag}: a press outside`, async () => {
            fake();
            const { root, q } = mountInvite(hold);
            await nextTick();
            await settle(50);
            pressOn(q('[data-seat="outside"]'));
            await settle(50);
            expect(open(root), "open after a press outside").toBe(hold);
        });

        it(`${tag}: focus leaving the dock`, async () => {
            fake();
            const { root, q } = mountInvite(hold);
            await nextTick();
            nextMs();
            q('[data-seat="menu"]').focus();
            await nextTick();
            q('[data-seat="outside"]').focus();
            await settle(50);
            expect(open(root), "open after focus left the dock").toBe(hold);
        });
    }

    it("held: the fold seat folds it, a hover and focus do not reopen it, a press on the face does, and the hold comes back", async () => {
        fake();
        const { root, q } = mountInvite(true);
        await nextTick();
        pressOn(q('[data-seat="fold"]'));
        await settle(50);
        expect(open(root), "folded by the fold seat").toBe(false);
        nextMs();
        root.dispatchEvent(new MouseEvent("mouseenter"));
        q(".dock-layer--summary").dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
        await settle(1000);
        expect(open(root), "a hover on the folded face opens nothing").toBe(false);
        pressOn(q(".dock-layer--summary"));
        await settle(50);
        expect(open(root), "a press on the folded face opens it").toBe(true);
        await settle(DOCK_COLLAPSE_DELAY_MS * 2);
        pressOn(q('[data-seat="outside"]'));
        await settle(50);
        expect(open(root), "open past the idle window and a press outside, held again").toBe(true);
    });

    it("held: Escape in the run folds it", async () => {
        fake();
        const { root, q } = mountInvite(true);
        await nextTick();
        nextMs();
        q('[data-seat="menu"]').dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        await settle(50);
        expect(open(root), "Escape folds a held dock").toBe(false);
    });
});
