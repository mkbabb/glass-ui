// The round-7 critic's cases, copied into a tree to run beside the rule file. Each reads one
// edge of the keyboard rule on the cure and on the base.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { useDockState, type UseDockStateReturn } from "@glass/components/dock/composables/useDockState";
import { DOCK_COLLAPSE_DELAY_MS, HOVER_INTENT_MS } from "@glass/components/dock/constants";

const undo: Array<() => void> = [];
const key = () => window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
const keyOn = (el: Element, k: string) =>
    el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true }));
async function press(el: Element) {
    const o = { bubbles: true, composed: true, isPrimary: true, pointerType: "mouse" };
    el.dispatchEvent(new PointerEvent("pointerdown", o));
    el.dispatchEvent(new PointerEvent("pointerup", o));
    el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await nextTick();
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const u of undo.splice(0)) u();
    document.body.innerHTML = "";
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
});

function mountDock(persistentFace = false) {
    const w = mount(GlassDock, {
        props: { collapse: "closed" },
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Options" }, () => "o"),
                h(DockControl, { "aria-label": "More" }, () => "m"),
            ],
            ...(persistentFace
                ? { persistent: () => h("button", { "aria-label": "Home" }, "H") }
                : { collapsed: () => h("span", "…") }),
        },
        attachTo: document.body,
    });
    undo.push(() => w.unmount());
    const root = w.element as HTMLElement;
    const expanded = () => w.classes().includes("expanded");
    const enter = async () => {
        root.dispatchEvent(new MouseEvent("mouseenter"));
        await w.trigger("pointermove", { screenX: 5, screenY: 5 });
    };
    const leave = () =>
        root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
    const wait = async (ms: number) => {
        vi.advanceTimersByTime(ms);
        await nextTick();
    };
    const hoverOpen = async () => {
        await enter();
        await wait(HOVER_INTENT_MS + 1);
        expect(expanded(), "the hover opened it").toBe(true);
    };
    const seat = (label: string) => root.querySelector<HTMLElement>(`[aria-label=${label}]`)!;
    const menuItem = () => {
        const id = root.querySelector("[id$='-full']")!.id.replace(/-full$/, "");
        const el = document.body.appendChild(document.createElement("div"));
        el.setAttribute("data-glass-dock-portal", "");
        el.setAttribute("data-glass-dock-owner", id);
        el.setAttribute("data-reveal", "menu");
        return el.appendChild(document.createElement("button"));
    };
    return { w, root, expanded, enter, leave, wait, hoverOpen, seat, menuItem };
}

it("1. a mouse-opened menu closed by Escape, then the leave: folded within the longest wait", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    // A press on the trigger opens the menu, which takes focus.
    await press(d.seat("Options"));
    const item = d.menuItem();
    item.focus();
    // Escape closes it, and the menu hands focus back to its trigger.
    keyOn(item, "Escape");
    item.parentElement!.remove();
    d.seat("Options").focus();
    d.leave();
    await d.wait(DOCK_COLLAPSE_DELAY_MS + 50);
    expect(d.expanded(), "folded 6,050 ms after the leave").toBe(false);
});

it("2. Escape with the keyboard's focus on the persistent seat folds the dock at once", async () => {
    const d = mountDock(true);
    key();
    d.seat("Home").focus();
    await nextTick();
    expect(d.expanded(), "Tab onto Home opened it").toBe(true);
    await d.wait(100);
    keyOn(d.seat("Home"), "Escape");
    await d.wait(50);
    expect(d.expanded(), "folded 50 ms after Escape").toBe(false);
});

it("3. the keyboard's focus in one dock does not hold another", async () => {
    const a = mountDock();
    const b = mountDock();
    // Tab onto the first dock's folded face: it opens and hands focus to its first seat.
    key();
    a.root.querySelector<HTMLElement>("[id$='-summary']")!.focus();
    await nextTick();
    await nextTick();
    expect(document.activeElement, "the keyboard's focus is on its first seat").toBe(a.seat("Options"));
    await b.hoverOpen();
    b.leave();
    await b.wait(350);
    expect(b.expanded(), "open 350 ms after the leave").toBe(true);
    await b.wait(100);
    expect(b.expanded(), "folded 450 ms after the leave").toBe(false);
    expect(a.expanded(), "the first dock, under the keyboard's focus, stays open").toBe(true);
});

it("4. a set collapseDelay is a fixed wait, whatever the dwell", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
        (q: string) => ({ matches: q === "(hover: hover)", media: q }) as MediaQueryList,
    );
    let handle!: UseDockStateReturn;
    const Host = defineComponent({
        setup() {
            const rootEl = ref<HTMLElement | null>(null);
            handle = useDockState({ rootEl, collapseDelay: 1000 });
            return () => h("div", { ref: rootEl }, [h("button", "x")]);
        },
    });
    const w = mount(Host, { attachTo: document.body });
    undo.push(() => w.unmount());
    handle.onMouseEnter();
    handle.expand();
    vi.advanceTimersByTime(20_000);
    handle.onMouseLeave();
    vi.advanceTimersByTime(950);
    expect(handle.expanded.value, "open 950 ms after the leave").toBe(true);
    vi.advanceTimersByTime(100);
    expect(handle.expanded.value, "folded 1,050 ms after the leave").toBe(false);
});
