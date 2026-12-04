// Critic round 9: an element opener that leaves the page between the open and the moment a late
// body lets the held entrance go. The frame keeps the rect read at the open; which row does the
// entrance ride?
import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";
import * as useSpringModule from "@glass/composables/motion/spring/useSpring";
import { springPreset } from "@glass/composables/motion/spring/springPresets";

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("critic r9: the opener leaves the page while the plate waits for its body", () => {
    it("reports the frame and the row the entrance rides", async () => {
        let rest = { x: 720, y: 450, width: 0, height: 0 };
        const OPENER = { x: 40, y: 60, width: 128, height: 40 };
        const button = document.createElement("button");
        document.body.appendChild(button);
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            const r = this.matches('[data-slot="dialog-content"]') ? rest : this === button ? OPENER : { x: 0, y: 0, width: 0, height: 0 };
            return { ...r, top: r.y, left: r.x, right: r.x + r.width, bottom: r.y + r.height, toJSON: () => r } as DOMRect;
        });
        vi.stubGlobal("requestAnimationFrame", () => 0);
        const observers: ResizeObserverCallback[] = [];
        vi.stubGlobal("ResizeObserver", class { constructor(cb: ResizeObserverCallback) { observers.push(cb); } observe() {} unobserve() {} disconnect() {} });
        const built = vi.spyOn(useSpringModule, "useSpring");
        const open = ref(false);
        const wrapper: VueWrapper = mount(
            defineComponent({
                setup: () => () =>
                    h(Dialog, { open: open.value, origin: button }, () => [
                        h(DialogContent, { class: "test-dialog" }, () => [
                            h(DialogTitle, { class: "sr-only" }, () => "T"),
                            h(DialogDescription, { class: "sr-only" }, () => "D"),
                        ]),
                    ]),
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await nextTick();
        open.value = true;
        await nextTick();
        await nextTick();
        button.remove();
        rest = { x: 464, y: 250, width: 512, height: 400 };
        const plate = document.querySelector(".test-dialog") as HTMLElement;
        const entry = { target: plate, contentRect: new DOMRect(464, 250, 512, 400), borderBoxSize: [{ inlineSize: 512, blockSize: 400 }] } as unknown as ResizeObserverEntry;
        for (const cb of observers) cb([entry], {} as ResizeObserver);
        await nextTick();
        await nextTick();
        const last = built.mock.calls.at(-1)![1]!;
        const row = (["present", "panel", "bloom"] as const).find((n) => springPreset(n).response === last.response && springPreset(n).dampingFraction === last.dampingFraction);
        console.log("ROW", row, "TRANSFORM", plate.style.transform, "OPACITY", plate.style.opacity);
        wrapper.unmount();
        // DESIGN §5.3: "Without an origin, including an opener that has left the page, the entrance
        // rides present in place." The frame should then be in place, or the row the frame's.
        const inPlace = plate.style.transform === "none" || plate.style.transform === "";
        expect(row === "present" ? inPlace : true).toBe(true);
    });
});
