// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref, type Ref } from "vue";
import { mount, type VueWrapper } from "@vue/test-utils";
import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { copyOf } from "@glass/composables/motion/morph/lens";

// A dock's three places, 100 by 40, in a run with 8 px round them.
const rect = (x: number, y: number, w: number, h: number) => ({ x, y, left: x, top: y, width: w, height: h, right: x + w, bottom: y + h, toJSON: () => ({}) }) as DOMRect;
const later = (ms: number) => new Promise((r) => setTimeout(r, ms));
const send = (el: EventTarget, type: string, x: number, y = 28) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, isPrimary: true, button: 0, pointerId: 1, pointerType: "touch", clientX: x, clientY: y }));
const isPlace = (el: Element) => el.matches("button.place") && !el.closest(".glass-lens");
const places = () => [...document.querySelectorAll<HTMLElement>("button.place")].filter(isPlace);

let w: VueWrapper;
let at: Ref<number>;
let pressed: number[];
async function open(props: Record<string, unknown> = {}, takes = true, active = false) {
    at = ref(0);
    pressed = [];
    w = mount(
        defineComponent(() => () =>
            h(GlassDock, { collapse: "open", ...props } as never, {
                default: () =>
                    ["Home", "Reports", "People"].map((name, i) =>
                        h(DockControl, { shape: "tab", key: i, class: "place", "aria-current": at.value === i ? "page" : undefined, active: active && at.value === i ? true : undefined, onClick: () => { pressed.push(i); if (takes) at.value = i; } } as never, () => name),
                    ),
            }),
        ),
        { attachTo: document.body },
    );
    await nextTick();
    await later(40);
}

describe("a place's copy", () => {
    it("keeps the drawing an icon refers to, and drops a link's target", () => {
        const place = document.createElement("a");
        place.href = "/reports";
        place.innerHTML = '<svg><use href="/icons.svg#reports" /></svg>';
        const copy = copyOf(place);
        expect(copy.querySelector("use")!.getAttribute("href")).toBe("/icons.svg#reports");
        expect(copy.hasAttribute("href")).toBe(false);
    });
});

describe("the dock's lens", () => {
    beforeEach(() => {
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            const i = places().indexOf(this);
            if (i >= 0) return rect(8 + i * 100, 8, 100, 40);
            return this.matches(".glass-lens, .glass-lens *") ? rect(0, 0, 0, 0) : rect(0, 0, 316, 56);
        });
        vi.spyOn(HTMLElement.prototype, "getClientRects").mockImplementation(function (this: HTMLElement) {
            return [this.getBoundingClientRect()] as never;
        });
        vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(100);
    });
    afterEach(() => {
        w.unmount();
        vi.restoreAllMocks();
    });

    it("presses the place it is let go over, once, and no place it passed", async () => {
        await open();
        send(places()[0]!, "pointerdown", 58);
        for (let x = 64; x <= 258; x += 10) send(window, "pointermove", x);
        await later(500);
        send(window, "pointerup", 258);
        await later(20);
        expect(pressed).toEqual([2]);
    });

    it("adds no place, name or stop for assistive technology or the keyboard", async () => {
        await open();
        send(places()[0]!, "pointerdown", 58);
        const lens = document.querySelector<HTMLElement>(".glass-lens")!;
        expect(lens.getAttribute("aria-hidden")).toBe("true");
        expect(lens.inert).toBe(true);
        expect(lens.querySelectorAll("[id], [tabindex], [aria-current], [role]").length).toBe(0);
        send(window, "pointerup", 58);
    });

    it("presses nothing for a wobble of 5 px or a cancelled slide", async () => {
        await open();
        send(places()[0]!, "pointerdown", 58);
        send(window, "pointermove", 63);
        send(window, "pointerup", 63);
        send(places()[0]!, "pointerdown", 58);
        send(window, "pointermove", 160);
        await later(60);
        send(window, "pointercancel", 160);
        await later(40);
        expect(pressed).toEqual([]);
    });

    it("goes back to the current place where the site does not take the press", async () => {
        await open({}, false);
        send(places()[0]!, "pointerdown", 58);
        for (let x = 64; x <= 258; x += 10) send(window, "pointermove", x);
        await later(500);
        send(window, "pointerup", 258);
        await later(2600);
        expect(pressed).toEqual([2]);
        expect(document.querySelector(".glass-lens[data-lifted], .glass-lens[data-slides], .glass-lens[data-lands]")).toBeNull();
    });

    it("comes to a row whose current seat the site also marks active", async () => {
        await open({}, true, true);
        expect(places()[0]!.getAttribute("aria-pressed")).toBe("true");
        send(places()[0]!, "pointerdown", 58);
        expect(document.querySelector(".glass-lens[data-lifted]")).not.toBeNull();
        send(window, "pointermove", 58, 48);
        expect(document.querySelector(".glass-lens[data-lifted]")).toBeNull();
        send(window, "pointerup", 58, 48);
        expect(pressed).toEqual([]);
    });

    it("is off where the site writes lens=false", async () => {
        await open({ lens: false });
        send(places()[0]!, "pointerdown", 58);
        expect(document.querySelector(".glass-lens")).toBeNull();
        send(window, "pointerup", 58);
    });
});
