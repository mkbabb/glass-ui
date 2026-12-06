// The round-6 critic's unit for the parked focus: a dock whose folded face is its persistent
// seat hands focus to that seat when it folds from inside, and on both trees that focus opens
// the dock again (the root's focusin). When the last press was a key (the Escape that folded
// it, or any key after), the dock must still fold within the longest wait once the pointer
// leaves. Copied into a tree's tests/components/custom/dock/ to run; never a file to land.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { DOCK_COLLAPSE_DELAY_MS, HOVER_INTENT_MS } from "@glass/components/dock/constants";

const undo: Array<() => void> = [];
beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const u of undo.splice(0)) u();
    document.body.innerHTML = "";
    vi.clearAllTimers();
    vi.useRealTimers();
});

function mountPersistentFace(summary = false) {
    const w = mount(GlassDock, {
        props: { collapse: "closed" },
        slots: {
            default: () => [h(DockControl, { "aria-label": "One" }, () => "1")],
            persistent: () => h("button", { "aria-label": "Home" }, "H"),
            ...(summary ? { collapsed: () => h("span", "…") } : {}),
        },
        attachTo: document.body,
    });
    undo.push(() => w.unmount());
    const root = w.element as HTMLElement;
    // The dock's exposed posture: the root's class follows the visual morph.
    const expanded = () => (w.vm as unknown as { expanded: boolean }).expanded;
    const wait = async (ms: number) => {
        vi.advanceTimersByTime(ms);
        await nextTick();
        await nextTick();
    };
    const enter = async () => {
        root.dispatchEvent(new MouseEvent("mouseenter"));
        await w.trigger("pointermove", { screenX: 5, screenY: 5 });
        await wait(HOVER_INTENT_MS + 1);
    };
    const leave = () =>
        root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
    const one = () => root.querySelector<HTMLElement>("[aria-label=One]")!;
    const home = () => root.querySelector<HTMLElement>("[aria-label=Home]")!;
    return { w, root, expanded, wait, enter, leave, one, home };
}

it("after Escape parks focus on its persistent seat, a hover and a leave still fold it", async () => {
    const d = mountPersistentFace();
    await d.enter();
    expect(d.expanded(), "the hover opened it").toBe(true);
    d.one().focus();
    d.one().dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await d.wait(50);
    expect(document.activeElement, "focus parked on Home").toBe(d.home());
    d.leave();
    await d.wait(500);
    await d.enter();
    await d.wait(1000);
    d.leave();
    await d.wait(DOCK_COLLAPSE_DELAY_MS + 50);
    expect(d.expanded(), "folded within the longest wait of the leave").toBe(false);
});

it("after a fold parks focus on its persistent seat and a key is pressed, a hover and a leave still fold it", async () => {
    const d = mountPersistentFace();
    await d.enter();
    d.one().focus();
    d.leave();
    await d.wait(DOCK_COLLAPSE_DELAY_MS + 50);
    expect(document.activeElement, "focus parked on Home").toBe(d.home());
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "PageDown" }));
    await d.enter();
    await d.wait(1000);
    d.leave();
    await d.wait(DOCK_COLLAPSE_DELAY_MS + 50);
    expect(d.expanded(), "folded within the longest wait of the leave").toBe(false);
});

/** A mouse press on `el`, released and clicked. */
function press(el: Element) {
    const o = { bubbles: true, composed: true, isPrimary: true, pointerType: "mouse" };
    el.dispatchEvent(new PointerEvent("pointerdown", o));
    el.dispatchEvent(new PointerEvent("pointerup", o));
    el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
}

// A dock with a #collapsed face: its fold hands focus to the summary, which does not open it
// again, so the read is the linger's alone.
it("a scroll key after a mouse press on a control of its face leaves it to fold", async () => {
    const d = mountPersistentFace(true);
    await d.enter();
    press(d.one());
    d.one().focus();
    d.leave();
    await d.wait(150);
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "PageDown" }));
    await d.wait(DOCK_COLLAPSE_DELAY_MS);
    expect(d.expanded(), "folded within the longest wait of the leave").toBe(false);
});
