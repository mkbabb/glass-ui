import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { DOCK_COLLAPSE_DELAY_MS, HOVER_INTENT_MS } from "@glass/components/dock/constants";

/**
 * The dock hover lane's round-3 critic: the cure's rule and the hover intent's move gate read
 * together on one dock, in each engine's event order, with the paths the build seat's file
 * does not take. Copied into a tree's dock tests to run, and removed after.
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

describe("the cure behind the gate, in each engine's order", () => {
    for (const order of ["chromium", "gecko", "webkit"] as const) {
        it(`${order}: a moved enter on the switch stays folded; the face then opens a wait after the move`, async () => {
            const { root } = mountDock();
            wait(1);
            moveIn(root, SWITCH, order);
            wait(HOVER_INTENT_MS * 6);
            await nextTick();
            expect(open(root), "opened under a pointer on the switch").toBe(false);
            moveTo(root, FACE, SWITCH);
            wait(HOVER_INTENT_MS - 20);
            await nextTick();
            expect(open(root), "open before the wait from the move").toBe(false);
            wait(40);
            await nextTick();
            expect(open(root)).toBe(true);
        });
    }
});

describe("hoverIntent counted from the move, across the persistent end", () => {
    it("hoverIntent 300: on the switch a second, then the face: open 300 ms after that move, not before", async () => {
        const { root } = mountDock({ hoverIntent: 300 });
        wait(1);
        moveIn(root, SWITCH);
        wait(1000);
        moveTo(root, FACE, SWITCH);
        wait(250);
        await nextTick();
        expect(open(root), "open before 300 ms from the move onto the face").toBe(false);
        wait(100);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("hoverIntent 300: in on the face, onto the switch at 200 ms: shut; back on the face, a whole 300 again", async () => {
        const { root } = mountDock({ hoverIntent: 300 });
        wait(1);
        moveIn(root, FACE);
        wait(200);
        moveTo(root, SWITCH, FACE);
        wait(1000);
        await nextTick();
        expect(open(root), "opened after the pointer reached the switch").toBe(false);
        moveTo(root, FACE, SWITCH);
        wait(250);
        await nextTick();
        expect(open(root), "open before a whole wait").toBe(false);
        wait(100);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("hoverIntent 300: a dock scrolled under a still pointer on its face, with an end, stays shut; the first move opens it 300 ms later", async () => {
        const { root } = mountDock({ hoverIntent: 300 });
        wait(1);
        comeUnder(root, FACE);
        wait(2000);
        await nextTick();
        expect(open(root), "opened with no move").toBe(false);
        moveTo(root, FACE2, FACE);
        wait(250);
        await nextTick();
        expect(open(root), "open before 300 ms from the move").toBe(false);
        wait(100);
        await nextTick();
        expect(open(root)).toBe(true);
    });
});

describe("a still enter, then a press on the persistent seat", () => {
    it("the switch acts, and a move onto the face then opens the dock", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ onToggle });
        wait(1);
        comeUnder(root, SWITCH);
        wait(HOVER_INTENT_MS * 4);
        press(sw, SWITCH);
        wait(HOVER_INTENT_MS * 2);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(open(root), "opened by the press on the switch").toBe(false);
        moveTo(root, FACE, SWITCH);
        wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(open(root), "the move onto the face opened nothing").toBe(true);
    });

    it("control: with no press, the same move onto the face opens it", async () => {
        const { root } = mountDock();
        wait(1);
        comeUnder(root, SWITCH);
        wait(HOVER_INTENT_MS * 4);
        moveTo(root, FACE, SWITCH);
        wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(open(root)).toBe(true);
    });
});

describe("the docks the cure leaves as they were, under the gate", () => {
    it("an empty summary: a still enter on its seat stays shut; the first move there opens it", async () => {
        const { root } = mountDock({ collapsed: false });
        wait(1);
        comeUnder(root, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "opened with no move").toBe(false);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("an empty summary: a press on its seat inside the wait, then a small move on it, leaves it folded", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ collapsed: false, onToggle });
        wait(1);
        moveIn(root, SWITCH);
        wait(20);
        press(sw, SWITCH);
        wait(10);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS * 4);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(open(root), "opened after the seat's press, under the pointer on the seat").toBe(false);
    });

    it("a press dock: a moved enter on the face or the switch opens nothing", async () => {
        const { root } = mountDock({ expandOn: "press" });
        wait(1);
        moveIn(root, FACE);
        wait(HOVER_INTENT_MS * 6);
        moveTo(root, SWITCH, FACE);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root)).toBe(false);
    });

    it("touch in a hover dock: the tap's enters and compatibility mouse events on the face open nothing", async () => {
        const { root } = mountDock();
        wait(1);
        const t = hit(root, FACE);
        fire(t, "pointerover", FACE, { pointerType: "touch" });
        fire(root, "pointerenter", FACE, { pointerType: "touch", bubbles: false });
        fire(t, "pointermove", FACE, { pointerType: "touch", dx: 5 });
        fire(t, "mouseover", FACE);
        fire(root, "mouseenter", FACE, { bubbles: false });
        fire(t, "mousemove", FACE);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root)).toBe(false);
    });

    it("a vertical dock: a still enter on its end, a move along the end, shut; onto the face, open", async () => {
        const { root } = mountDock({ vertical: true });
        wait(1);
        comeUnder(root, [46, 270]);
        wait(HOVER_INTENT_MS * 4);
        moveTo(root, [46, 280], [46, 270]);
        wait(HOVER_INTENT_MS * 4);
        await nextTick();
        expect(open(root), "opened on the column's end").toBe(false);
        moveTo(root, [46, 150], [46, 280]);
        wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("a leave from the switch and a moved enter on the face open a wait after the new enter", async () => {
        const { root } = mountDock();
        wait(1);
        moveIn(root, SWITCH);
        wait(HOVER_INTENT_MS * 3);
        leave(root);
        moveIn(root, FACE);
        wait(HOVER_INTENT_MS - 20);
        await nextTick();
        expect(open(root), "open before the wait").toBe(false);
        wait(40);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("keyboard focus on the switch opens at once, whatever hoverIntent says", async () => {
        const { root, sw } = mountDock({ hoverIntent: 300 });
        sw.focus();
        await nextTick();
        expect(open(root)).toBe(true);
    });
});

describe("the README's press line", () => {
    it("a press dock opened by expand(), with no hold taken: folded after three idle windows", async () => {
        const { wrapper, root } = mountDock({ expandOn: "press" });
        (wrapper.vm as unknown as { expand: () => void }).expand();
        await nextTick();
        expect(open(root)).toBe(true);
        wait(DOCK_COLLAPSE_DELAY_MS * 3);
        await nextTick();
        expect(open(root), "still open three idle windows after expand()").toBe(false);
    });

    it("a press dock opened by expand(), held and let go: folded one grace and one window after release()", async () => {
        const { wrapper, root } = mountDock({ expandOn: "press" });
        const vm = wrapper.vm as unknown as { expand: () => void; keepOpen: () => void; release: () => void };
        vm.expand();
        vm.keepOpen();
        await nextTick();
        wait(DOCK_COLLAPSE_DELAY_MS * 2);
        vm.release();
        wait(800 + DOCK_COLLAPSE_DELAY_MS - 100);
        await nextTick();
        expect(open(root)).toBe(true);
        wait(200);
        await nextTick();
        expect(open(root)).toBe(false);
    });
});
