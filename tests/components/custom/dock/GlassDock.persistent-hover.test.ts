import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { HOVER_INTENT_MS } from "@glass/components/dock/constants";

/**
 * A folded dock's persistent end is not its face. A pointer resting on a persistent
 * seat, or on the plate around it, leaves the folded dock folded, so the seat takes the
 * first click where it stands; a hover on the folded face, or the plate around the
 * face, opens the dock after the wait. jsdom lays nothing out, so each case gives the
 * root and its end region the boxes a folded dock like the tracker's has; the engine
 * half is the lane's browser witness.
 *
 * The horizontal pill, in CSS px: the root 100 to 300 across and 500 to 552 down; the
 * folded face 108 to 220; the persistent end (a separator and a switch) 226 to 292, the
 * switch 248 to 292; the dock's own pad 292 to 300.
 */

const wrappers: VueWrapper[] = [];
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
// Vue drops a DOM event stamped at or before the millisecond its listener was attached.
const pastMount = async () => {
    const t = Date.now();
    while (Date.now() <= t) await wait(1);
};

type Box = [left: number, top: number, right: number, bottom: number];
function place(el: Element | null, [left, top, right, bottom]: Box) {
    if (!el) throw new Error("no element to place");
    (el as HTMLElement).getBoundingClientRect = () =>
        new DOMRect(left, top, right - left, bottom - top);
}

const POINT = {
    face: [160, 526],
    plateBeforeFace: [103, 526],
    switch: [270, 526],
    rimAboveSwitch: [270, 502],
    endPad: [297, 526],
} as const;

interface DockOptions {
    collapsed?: boolean;
    vertical?: boolean;
    onToggle?: () => void;
}

function mountDock(options: DockOptions = {}) {
    const { collapsed = true, vertical = false, onToggle } = options;
    const wrapper = mount(GlassDock, {
        attachTo: document.body,
        props: {
            collapse: "closed",
            backdropMode: "static",
            ...(vertical ? { orientation: "vertical" } : {}),
        },
        slots: {
            default: () => [
                h("button", { "data-seat": "a" }, "A"),
                h("button", { "data-seat": "b" }, "B"),
            ],
            ...(collapsed
                ? { collapsed: () => h("span", { class: "face" }, "Today") }
                : {}),
            "persistent-end": () =>
                h("button", {
                    class: "switch",
                    "aria-label": "Dark mode",
                    onClick: onToggle,
                }),
        },
    });
    wrappers.push(wrapper);
    const root = wrapper.find(".glass-dock").element as HTMLElement;
    const end = root.querySelector(".dock-persistent-end");
    if (vertical) {
        // The column: the root 20 to 72 across and 100 to 300 down, its end 226 to 292.
        place(root, [20, 100, 72, 300]);
        place(end, [26, 226, 66, 292]);
    } else {
        place(root, [100, 500, 300, 552]);
        place(end, [226, 506, 292, 546]);
    }
    return { wrapper, root, sw: root.querySelector<HTMLElement>(".switch")! };
}

const expanded = (root: HTMLElement) => root.classList.contains("expanded");

/** The innermost element at a point, as the engine would name it. */
function hit(root: HTMLElement, [x, y]: readonly [number, number]): Element {
    const row = y >= 506 && y <= 546;
    if (row && x >= 248 && x <= 292) return root.querySelector(".switch")!;
    if (row && x >= 226 && x <= 292) return root.querySelector(".dock-persistent-end")!;
    if (row && x >= 108 && x <= 220) return root.querySelector(".face") ?? root;
    return root;
}

/** The mouse arriving at a point from outside the dock: over, then enter, then move. */
function enterAt(root: HTMLElement, at: readonly [number, number]) {
    const init = { clientX: at[0], clientY: at[1], bubbles: true };
    hit(root, at).dispatchEvent(new MouseEvent("mouseover", init));
    root.dispatchEvent(new MouseEvent("mouseenter", { clientX: at[0], clientY: at[1] }));
    hit(root, at).dispatchEvent(new MouseEvent("mousemove", init));
}

/** The mouse moving to a point inside the dock. */
function moveTo(root: HTMLElement, at: readonly [number, number]) {
    const init = { clientX: at[0], clientY: at[1], bubbles: true };
    hit(root, at).dispatchEvent(new MouseEvent("mouseover", init));
    hit(root, at).dispatchEvent(new MouseEvent("mousemove", init));
}

const pressInit = { bubbles: true, cancelable: true, composed: true, button: 0 };
function press(el: HTMLElement) {
    for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup"]) {
        const event = new MouseEvent(type, pressInit);
        Object.defineProperties(event, {
            pointerType: { value: "mouse" },
            isPrimary: { value: true },
        });
        el.dispatchEvent(event);
    }
    el.dispatchEvent(new MouseEvent("click", pressInit));
}

afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
});

describe("a pointer resting on a folded dock's persistent end", () => {
    it("leaves the dock folded past the wait, and the switch takes the first click", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ onToggle });
        await pastMount();
        enterAt(root, POINT.switch);
        await wait(HOVER_INTENT_MS * 6);
        await nextTick();
        expect(expanded(root), "opened under a pointer resting on the switch").toBe(false);
        press(sw);
        await nextTick();
        expect(onToggle).toHaveBeenCalledTimes(1);
        await wait(HOVER_INTENT_MS * 3);
        await nextTick();
        expect(expanded(root)).toBe(false);
    });

    it("counts the plate around the end as the end: the rim above the switch, the pad", async () => {
        const { root } = mountDock();
        enterAt(root, POINT.rimAboveSwitch);
        await wait(HOVER_INTENT_MS * 3);
        moveTo(root, POINT.endPad);
        await wait(HOVER_INTENT_MS * 3);
        await nextTick();
        expect(expanded(root)).toBe(false);
    });
});

describe("a hover elsewhere on the folded dock opens it", () => {
    it("the folded face, after the wait", async () => {
        const { root } = mountDock();
        enterAt(root, POINT.face);
        await wait(HOVER_INTENT_MS - 30);
        await nextTick();
        expect(expanded(root), "open before the wait").toBe(false);
        await wait(80);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });

    it("the plate around the face, after the wait", async () => {
        const { root } = mountDock();
        enterAt(root, POINT.plateBeforeFace);
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });
});

describe("the two crossings", () => {
    it("on the end, then onto the face: it opens a wait after that move", async () => {
        const { root } = mountDock();
        enterAt(root, POINT.switch);
        await wait(HOVER_INTENT_MS * 3);
        moveTo(root, POINT.face);
        await wait(HOVER_INTENT_MS - 30);
        await nextTick();
        expect(expanded(root), "open before the wait from the move").toBe(false);
        await wait(80);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });

    it("on the face, then onto the end inside the wait: it stays folded", async () => {
        const { root } = mountDock();
        enterAt(root, POINT.face);
        await wait(HOVER_INTENT_MS / 3);
        moveTo(root, POINT.switch);
        await wait(HOVER_INTENT_MS * 4);
        await nextTick();
        expect(expanded(root), "opened after the pointer reached the switch").toBe(false);
        // Back on the face, a whole wait again.
        moveTo(root, POINT.face);
        await wait(HOVER_INTENT_MS - 30);
        await nextTick();
        expect(expanded(root), "open before a whole wait on the face").toBe(false);
        await wait(80);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });

    it("a press on the switch, then a move onto the face, opens it", async () => {
        const onToggle = vi.fn();
        const { root, sw } = mountDock({ onToggle });
        await pastMount();
        enterAt(root, POINT.switch);
        press(sw);
        await wait(HOVER_INTENT_MS * 2);
        expect(onToggle).toHaveBeenCalledTimes(1);
        moveTo(root, POINT.face);
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });
});

describe("what stays as it was", () => {
    it("a dock whose folded face is its persistent seats opens on a hover over them", async () => {
        const { root } = mountDock({ collapsed: false });
        enterAt(root, POINT.switch);
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });

    it("keyboard focus on a persistent seat opens the dock at once (Tab reaches all)", async () => {
        const { root, sw } = mountDock();
        sw.focus();
        await nextTick();
        expect(expanded(root)).toBe(true);
    });

    it("a dock folded under the pointer is not reopened by its moves", async () => {
        const { wrapper, root } = mountDock();
        enterAt(root, POINT.face);
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
        (wrapper.vm as unknown as { collapse: () => void }).collapse();
        await nextTick();
        moveTo(root, POINT.plateBeforeFace);
        moveTo(root, POINT.face);
        await wait(HOVER_INTENT_MS * 3);
        await nextTick();
        expect(expanded(root)).toBe(false);
    });

    it("a leave inside the wait opens nothing", async () => {
        const { root } = mountDock();
        enterAt(root, POINT.face);
        await wait(HOVER_INTENT_MS / 3);
        root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
        await wait(HOVER_INTENT_MS * 3);
        await nextTick();
        expect(expanded(root)).toBe(false);
    });
});

describe("a vertical dock", () => {
    it("reads the persistent end's part along its column", async () => {
        const { root } = mountDock({ vertical: true });
        const init = (y: number) => ({ clientX: 46, clientY: y, bubbles: true });
        root.dispatchEvent(new MouseEvent("mouseover", init(296)));
        root.dispatchEvent(new MouseEvent("mouseenter", { clientX: 46, clientY: 296 }));
        await wait(HOVER_INTENT_MS * 3);
        await nextTick();
        expect(expanded(root), "opened under a pointer on the column's end").toBe(false);
        root.dispatchEvent(new MouseEvent("mousemove", init(150)));
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });
});
