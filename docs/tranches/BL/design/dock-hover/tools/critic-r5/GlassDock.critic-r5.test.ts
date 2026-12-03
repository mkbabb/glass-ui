import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { DOCK_LONG_PRESS_MS, HOVER_INTENT_MS } from "@glass/components/dock/constants";

/**
 * The dock hover lane's round-5 critic: where a seat's claim ends, at the edges of the
 * round-5 line in `followHover` (an empty summary keeps the claim on a move). Helpers are
 * the round-4 critic's and the build seat's round-5 file, with a leading seat, a vertical
 * column and a summary that fills. Copied into a tree's dock tests to run, and removed after.
 *
 * The horizontal pill, in CSS px: the root 100 to 300 across and 500 to 552 down; the folded
 * face 108 to 220; a leading region 106 to 150, its seat ("play") 108 to 148; the end region
 * 226 to 292, its switch 248 to 292. The column: the root 20 to 72 across and 100 to 300
 * down, its end region 226 to 292 down, the switch 248 to 292. Screen and client points are
 * the same here.
 */

const wrappers: VueWrapper[] = [];
const wait = (ms: number) => vi.advanceTimersByTime(ms);

type Box = [left: number, top: number, right: number, bottom: number];
function place(el: Element | null, [left, top, right, bottom]: Box) {
    if (!el) throw new Error("no element to place");
    (el as HTMLElement).getBoundingClientRect = () => new DOMRect(left, top, right - left, bottom - top);
}

type Pt = readonly [number, number];
const FACE: Pt = [160, 526];
const SWITCH: Pt = [270, 526];
const SWITCH2: Pt = [274, 526];
const PLAY: Pt = [128, 526];
const GAP: Pt = [190, 526]; // between the two regions, off both parts on the round-4 critic's form
const END_PAD: Pt = [297, 526];
const START_PLATE: Pt = [103, 526];
const V_SWITCH: Pt = [46, 270];
const V_SWITCH2: Pt = [46, 274];

interface Opts {
    face?: boolean | ReturnType<typeof ref<boolean>>;
    start?: boolean;
    vertical?: boolean;
    hoverIntent?: number;
    expandOn?: "hover" | "press";
    onToggle?: () => void;
    onPlay?: () => void;
}

function mountDock(o: Opts = {}) {
    const { face = true, start = false, vertical = false, onToggle, onPlay } = o;
    const faceSlot =
        typeof face === "boolean"
            ? face
                ? { collapsed: () => h("span", { class: "face" }, "Today") }
                : {}
            : { collapsed: () => (face.value ? [h("span", { class: "face" }, "Today")] : []) };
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
            ...faceSlot,
            ...(start ? { persistent: () => h("button", { class: "play", "aria-label": "Play", onClick: onPlay }) } : {}),
            "persistent-end": () => h("button", { class: "switch", "aria-label": "Dark mode", onClick: onToggle }),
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
        if (start) place(root.querySelector(".dock-persistent-start"), [106, 506, 150, 546]);
    }
    return {
        wrapper,
        root,
        sw: root.querySelector<HTMLElement>(".switch")!,
        play: root.querySelector<HTMLElement>(".play"),
    };
}

const open = (root: HTMLElement) => root.classList.contains("expanded");

function hit(root: HTMLElement, [x, y]: Pt): Element {
    if (root.getBoundingClientRect().width === 52) {
        if (y >= 248 && y <= 292) return root.querySelector(".switch")!;
        if (y >= 226 && y <= 292) return root.querySelector(".dock-persistent-end")!;
        return root.querySelector(".face") ?? root;
    }
    const row = y >= 506 && y <= 546;
    if (row && x >= 248 && x <= 292) return root.querySelector(".switch")!;
    if (row && x >= 226 && x <= 292) return root.querySelector(".dock-persistent-end")!;
    const startRegion = root.querySelector(".dock-persistent-start");
    if (row && startRegion && x >= 108 && x <= 148) return root.querySelector(".play")!;
    if (row && startRegion && x >= 106 && x <= 150) return startRegion;
    if (row && x >= 108 && x <= 220) return root.querySelector(".face") ?? root;
    return root;
}

function fire(el: EventTarget, type: string, [x, y]: Pt, extra: { dx?: number; dy?: number; pointerType?: string; bubbles?: boolean } = {}) {
    const e = new MouseEvent(type, { clientX: x, clientY: y, screenX: x, screenY: y, bubbles: extra.bubbles ?? true, cancelable: true, composed: true });
    Object.defineProperties(e, {
        movementX: { value: extra.dx ?? 0 },
        movementY: { value: extra.dy ?? 0 },
        pointerType: { value: extra.pointerType ?? "mouse" },
        isPrimary: { value: true },
    });
    el.dispatchEvent(e);
}

const standAt = (p: Pt) => fire(document.body, "pointermove", p, { dx: 1 });

type Order = "chromium" | "webkit";
function moveIn(root: HTMLElement, p: Pt, order: Order = "chromium") {
    standAt([p[0], p[1] - 80]);
    const t = hit(root, p);
    const mv = { dx: order === "webkit" ? 0 : 3, dy: order === "webkit" ? 0 : 40 };
    if (order === "chromium") {
        fire(t, "pointerover", p);
        fire(root, "pointerenter", p, { bubbles: false });
        fire(t, "mouseover", p);
        fire(root, "mouseenter", p, { bubbles: false });
    } else {
        fire(t, "pointerover", p);
        fire(t, "mouseover", p);
        fire(root, "pointerenter", p, { bubbles: false });
        fire(root, "mouseenter", p, { bubbles: false });
    }
    fire(t, "pointermove", p, mv);
    fire(t, "mousemove", p);
}

/** The dock carried under a pointer standing still at `p`, and the engine's after-scroll move there. */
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

function moveTo(root: HTMLElement, p: Pt, from: Pt) {
    const t = hit(root, p);
    fire(t, "pointerover", p);
    fire(t, "mouseover", p);
    fire(t, "pointermove", p, { dx: p[0] - from[0], dy: p[1] - from[1] });
    fire(t, "mousemove", p);
}

/** The engine's after-scroll events with the pointer still: the same screen point, a new element under it. */
function stillOver(root: HTMLElement, el: Element, p: Pt) {
    fire(el, "pointerover", p);
    fire(el, "mouseover", p);
    fire(el, "pointermove", p);
    fire(el, "mousemove", p);
}

function press(el: Element, p: Pt) {
    for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup", "click"]) fire(el, type, p);
}

function pressFocusing(el: HTMLElement, p: Pt) {
    fire(el, "pointerdown", p);
    fire(el, "mousedown", p);
    el.focus();
    fire(el, "pointerup", p);
    fire(el, "mouseup", p);
    fire(el, "click", p);
}

/** A touch tap: the pointer's down and up, then the compatibility mouse events at the same point. */
function tap(root: HTMLElement, el: HTMLElement, p: Pt) {
    fire(el, "pointerover", p, { pointerType: "touch" });
    fire(root, "pointerenter", p, { pointerType: "touch", bubbles: false });
    fire(el, "pointerdown", p, { pointerType: "touch" });
    fire(el, "pointerup", p, { pointerType: "touch" });
    fire(el, "mouseover", p);
    fire(root, "mouseenter", p, { bubbles: false });
    fire(el, "mousemove", p);
    fire(el, "mousedown", p);
    fire(el, "mouseup", p);
    fire(el, "click", p);
}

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

describe("an empty summary: the seat's claim at the line's edges", () => {
    it("two seats: a still enter on the end seat, its press, a move onto the leading seat: folded", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ face: false, start: true, onToggle });
        comeUnder(root, SWITCH);
        wait(1500);
        press(sw, SWITCH);
        wait(200);
        moveTo(root, PLAY, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(open(root), "opened after the seat's press").toBe(false);
    });

    it("two seats: the same, then onto the plate between the regions: folded", async () => {
        const { root, sw } = mountDock({ face: false, start: true });
        comeUnder(root, SWITCH);
        wait(1500);
        press(sw, SWITCH);
        wait(200);
        moveTo(root, GAP, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "opened between the regions after the seat's press").toBe(false);
    });

    it("a column: a still enter on its seat, the press, a small move along it: folded", async () => {
        const { root, sw } = mountDock({ face: false, vertical: true });
        comeUnder(root, V_SWITCH);
        wait(1500);
        press(sw, V_SWITCH);
        wait(200);
        moveTo(root, V_SWITCH2, V_SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "opened under the pointer on the column's seat").toBe(false);
    });

    it("WebKit's order: a moved enter, a press inside the wait, a small move: folded", async () => {
        const { root, sw } = mountDock({ face: false });
        moveIn(root, SWITCH, "webkit");
        wait(20);
        press(sw, SWITCH);
        wait(10);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "opened on the 60 ms path in WebKit's order").toBe(false);
    });

    it("hoverIntent 300: a moved enter, a press at 200 ms, a small move: folded", async () => {
        const { root, sw } = mountDock({ face: false, hoverIntent: 300 });
        moveIn(root, SWITCH);
        wait(200);
        await nextTick();
        expect(open(root), "open inside the 300 ms wait").toBe(false);
        press(sw, SWITCH);
        wait(10);
        moveTo(root, SWITCH2, SWITCH);
        wait(1500);
        await nextTick();
        expect(open(root), "opened after the seat's press").toBe(false);
    });

    it("a press that focuses the seat, then a small move: folded, the seat focused", async () => {
        const { root, sw } = mountDock({ face: false });
        comeUnder(root, SWITCH);
        wait(1500);
        pressFocusing(sw, SWITCH);
        wait(200);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(document.activeElement).toBe(sw);
        expect(open(root), "opened after a focusing press").toBe(false);
    });

    it("touch: a tap on the seat, then the tap's own mouse events: folded, one press", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ face: false, onToggle });
        wait(1); // Vue drops a DOM event stamped in the millisecond its listener was attached
        tap(root, sw, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(open(root), "opened by a tap on the seat").toBe(false);
    });

    it("touch: a long press on the seat still pins it open", async () => {
        const { root, sw } = mountDock({ face: false });
        fire(sw, "pointerdown", SWITCH, { pointerType: "touch" });
        wait(DOCK_LONG_PRESS_MS + 20);
        await nextTick();
        expect(open(root)).toBe(true);
        fire(sw, "pointerup", SWITCH, { pointerType: "touch" });
    });

    it("a press on the plate after the seat's ends the claim: the next move opens it a wait later", async () => {
        const { root, sw } = mountDock({ face: false });
        comeUnder(root, SWITCH);
        wait(1500);
        press(sw, SWITCH);
        wait(200);
        moveTo(root, START_PLATE, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "opened on the plate while the seat's claim holds").toBe(false);
        press(root, START_PLATE);
        wait(100);
        await nextTick();
        expect(open(root), "opened by the press on the plate").toBe(false);
        moveTo(root, [105, 526], START_PLATE);
        wait(HOVER_INTENT_MS - 20);
        await nextTick();
        expect(open(root), "open before the wait").toBe(false);
        wait(60);
        await nextTick();
        expect(open(root)).toBe(true);
    });

    it("a press dock: a still enter on its seat, the press, a move: folded", async () => {
        const { root, sw } = mountDock({ face: false, expandOn: "press" });
        comeUnder(root, SWITCH);
        wait(1500);
        press(sw, SWITCH);
        wait(200);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root)).toBe(false);
    });

    it("a scroll carries the plate under the still pointer after the seat's press, then a move: folded", async () => {
        const { root, sw } = mountDock({ face: false });
        comeUnder(root, SWITCH);
        wait(1500);
        press(sw, SWITCH);
        wait(200);
        stillOver(root, root, SWITCH);
        wait(HOVER_INTENT_MS * 3);
        await nextTick();
        expect(open(root), "opened by the scroll").toBe(false);
        moveTo(root, SWITCH2, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "opened by the move after the scroll").toBe(false);
    });

    it("control: a moved enter onto its seat with no press opens it a wait later", async () => {
        const { root } = mountDock({ face: false });
        moveIn(root, SWITCH);
        wait(HOVER_INTENT_MS - 20);
        await nextTick();
        expect(open(root), "open before the wait").toBe(false);
        wait(60);
        await nextTick();
        expect(open(root)).toBe(true);
    });
});

describe("a summary that fills while the claim holds", () => {
    it("pressed while empty; once a face is there, a move onto it opens it a wait later", async () => {
        const filled = ref(false);
        const { root, sw } = mountDock({ face: filled });
        await nextTick();
        expect(root.dataset.summary).toBe("empty");
        comeUnder(root, SWITCH);
        wait(1500);
        press(sw, SWITCH);
        wait(200);
        filled.value = true;
        await nextTick();
        await nextTick();
        expect(root.dataset.summary).toBe("filled");
        moveTo(root, FACE, SWITCH);
        wait(HOVER_INTENT_MS - 20);
        await nextTick();
        expect(open(root), "open before the wait").toBe(false);
        wait(60);
        await nextTick();
        expect(open(root)).toBe(true);
    });
});

describe("a summary with a face: the claim on the plate", () => {
    it("the switch pressed, then onto the end pad: folded; then the plate before the face: open a wait later", async () => {
        const { root, sw } = mountDock();
        comeUnder(root, SWITCH);
        wait(1500);
        press(sw, SWITCH);
        wait(200);
        moveTo(root, END_PAD, SWITCH);
        wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(open(root), "opened on the end pad").toBe(false);
        moveTo(root, START_PLATE, END_PAD);
        wait(HOVER_INTENT_MS - 20);
        await nextTick();
        expect(open(root), "open before the wait").toBe(false);
        wait(60);
        await nextTick();
        expect(open(root)).toBe(true);
    });
});
