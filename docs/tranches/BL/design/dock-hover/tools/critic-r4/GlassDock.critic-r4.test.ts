import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { DOCK_COLLAPSE_DELAY_MS, HOVER_INTENT_MS } from "@glass/components/dock/constants";

/**
 * The dock hover lane's round-4 critic: the seat's press before the first move (round 4's
 * change), read with the cure's rule, the move gate, hoverIntent, focus, press docks, a
 * vertical dock and an empty summary. Helpers are the round-3 critic's. Copied into a tree's
 * dock tests to run, and removed after.
 *
 * The horizontal pill, in CSS px (the build seat's geometry): the root 100 to 300 across and
 * 500 to 552 down; the folded face 108 to 220; the persistent end 226 to 292, its switch 248
 * to 292. Screen and client points are the same here.
 */

const wrappers: VueWrapper[] = [];
const wait = (ms: number) => vi.advanceTimersByTime(ms);

type Box = [left: number, top: number, right: number, bottom: number];
function place(el: Element | null, [left, top, right, bottom]: Box) {
    if (!el) throw new Error("no element to place");
    (el as HTMLElement).getBoundingClientRect = () =>
        new DOMRect(left, top, right - left, bottom - top);
}

type Pt = readonly [number, number];
const FACE: Pt = [160, 526];
const FACE2: Pt = [180, 526];
const SWITCH: Pt = [270, 526];
const SWITCH2: Pt = [274, 526];

interface Opts {
    collapsed?: boolean;
    vertical?: boolean;
    hoverIntent?: number;
    expandOn?: "hover" | "press";
    onToggle?: () => void;
}

function mountDock(o: Opts = {}) {
    const { collapsed = true, vertical = false, onToggle } = o;
    const wrapper = mount(GlassDock, {
        attachTo: document.body,
        props: {
            collapse: "closed",
            backdropMode: "static",
            ...(vertical ? { orientation: "vertical" } : {}),
            ...(o.hoverIntent !== undefined ? { hoverIntent: o.hoverIntent } : {}),
            ...(o.expandOn ? { expandOn: o.expandOn } : {}),
        },
        slots: {
            default: () => [h("button", { "data-seat": "a" }, "A"), h("button", { "data-seat": "b" }, "B")],
            ...(collapsed ? { collapsed: () => h("span", { class: "face" }, "Today") } : {}),
            "persistent-end": () =>
                h("button", { class: "switch", "aria-label": "Dark mode", onClick: onToggle }),
        },
    });
    wrappers.push(wrapper);
    const root = wrapper.find(".glass-dock").element as HTMLElement;
    const end = root.querySelector(".dock-persistent-end");
    if (vertical) {
        place(root, [20, 100, 72, 300]);
        place(end, [26, 226, 66, 292]);
    } else {
        place(root, [100, 500, 300, 552]);
        place(end, [226, 506, 292, 546]);
    }
    return { wrapper, root, sw: root.querySelector<HTMLElement>(".switch")! };
}

const open = (root: HTMLElement) => root.classList.contains("expanded");

function hit(root: HTMLElement, [x, y]: Pt): Element {
    if (root.getBoundingClientRect().width === 52) {
        // the column
        if (y >= 248 && y <= 292) return root.querySelector(".switch")!;
        if (y >= 226) return root.querySelector(".dock-persistent-end")!;
        return root.querySelector(".face") ?? root;
    }
    const row = y >= 506 && y <= 546;
    if (row && x >= 248 && x <= 292) return root.querySelector(".switch")!;
    if (row && x >= 226 && x <= 292) return root.querySelector(".dock-persistent-end")!;
    if (row && x >= 108 && x <= 220) return root.querySelector(".face") ?? root;
    return root;
}

/** One event at a point, client and screen alike, with the pointer's own fields set. */
function fire(el: EventTarget, type: string, [x, y]: Pt, extra: { dx?: number; dy?: number; pointerType?: string; bubbles?: boolean } = {}) {
    const e = new MouseEvent(type, {
        clientX: x,
        clientY: y,
        screenX: x,
        screenY: y,
        bubbles: extra.bubbles ?? true,
        cancelable: true,
        composed: true,
    });
    Object.defineProperties(e, {
        movementX: { value: extra.dx ?? 0 },
        movementY: { value: extra.dy ?? 0 },
        pointerType: { value: extra.pointerType ?? "mouse" },
        isPrimary: { value: true },
    });
    el.dispatchEvent(e);
}

/** Where the pointer last stood on the page. */
const standAt = (p: Pt) => fire(document.body, "pointermove", p, { dx: 1 });

type Order = "chromium" | "gecko" | "webkit";
/** A real move into the dock at `p`, from somewhere else on the page, in each engine's order
 *  (rc.3's intent-move file reads them; Playwright's WebKit reports no movement). */
function moveIn(root: HTMLElement, p: Pt, order: Order = "chromium") {
    standAt([p[0], p[1] - 80]);
    const t = hit(root, p);
    const mv = { dx: order === "webkit" ? 0 : 3, dy: order === "webkit" ? 0 : 40 };
    const leaf = () => {
        fire(t, "pointermove", p, mv);
        fire(t, "mousemove", p);
    };
    if (order === "chromium") {
        fire(t, "pointerover", p);
        fire(root, "pointerenter", p, { bubbles: false });
        fire(t, "mouseover", p);
        fire(root, "mouseenter", p, { bubbles: false });
        leaf();
    } else if (order === "gecko") {
        fire(t, "pointerover", p);
        fire(root, "pointerenter", p, { bubbles: false });
        fire(t, "pointermove", p, mv);
        fire(t, "mouseover", p);
        fire(root, "mouseenter", p, { bubbles: false });
        fire(t, "mousemove", p);
    } else {
        fire(t, "pointerover", p);
        fire(t, "mouseover", p);
        fire(root, "pointerenter", p, { bubbles: false });
        fire(root, "mouseenter", p, { bubbles: false });
        leaf();
    }
}

/** The dock scrolled under a pointer standing still at `p`: the enters, and the engine's
 *  after-scroll move to the same point with no movement. */
function comeUnder(root: HTMLElement, p: Pt) {
    standAt(p);
    const t = hit(root, p);
    fire(t, "pointerover", p);
    fire(root, "pointerenter", p, { bubbles: false });
    fire(t, "mouseover", p);
    fire(root, "mouseenter", p, { bubbles: false });
    fire(t, "pointermove", p);
    fire(t, "mousemove", p);
}

/** A move inside the dock from where the pointer stands to `p`. */
function moveTo(root: HTMLElement, p: Pt, from: Pt) {
    const t = hit(root, p);
    fire(t, "pointerover", p);
    fire(t, "mouseover", p);
    fire(t, "pointermove", p, { dx: p[0] - from[0], dy: p[1] - from[1] });
    fire(t, "mousemove", p);
}

function press(el: HTMLElement, p: Pt) {
    for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup", "click"]) fire(el, type, p);
}

const leave = (root: HTMLElement) =>
    root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));

beforeEach(() => {
    vi.useFakeTimers();
    wait(1);
});
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
    document.body.innerHTML = "";
});

/** A mouse press that focuses its target between the down and the up, as Chromium does. */
function pressFocusing(el: HTMLElement, p: Pt) {
    fire(el, "pointerdown", p);
    fire(el, "mousedown", p);
    el.focus();
    fire(el, "pointerup", p);
    fire(el, "mouseup", p);
    fire(el, "click", p);
}

type Vm = { expand: () => void; collapse: () => void };

describe("a still enter, a press on the seat before any move", () => {
    it("the first move goes straight onto the face: open a wait after it", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ onToggle });
        comeUnder(root, SWITCH);
        wait(2000);
        press(sw, SWITCH);
        wait(500);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(open(root), "opened by the press").toBe(false);
        moveTo(root, FACE, SWITCH);
        wait(HOVER_INTENT_MS - 20);
        await nextTick();
        expect(open(root), "open before a wait from the move").toBe(false);
        wait(40);
        await nextTick();
        expect(open(root), "the move onto the face opened nothing").toBe(true);
    });

    it("hoverIntent 300: shut 250 ms after the move onto the face, open by 350", async () => {
        const { root, sw } = mountDock({ hoverIntent: 300 });
        comeUnder(root, SWITCH);
        wait(1000);
        press(sw, SWITCH);
        wait(500);
        moveTo(root, FACE, SWITCH);
        wait(250);
        await nextTick();
        expect(open(root), "open before 300 ms from the move").toBe(false);
        wait(100);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("the first move stays on the switch: shut; then onto the face: open", async () => {
        const { root, sw } = mountDock();
        comeUnder(root, SWITCH);
        wait(400);
        press(sw, SWITCH);
        wait(400);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "opened on the switch").toBe(false);
        moveTo(root, FACE, SWITCH2);
        wait(HOVER_INTENT_MS + 40);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("a press that focuses the switch: shut through it; the face then opens a wait after the move", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ onToggle });
        comeUnder(root, SWITCH);
        wait(400);
        pressFocusing(sw, SWITCH);
        wait(500);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(document.activeElement).toBe(sw);
        expect(open(root), "the press's focus opened it").toBe(false);
        moveTo(root, FACE, SWITCH);
        wait(HOVER_INTENT_MS + 40);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("a vertical dock: still on its end, a press, then onto the face: open", async () => {
        const { root } = mountDock({ vertical: true });
        const sw = root.querySelector<HTMLElement>(".switch")!;
        comeUnder(root, [46, 270]);
        wait(400);
        press(sw, [46, 270]);
        wait(400);
        await nextTick();
        expect(open(root), "opened by the press").toBe(false);
        moveTo(root, [46, 150], [46, 270]);
        wait(HOVER_INTENT_MS + 40);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("a press dock: a press on the switch, moves on the face open nothing; a press on the face opens it", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ expandOn: "press", onToggle });
        comeUnder(root, SWITCH);
        wait(400);
        press(sw, SWITCH);
        wait(400);
        moveTo(root, FACE, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(open(root), "a hover opened a press dock").toBe(false);
        press(root.querySelector<HTMLElement>(".face")!, FACE);
        wait(50);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("keyboard focus on the switch under a still pointer opens at once", async () => {
        const { root, sw } = mountDock({ hoverIntent: 300 });
        comeUnder(root, SWITCH);
        wait(400);
        sw.focus();
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("opened by focus, folded by collapse() under the pointer: moves on the face open nothing", async () => {
        const { wrapper, root, sw } = mountDock();
        moveIn(root, SWITCH);
        wait(200);
        sw.focus();
        await nextTick();
        expect(open(root)).toBe(true);
        (wrapper.vm as unknown as Vm).collapse();
        await nextTick();
        expect(open(root)).toBe(false);
        moveTo(root, FACE, SWITCH);
        moveTo(root, FACE2, FACE);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "a fold under the pointer reopened on its moves").toBe(false);
    });
});

describe("an empty summary, its seat pressed after a still enter", () => {
    it("a press there at any time, then a small move on it: folded (the seat's claim)", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ collapsed: false, onToggle });
        comeUnder(root, SWITCH);
        wait(2000);
        await nextTick();
        expect(open(root), "opened with no move").toBe(false);
        press(sw, SWITCH);
        wait(300);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(open(root), "opened under the pointer on the seat it pressed").toBe(false);
    });

    it("control: with no press, the first small move on its seat opens it", async () => {
        const { root } = mountDock({ collapsed: false });
        comeUnder(root, SWITCH);
        wait(2000);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS + 40);
        await nextTick();
        expect(open(root)).toBe(true);
    });
});

describe("the face carried under a still pointer after a moved enter on the end (a reading)", () => {
    it("a vertical dock: moved onto its end, then a scroll puts the face under the still pointer: shut until a move", async () => {
        const { root } = mountDock({ vertical: true });
        moveIn(root, [46, 270]);
        wait(400);
        // the scroll carries the column 120 px down, so its face (now 220 to 346) lies under the
        // still point; the engine's boundary events at that same point, no move
        place(root, [20, 220, 72, 420]);
        place(root.querySelector(".dock-persistent-end"), [26, 346, 66, 412]);
        const face = root.querySelector(".face") ?? root;
        fire(face, "pointerover", [46, 270]);
        fire(face, "mouseover", [46, 270]);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "opened with no move, on the boundary over").toBe(false);
    });
});
