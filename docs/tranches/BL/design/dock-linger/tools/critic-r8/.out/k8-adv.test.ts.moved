// The round-8 critic's cases, copied into a tree's dock test folder by rule.sh and moved out
// after. Each reads one edge of round 8's two changes: the keyboard rule's `nav` and onward
// clauses, and Escape on the persistent regions.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { HOVER_INTENT_MS } from "@glass/components/dock/constants";

const undo: Array<() => void> = [];
beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const u of undo.splice(0)) u();
    document.body.innerHTML = "";
    vi.clearAllTimers();
    vi.useRealTimers();
});

const keyOn = (el: EventTarget, k: string) =>
    el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));
async function press(el: Element) {
    const o = { bubbles: true, composed: true, isPrimary: true, pointerType: "mouse" };
    el.dispatchEvent(new PointerEvent("pointerdown", o));
    el.dispatchEvent(new PointerEvent("pointerup", o));
    el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await nextTick();
}

function mountDock(slots: Record<string, () => unknown>) {
    const w = mount(GlassDock, {
        props: { collapse: "closed" },
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Options" }, () => "o"),
                h(DockControl, { "aria-label": "More" }, () => "m"),
            ],
            ...slots,
        },
        attachTo: document.body,
    });
    undo.push(() => w.unmount());
    const root = w.element as HTMLElement;
    const expanded = () => w.classes().includes("expanded");
    const wait = async (ms: number) => {
        vi.advanceTimersByTime(ms);
        await nextTick();
    };
    const el = (label: string) => root.querySelector<HTMLElement>(`[aria-label=${label}]`)!;
    const hoverOpen = async () => {
        root.dispatchEvent(new MouseEvent("mouseenter"));
        await w.trigger("pointermove", { screenX: 5, screenY: 5 });
        await wait(HOVER_INTENT_MS + 1);
        expect(expanded(), "the hover opened it").toBe(true);
    };
    const leave = () =>
        root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
    const outside = document.body.appendChild(document.createElement("button"));
    const menu = () => {
        const id = root.querySelector("[id$='-full']")!.id.replace(/-full$/, "");
        const m = document.body.appendChild(document.createElement("div"));
        m.setAttribute("data-glass-dock-portal", "");
        m.setAttribute("data-glass-dock-owner", id);
        m.setAttribute("data-reveal", "menu");
        return m;
    };
    return { w, root, expanded, wait, el, hoverOpen, leave, outside, menu };
}

const btn = (label: string) => h("button", { "aria-label": label }, label);

/** Tab onto a persistent seat: it opens the dock; then Escape on it. */
async function tabThenEscape(d: ReturnType<typeof mountDock>, label: string) {
    keyOn(window, "Tab");
    d.el(label).focus();
    await d.wait(100);
    expect(d.expanded(), `Tab onto ${label} opened it`).toBe(true);
    keyOn(d.el(label), "Escape");
    await d.wait(50);
}

// 1. The trailing persistent region (no capsule): Escape folds the dock, focus stays.
it("Escape with the keyboard's focus on the trailing persistent seat folds it at once", async () => {
    const d = mountDock({ collapsed: () => h("span", "…"), "persistent-end": () => btn("End") });
    await tabThenEscape(d, "End");
    expect(d.expanded(), "folded 50 ms after Escape").toBe(false);
    expect(document.activeElement, "focus stays on End").toBe(d.el("End"));
});

// 2. The trailing persistent region beside a capsule.
it("Escape on the trailing persistent seat beside a capsule folds it at once", async () => {
    const d = mountDock({
        collapsed: () => h("span", "…"),
        "persistent-end": () => btn("End"),
        capsule: () => btn("Cap"),
    });
    await tabThenEscape(d, "End");
    expect(d.expanded(), "folded 50 ms after Escape").toBe(false);
});

// 3. An open inline layer in a persistent region owns its Escape.
it("Escape inside an open inline layer in the persistent region leaves the dock open", async () => {
    const d = mountDock({
        collapsed: () => h("span", "…"),
        persistent: () =>
            h("div", { "data-dismissable-layer": "", "data-state": "open" }, [btn("Inner")]),
    });
    await tabThenEscape(d, "Inner");
    expect(d.expanded(), "the layer owns the Escape").toBe(true);
});

// 4. A layer open in the FACE does not shield Escape on a persistent seat.
it("an open layer in the face does not take Escape from a persistent seat", async () => {
    const d = mountDock({
        default: () => [
            h("div", { "data-dismissable-layer": "", "data-state": "open" }, [btn("Inner")]),
        ],
        collapsed: () => h("span", "…"),
        persistent: () => btn("Lead"),
    });
    await tabThenEscape(d, "Lead");
    expect(d.expanded(), "folded").toBe(false);
});

// 5. Typeahead in a menu a click opened is no navigation key (a trade ROOT names).
it("a letter that moves focus in a menu a click opened, then Enter, hands back focus that holds nothing", async () => {
    const d = mountDock({ collapsed: () => h("span", "…") });
    await d.hoverOpen();
    await d.wait(1000);
    await press(d.el("Options"));
    const m = d.menu();
    const [a, b] = [0, 1].map(() => m.appendChild(document.createElement("button")));
    a.focus();
    keyOn(a, "t");
    b.focus();
    keyOn(b, "Enter");
    m.remove();
    d.el("Options").focus();
    d.leave();
    await d.wait(450);
    expect(d.expanded(), "open 450 ms after the leave").toBe(true);
    await d.wait(100);
    expect(d.expanded(), "folded 550 ms after the leave").toBe(false);
});

// 6. A move by code after a navigation key counts (a trade ROOT names): Tab on the page,
//    then a script focuses a seat, with no key between.
it("focus a script moves into the dock after a Tab elsewhere, with no key between, holds it", async () => {
    const d = mountDock({ collapsed: () => h("span", "…") });
    keyOn(window, "Tab");
    d.outside.focus();
    await d.hoverOpen();
    d.el("More").focus();
    d.leave();
    await d.wait(10_000);
    expect(d.expanded(), "held by a focus no key put there").toBe(true);
});

// 7. A pointer move that focuses a menu item after an arrow: reka focuses items on hover.
//    The arrow made it the keyboard's; a mouse pick then ends it.
it("an arrow, then a mouse pick in the same menu, hands back focus that holds nothing", async () => {
    const d = mountDock({ collapsed: () => h("span", "…") });
    await d.hoverOpen();
    await d.wait(1000);
    await press(d.el("Options"));
    const m = d.menu();
    const [a, b] = [0, 1].map(() => m.appendChild(document.createElement("button")));
    a.focus();
    keyOn(a, "ArrowDown");
    b.focus();
    await press(b);
    m.remove();
    d.el("Options").focus();
    d.leave();
    await d.wait(450);
    expect(d.expanded(), "open 450 ms after the leave").toBe(true);
    await d.wait(100);
    expect(d.expanded(), "folded 550 ms after the leave").toBe(false);
});

// 8. A popover a click opened, with a field typed into (fourier's About and its sign-in
//    field), closed by Escape: the focus it hands back holds the dock, by the field clause and
//    the onward clause, though no Tab or arrow moved focus in it.
it("Escape closing a click-opened popover whose field was typed into hands back focus that holds", async () => {
    const d = mountDock({ collapsed: () => h("span", "…") });
    await d.hoverOpen();
    await d.wait(1000);
    await press(d.el("Options"));
    const m = d.menu();
    m.setAttribute("data-reveal", "popover");
    const field = m.appendChild(document.createElement("input"));
    await press(field);
    field.focus();
    keyOn(field, "a");
    field.dispatchEvent(new InputEvent("beforeinput", { bubbles: true }));
    keyOn(field, "Escape");
    m.remove();
    d.el("Options").focus();
    d.leave();
    await d.wait(10_000);
    expect(d.expanded(), "open 10 s after the leave").toBe(true);
});
