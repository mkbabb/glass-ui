// Critic round 1: edges of the dwell fold, read on the base (b0) and the cure.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { useDockState, type UseDockStateReturn } from "@glass/components/dock/composables/useDockState";
import { HOVER_INTENT_MS } from "@glass/components/dock/constants";

const undo: Array<() => void> = [];
beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const u of undo.splice(0)) u();
    document.body.innerHTML = "";
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
});

function composable(opts: { canHover: boolean; resting: { v: boolean } }) {
    vi.spyOn(window, "matchMedia").mockImplementation(
        (q: string) => ({ matches: q === "(hover: hover)" && opts.canHover, media: q }) as MediaQueryList,
    );
    let handle!: UseDockStateReturn;
    const Host = defineComponent({
        setup() {
            const rootEl = ref<HTMLElement | null>(null);
            handle = useDockState({ rootEl });
            return () => h("div", { ref: rootEl }, [h("button", { id: "in" }, "x")]);
        },
    });
    const w = mount(Host, { attachTo: document.body });
    const root = w.element as HTMLElement;
    const matches = root.matches.bind(root);
    Object.defineProperty(root, "matches", {
        value: (s: string) => (s === ":hover" ? opts.resting.v : matches(s)),
    });
    undo.push(() => w.unmount());
    return { handle, root };
}

function dock(collapse: "closed" | "open" = "closed") {
    const w = mount(GlassDock, {
        props: { collapse },
        slots: {
            default: () => [h(DockControl, { "aria-label": "Options" }, () => "o")],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    undo.push(() => w.unmount());
    const root = w.element as HTMLElement;
    const vm = w.vm as unknown as { keepOpen(): void; release(): void; collapse(): void; expand(): void };
    const expanded = () => w.classes().includes("expanded");
    const wait = async (ms: number) => {
        vi.advanceTimersByTime(ms);
        await nextTick();
    };
    const hoverOpen = async () => {
        root.dispatchEvent(new MouseEvent("mouseenter"));
        await w.trigger("pointermove", { screenX: 5, screenY: 5 });
        await wait(HOVER_INTENT_MS + 1);
        expect(expanded()).toBe(true);
    };
    const leave = () => root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
    return { w, root, vm, expanded, wait, hoverOpen, leave };
}

it("E1 a linger that lapses under a resting pointer folds nothing (the linger path, no collapseDelay)", () => {
    const resting = { v: true };
    const { handle } = composable({ canHover: true, resting });
    handle.onMouseEnter();
    handle.expand();
    vi.advanceTimersByTime(2000);
    handle.keepOpen();
    handle.release();
    vi.advanceTimersByTime(8000);
    expect(handle.expanded.value, "resting pointer holds").toBe(true);
    resting.v = false;
    handle.onMouseLeave();
    vi.advanceTimersByTime(6100);
    expect(handle.expanded.value, "the leave folds it").toBe(false);
});

it("E2 the last hold's release with keyboard focus still inside: open 3 s later", async () => {
    const d = dock();
    d.root.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    await nextTick();
    expect(d.expanded()).toBe(true);
    await d.wait(1000);
    d.vm.keepOpen();
    await d.wait(1000);
    d.vm.release();
    await d.wait(3000);
    expect(d.expanded(), "focus never left; open 3 s after the release").toBe(true);
});

it("E2b same, open 10 s later", async () => {
    const d = dock();
    d.root.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    await nextTick();
    await d.wait(1000);
    d.vm.keepOpen();
    await d.wait(1000);
    d.vm.release();
    await d.wait(10_000);
    expect(d.expanded(), "focus never left; open 10 s after the release").toBe(true);
});

it("E3 focus that leaves through the dock's own portal is still counted inside afterwards (a hold becomes dwell)", async () => {
    const d = dock();
    const id = d.root.querySelector("[id$='-full']")!.id.replace(/-full$/, "");
    const menu = document.body.appendChild(document.createElement("div"));
    menu.setAttribute("data-glass-dock-portal", "");
    menu.setAttribute("data-glass-dock-owner", id);
    const item = menu.appendChild(document.createElement("button"));
    const outside = document.body.appendChild(document.createElement("button"));
    // Focus enters the dock, moves into its menu, then leaves the menu for the page.
    d.root.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    d.root.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: item }));
    item.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: outside }));
    outside.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    d.vm.collapse();
    await nextTick();
    expect(d.expanded()).toBe(false);
    // A later opening by a hover; the pointer leaves at once under a hold, which lets go 10 s on.
    await d.hoverOpen();
    d.vm.keepOpen();
    d.leave();
    await d.wait(10_000);
    d.vm.release();
    await d.wait(350);
    expect(d.expanded(), "open 350 ms after the release").toBe(true);
    await d.wait(100);
    expect(d.expanded(), "folded 450 ms after the release (a ~0 dwell lingers 400 ms)").toBe(false);
});

it("E4 a press during the release grace re-arms the idle window, not a stale linger", () => {
    const resting = { v: false };
    const { handle, root } = composable({ canHover: true, resting });
    // An earlier opening that lingered 400 ms.
    handle.onMouseEnter();
    handle.expand();
    handle.onMouseLeave();
    vi.advanceTimersByTime(500);
    expect(handle.expanded.value).toBe(false);
    // A programmatic opening nobody reached (a bloom), held, then let go.
    handle.expand();
    handle.keepOpen();
    handle.release();
    vi.advanceTimersByTime(300);
    // A touch press inside during the grace.
    root.querySelector("#in")!.dispatchEvent(
        new PointerEvent("pointerdown", { pointerType: "touch", bubbles: true, isPrimary: true }),
    );
    vi.advanceTimersByTime(1500);
    expect(handle.expanded.value, "open 1.5 s after the press").toBe(true);
});

it("E5 a dock mounted open, visited, left: the linger, not six seconds", async () => {
    const d = dock("open");
    await d.wait(500);
    d.root.dispatchEvent(new MouseEvent("mouseenter"));
    await d.wait(3000);
    d.leave();
    await d.wait(1450);
    expect(d.expanded()).toBe(true);
    await d.wait(100);
    expect(d.expanded()).toBe(false);
});

it("E3b where the stuck-focus fold lands, and the same scene without the portal exit", async () => {
    for (const viaPortal of [true, false]) {
        const d = dock();
        const id = d.root.querySelector("[id$='-full']")!.id.replace(/-full$/, "");
        const menu = document.body.appendChild(document.createElement("div"));
        menu.setAttribute("data-glass-dock-portal", "");
        menu.setAttribute("data-glass-dock-owner", id);
        const item = menu.appendChild(document.createElement("button"));
        const outside = document.body.appendChild(document.createElement("button"));
        d.root.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
        if (viaPortal) {
            d.root.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: item }));
            item.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: outside }));
        } else {
            d.root.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: outside }));
        }
        d.vm.collapse();
        await nextTick();
        await d.hoverOpen();
        d.vm.keepOpen();
        d.leave();
        await d.wait(10_000);
        d.vm.release();
        let t = 0;
        while (d.expanded() && t < 9000) await d.wait((t += 50) && 50);
        console.log(`E3b viaPortal=${viaPortal} folds ${t} ms after the release`);
        d.w.unmount();
    }
});
