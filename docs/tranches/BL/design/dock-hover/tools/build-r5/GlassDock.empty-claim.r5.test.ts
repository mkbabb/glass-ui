import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { DOCK_COLLAPSE_DELAY_MS, HOVER_INTENT_MS } from "@glass/components/dock/constants";

/**
 * The dock hover lane's build seat, round 5: where a seat's claim ends on a dock whose
 * summary is empty (the round-4 critic's B-1), read on each tree. Helpers are the round-4
 * critic's file, unchanged above the cases. Copied into a tree's dock tests to run, and
 * removed after.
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

const PAD: Pt = [160, 526]; // inside the root, off the end region's part (the region is 226 to 292)

describe("an empty summary: where its seat's claim ends", () => {
    it("a still enter, a press on the seat, a small move on it: folded", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ collapsed: false, onToggle });
        comeUnder(root, SWITCH);
        wait(2000);
        press(sw, SWITCH);
        wait(300);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(open(root), "opened under the pointer on the seat it pressed").toBe(false);
    });

    it("a moved enter, a press on the seat inside the wait, a small move on it: folded", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ collapsed: false, onToggle });
        moveIn(root, SWITCH);
        wait(20);
        press(sw, SWITCH);
        wait(10);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(open(root), "opened under the pointer on the seat it pressed").toBe(false);
    });

    it("a still enter, a press on the seat, a move onto the plate off the seat's part: folded", async () => {
        const { root, sw } = mountDock({ collapsed: false });
        comeUnder(root, SWITCH);
        wait(2000);
        press(sw, SWITCH);
        wait(300);
        moveTo(root, PAD, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "opened on the plate after the seat's press").toBe(false);
    });

    it("after the seat's press, a leave and a move back in: open a wait after it", async () => {
        const { root, sw } = mountDock({ collapsed: false });
        comeUnder(root, SWITCH);
        wait(2000);
        press(sw, SWITCH);
        wait(300);
        leave(root);
        wait(200);
        moveIn(root, SWITCH);
        wait(HOVER_INTENT_MS - 20);
        await nextTick();
        expect(open(root), "open before the wait").toBe(false);
        wait(60);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("control: with no press, the first small move on its seat opens it a wait later", async () => {
        const { root } = mountDock({ collapsed: false });
        comeUnder(root, SWITCH);
        wait(2000);
        await nextTick();
        expect(open(root), "opened with no move").toBe(false);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS + 40);
        await nextTick();
        expect(open(root)).toBe(true);
    });
});

describe("a summary with a face: the claim still ends on the face", () => {
    it("a still enter on the switch, a press, a move onto the face: open a wait after it", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ onToggle });
        comeUnder(root, SWITCH);
        wait(2000);
        press(sw, SWITCH);
        wait(300);
        moveTo(root, FACE, SWITCH);
        wait(HOVER_INTENT_MS - 20);
        await nextTick();
        expect(open(root), "open before the wait").toBe(false);
        wait(60);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(open(root)).toBe(true);
    });
});
