import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { HOVER_INTENT_MS } from "@glass/components/dock/constants";

/**
 * The round-1 critic's adversarial cases on the persistent-end hover rule, beside the cure's own file. The same
 * pill as the cure's test: the root 100 to 300 across and 500 to 552 down; the folded face 108 to 220; the end
 * region 226 to 292, the switch 248 to 292. With `start`, a leading region 108 to 140 and the face 146 to 220.
 */

const wrappers: VueWrapper[] = [];
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const pastMount = async () => {
    const t = Date.now();
    while (Date.now() <= t) await wait(1);
};
type Box = [number, number, number, number];
function place(el: Element | null, [l, t, r, b]: Box) {
    if (!el) throw new Error("no element to place");
    (el as HTMLElement).getBoundingClientRect = () => new DOMRect(l, t, r - l, b - t);
}

interface Opts {
    start?: boolean;
    expandOn?: "hover" | "press";
    collapse?: "closed" | "open" | false;
    onToggle?: () => void;
    onFace?: () => void;
}
function mountDock(o: Opts = {}) {
    const wrapper = mount(GlassDock, {
        attachTo: document.body,
        props: { collapse: o.collapse ?? "closed", backdropMode: "static", expandOn: o.expandOn ?? "hover" },
        slots: {
            default: () => [h("button", { "data-seat": "a" }, "A"), h("button", { "data-seat": "b" }, "B")],
            collapsed: () => h("span", { class: "face" }, "Today"),
            ...(o.start ? { persistent: () => h("button", { class: "menu", "aria-label": "Menu" }) } : {}),
            "persistent-end": () => h("button", { class: "switch", "aria-label": "Dark mode", onClick: o.onToggle }),
        },
    });
    wrappers.push(wrapper);
    const root = wrapper.find(".glass-dock").element as HTMLElement;
    place(root, [100, 500, 300, 552]);
    place(root.querySelector(".dock-persistent-end"), [226, 506, 292, 546]);
    if (o.start) place(root.querySelector(".dock-persistent-start"), [108, 506, 140, 546]);
    return { wrapper, root, sw: root.querySelector<HTMLElement>(".switch")!, face: root.querySelector<HTMLElement>(".dock-layer--summary")! };
}
const expanded = (root: HTMLElement) => root.classList.contains("expanded");
const pinned = (root: HTMLElement) => root.classList.contains("pinned");

function hit(root: HTMLElement, [x, y]: readonly [number, number]): Element {
    const row = y >= 506 && y <= 546;
    if (row && x >= 248 && x <= 292) return root.querySelector(".switch")!;
    if (row && x >= 226 && x <= 292) return root.querySelector(".dock-persistent-end")!;
    if (row && x >= 108 && x <= 140 && root.querySelector(".menu")) return root.querySelector(".menu")!;
    if (row && x >= 108 && x <= 220) return root.querySelector(".face") ?? root;
    return root;
}
const mouse = (type: string, at: readonly [number, number], extra: object = {}) =>
    new MouseEvent(type, { clientX: at[0], clientY: at[1], bubbles: type !== "mouseenter" && type !== "mouseleave", cancelable: true, ...extra });
function enterAt(root: HTMLElement, at: readonly [number, number]) {
    hit(root, at).dispatchEvent(mouse("mouseover", at));
    root.dispatchEvent(mouse("mouseenter", at));
    hit(root, at).dispatchEvent(mouse("mousemove", at));
}
function moveTo(root: HTMLElement, at: readonly [number, number]) {
    hit(root, at).dispatchEvent(mouse("mouseover", at));
    hit(root, at).dispatchEvent(mouse("mousemove", at));
}
function pointer(el: Element, type: string, pointerType: string, at: readonly [number, number]) {
    const e = new MouseEvent(type, { bubbles: true, cancelable: true, composed: true, button: 0, clientX: at[0], clientY: at[1] });
    Object.defineProperties(e, { pointerType: { value: pointerType }, isPrimary: { value: true } });
    el.dispatchEvent(e);
}
const P = { face: [160, 526], sw: [270, 526], menu: [124, 526], leftPad: [103, 526] } as const;

afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
});

describe("touch on a hover-mode dock (compatibility mouse events after the tap)", () => {
    it("a tap on the switch toggles and leaves the dock folded; a tap on the face then opens it", async () => {
        const onToggle = vi.fn();
        const { root, sw, face } = mountDock({ onToggle });
        await pastMount();
        pointer(sw, "pointerdown", "touch", P.sw);
        pointer(sw, "pointerup", "touch", P.sw);
        sw.dispatchEvent(mouse("mouseover", P.sw));
        root.dispatchEvent(mouse("mouseenter", P.sw));
        sw.dispatchEvent(mouse("mousemove", P.sw));
        sw.dispatchEvent(mouse("mousedown", P.sw));
        sw.dispatchEvent(mouse("mouseup", P.sw));
        sw.dispatchEvent(mouse("click", P.sw));
        await wait(HOVER_INTENT_MS * 4);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(expanded(root), "a tap on the switch opened the dock").toBe(false);
        const f = root.querySelector(".face")!;
        pointer(f, "pointerdown", "touch", P.face);
        pointer(f, "pointerup", "touch", P.face);
        f.dispatchEvent(mouse("mouseover", P.face));
        f.dispatchEvent(mouse("mousemove", P.face));
        f.dispatchEvent(mouse("mousedown", P.face));
        f.dispatchEvent(mouse("mouseup", P.face));
        face.click();
        await wait(HOVER_INTENT_MS * 2);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });
});

describe("a press held across the boundary", () => {
    it("a press held on the switch and dragged onto the face opens nothing until it ends; a move after it opens", async () => {
        const { root, sw } = mountDock();
        await pastMount();
        enterAt(root, P.sw);
        pointer(sw, "pointerdown", "mouse", P.sw);
        moveTo(root, P.face);
        await wait(HOVER_INTENT_MS * 3);
        moveTo(root, [161, 526]);
        await wait(HOVER_INTENT_MS * 2);
        await nextTick();
        expect(expanded(root), "opened under a held seat press").toBe(false);
        pointer(window as unknown as Element, "pointerup", "mouse", P.face);
        await wait(5);
        moveTo(root, [162, 526]);
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });

    it("a press begun on the face and released on the switch leaves the dock folded", async () => {
        const { root } = mountDock();
        await pastMount();
        enterAt(root, P.face);
        const f = root.querySelector(".face")!;
        pointer(f, "pointerdown", "mouse", P.face);
        moveTo(root, P.sw);
        pointer(window as unknown as Element, "pointerup", "mouse", P.sw);
        await wait(HOVER_INTENT_MS * 4);
        await nextTick();
        expect(expanded(root)).toBe(false);
    });
});

describe("a leading persistent region", () => {
    it("the start seat and the pad before it hold the dock folded; the face opens it", async () => {
        const { root } = mountDock({ start: true });
        enterAt(root, P.leftPad);
        await wait(HOVER_INTENT_MS * 2);
        moveTo(root, P.menu);
        await wait(HOVER_INTENT_MS * 2);
        await nextTick();
        expect(expanded(root), "opened on the start region").toBe(false);
        moveTo(root, P.face);
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });
});

describe("jsdom control: a dock with a leading region opening from its face", () => {
    it("opens (base and cure alike)", async () => {
        const { root } = mountDock({ start: true });
        enterAt(root, P.face);
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
    }, 30000);
});

describe("what stays as it was", () => {
    it("an enter with no mouseover before it (no point known) starts the wait, as on 11.1.3", async () => {
        const { root } = mountDock();
        root.dispatchEvent(new MouseEvent("mouseenter"));
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });

    it("a press-mode dock reads no hover on the face", async () => {
        const { root } = mountDock({ expandOn: "press" });
        enterAt(root, P.face);
        await wait(HOVER_INTENT_MS * 3);
        await nextTick();
        expect(expanded(root)).toBe(false);
    });

    it("a dock that never folds ignores the moves", async () => {
        const { root } = mountDock({ collapse: false });
        enterAt(root, P.sw);
        moveTo(root, P.face);
        await wait(HOVER_INTENT_MS * 3);
        await nextTick();
        expect(pinned(root)).toBe(true);
    });

    it("a fold under the pointer, a leave, and a fresh enter on the switch: folded", async () => {
        const { wrapper, root } = mountDock();
        enterAt(root, P.face);
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
        (wrapper.vm as unknown as { collapse: () => void }).collapse();
        await nextTick();
        root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
        enterAt(root, P.sw);
        await wait(HOVER_INTENT_MS * 3);
        await nextTick();
        expect(expanded(root)).toBe(false);
    });

    it("keyboard focus on the switch while the pointer rests on it opens the dock at once", async () => {
        const { root, sw } = mountDock();
        enterAt(root, P.sw);
        await wait(HOVER_INTENT_MS * 2);
        sw.focus();
        await nextTick();
        expect(expanded(root)).toBe(true);
    });
});
