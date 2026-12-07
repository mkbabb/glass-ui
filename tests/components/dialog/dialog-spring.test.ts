// Dialog spring entrance.
//
// AMENDED by W-DIALOG: the `springPreset` PROP is gone and the preset clauses die with
// it. MOTION-CANON gives the MODAL one curve, so there is nothing to choose — and the
// knob carried a real bug while it existed: the preset was captured NON-REACTIVELY at
// setup, so a live `prefers-reduced-motion` flip lost the bloom AND the spring. Deleting
// the knob deletes the bug's substrate, which is cheaper than a `watchEffect`.
//
// What stays is the ENTRANCE contract, which is the part that was never in question: the
// squish rides `scale:` on its own longhand channel, the opacity rides with it, and the
// centring rides `translate:` — authored in `dialog/styles.css` so it holds at
// `motion="off"`, where no spring style is written at all.

import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref, toValue, type Ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@glass/components/dialog";
import * as springMountModule from "@glass/composables/motion/spring/useSpringMount";
import * as exitClockModule from "@glass/composables/motion/spring/exitClock";

function mountDialog(props: Record<string, unknown> = {}, root: Record<string, unknown> = {}) {
    const Host = defineComponent({
        setup() {
            return () =>
                h(Dialog, { open: true, ...root }, () => [
                    h(DialogTrigger, () => "open"),
                    h(DialogContent, { ...props, class: "test-dialog" }, () => [
                        h(DialogTitle, { class: "sr-only" }, () => "Test dialog"),
                        h(
                            DialogDescription,
                            { class: "sr-only" },
                            () => "Dialog motion fixture.",
                        ),
                        h("p", "body"),
                    ]),
                ]);
        },
    });
    // tests/setup.ts stubs `<teleport>` by default; opt out per-mount so the
    // portaled DialogContent ends up in `document.body` where reka-ui puts it.
    return mount(Host, {
        attachTo: document.body,
        global: { stubs: { teleport: false } },
    });
}

const findDialog = (): HTMLElement | null =>
    document.querySelector(".test-dialog") as HTMLElement | null;

describe("DialogContent — spring entrance", () => {
    it("presents in place and deploys from an origin, with no consumer choice", async () => {
        const spy = vi.spyOn(springMountModule, "useSpringMount");
        const mounted: VueWrapper[] = [];
        try {
            mounted.push(mountDialog());
            expect(toValue(spy.mock.calls.at(-1)![0].preset)).toBe("present");
            mounted.push(mountDialog({}, { origin: new DOMRect(10, 10, 40, 40) }));
            expect(toValue(spy.mock.calls.at(-1)![0].preset)).toBe("panel");
            // An opener that has left the page gives no rect, so the plate presents in place.
            mounted.push(mountDialog({}, { origin: document.createElement("button") }));
            expect(toValue(spy.mock.calls.at(-1)![0].preset)).toBe("present");
        } finally {
            for (const wrapper of mounted) wrapper.unmount();
            spy.mockRestore();
        }
    });

    it("grows a plate that fills the room on bloom, and a smaller one on the panel row", async () => {
        const spy = vi.spyOn(springMountModule, "useSpringMount");
        // jsdom's viewport is 1024 × 768: the room is half of it or more each way.
        let box = { x: 312, y: 234, width: 400, height: 300 };
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
            this: HTMLElement,
        ) {
            const r = this.matches('[data-slot="dialog-content"]')
                ? box
                : { x: 0, y: 0, width: 0, height: 0 };
            return { ...r, top: r.y, left: r.x, right: r.x + r.width, bottom: r.y + r.height, toJSON: () => r } as DOMRect;
        });
        const rowOnce = async () => {
            const wrapper = mountDialog({}, { origin: new DOMRect(10, 10, 40, 40) });
            await nextTick();
            await nextTick();
            const row = toValue(spy.mock.calls.at(-1)![0].preset);
            wrapper.unmount();
            return row;
        };
        try {
            expect(await rowOnce()).toBe("panel");
            box = { x: 62, y: 34, width: 900, height: 700 };
            expect(await rowOnce()).toBe("bloom");
            // Wide but short is not the room.
            box = { x: 12, y: 234, width: 1000, height: 300 };
            expect(await rowOnce()).toBe("panel");
        } finally {
            vi.restoreAllMocks();
        }
    });

    it("writes the squish and the fade on their own longhand channels", async () => {
        const wrapper = mountDialog();
        await nextTick();
        await nextTick();
        const portal = findDialog();
        expect(portal).not.toBeNull();
        // `scale:` and `opacity` are the spring's; `transform: none` clears any utility
        // matrix so the longhands are the sole source. The centring `translate:` is the
        // stylesheet's — never composed into one matrix with the squish, which would
        // re-derive the −50% offset off the scaled box and drift the plate off centre.
        expect(portal!.style.transform).toBe("none");
        expect(portal!.style.opacity).not.toBe("");
        expect(portal!.style.translate).toBeFalsy();
        wrapper.unmount();
    });

    it("leaves the animation channel free for the rebuff", async () => {
        const wrapper = mountDialog();
        await nextTick();
        await nextTick();
        const portal = findDialog();
        // An `animation: none` leg here would silence the `locked` refusal. The plate
        // composes no `animate-in`/`animate-out` utility and no `.glass-reveal`, so
        // there is no keyframe to defeat and no reason to write one.
        expect(portal!.style.animation).toBeFalsy();
        expect(portal!.className).not.toContain("glass-reveal");
        wrapper.unmount();
    });

    it("starts the plate on its origin's rect, centre and size, invisible", async () => {
        // No frame runs, so the position stays at the dismissed end the mount seats.
        vi.stubGlobal("requestAnimationFrame", () => 0);
        const rest = { x: 464, y: 250, width: 512, height: 400 };
        const spy = vi
            .spyOn(HTMLElement.prototype, "getBoundingClientRect")
            .mockImplementation(function (this: HTMLElement) {
                const r = this.matches('[data-slot="dialog-content"]') ? rest : { x: 0, y: 0, width: 0, height: 0 };
                return { ...r, top: r.y, left: r.x, right: r.x + r.width, bottom: r.y + r.height, toJSON: () => r } as DOMRect;
            });
        let wrapper: VueWrapper | undefined;
        try {
            wrapper = mountDialog({}, { origin: new DOMRect(40, 60, 128, 40) });
            await nextTick();
            await nextTick();
            const plate = findDialog()!;
            // Centres: origin (104, 80), plate (720, 450). Sizes: 128/512, 40/400.
            expect(plate.style.transform).toBe("translate(-616px, -370px) scale(0.25, 0.1)");
            expect(plate.style.scale).toBe("1");
            expect(plate.style.opacity).toBe("0");
        } finally {
            wrapper?.unmount();
            spy.mockRestore();
            vi.unstubAllGlobals();
        }
    });

    it("measures a plate first laid out at under a pixel once it has a size", async () => {
        vi.stubGlobal("requestAnimationFrame", () => 0);
        const observers: ResizeObserverCallback[] = [];
        vi.stubGlobal(
            "ResizeObserver",
            class {
                constructor(callback: ResizeObserverCallback) {
                    observers.push(callback);
                }
                observe() {}
                unobserve() {}
                disconnect() {}
            },
        );
        let rest = { x: 720, y: 450, width: 0, height: 0 };
        const spy = vi
            .spyOn(HTMLElement.prototype, "getBoundingClientRect")
            .mockImplementation(function (this: HTMLElement) {
                const r = this.matches('[data-slot="dialog-content"]') ? rest : { x: 0, y: 0, width: 0, height: 0 };
                return { ...r, top: r.y, left: r.x, right: r.x + r.width, bottom: r.y + r.height, toJSON: () => r } as DOMRect;
            });
        let wrapper: VueWrapper | undefined;
        try {
            wrapper = mountDialog({}, { origin: new DOMRect(40, 60, 128, 40) });
            await nextTick();
            await nextTick();
            const plate = findDialog()!;
            expect(plate.style.opacity).toBe("0");
            expect(plate.style.transform).toBe("none");
            // The body renders: the plate takes its size, and its observer reports it.
            rest = { x: 464, y: 250, width: 512, height: 400 };
            const entry = {
                target: plate,
                contentRect: new DOMRect(464, 250, 512, 400),
                borderBoxSize: [{ inlineSize: 512, blockSize: 400 }],
            } as unknown as ResizeObserverEntry;
            for (const callback of observers) callback([entry], {} as ResizeObserver);
            await nextTick();
            expect(plate.style.transform).toBe("translate(-616px, -370px) scale(0.25, 0.1)");
        } finally {
            wrapper?.unmount();
            spy.mockRestore();
            vi.unstubAllGlobals();
        }
    });

    it("holds a plate laid out late at its opener, and grows it from there once it has a box", async () => {
        // Frames run by hand at 30 Hz: the plate has no box for `late` ms, then its body lays
        // out. Until then nothing moves, so the first frame with a box is the opener's, at
        // opacity 0, and the next is one 30 Hz frame of the spring from there.
        let now = 1000;
        let queue: FrameRequestCallback[] = [];
        const request = (cb: FrameRequestCallback): number => queue.push(cb);
        const frame = () => {
            now += 1000 / 30;
            const run = queue;
            queue = [];
            for (const cb of run) cb(now);
        };
        const observers: ResizeObserverCallback[] = [];
        let rest = { x: 720, y: 450, width: 0, height: 0 };
        let wrapper: VueWrapper | undefined;
        const spy = vi
            .spyOn(HTMLElement.prototype, "getBoundingClientRect")
            .mockImplementation(function (this: HTMLElement) {
                const r = this.matches('[data-slot="dialog-content"]') ? rest : { x: 0, y: 0, width: 0, height: 0 };
                return { ...r, top: r.y, left: r.x, right: r.x + r.width, bottom: r.y + r.height, toJSON: () => r } as DOMRect;
            });
        vi.spyOn(performance, "now").mockImplementation(() => now);
        vi.stubGlobal("requestAnimationFrame", request);
        vi.stubGlobal(
            "ResizeObserver",
            class {
                constructor(callback: ResizeObserverCallback) {
                    observers.push(callback);
                }
                observe() {}
                unobserve() {}
                disconnect() {}
            },
        );
        try {
            for (const late of [300, 1200]) {
                for (const openedLater of [false, true]) {
                    rest = { x: 720, y: 450, width: 0, height: 0 };
                    observers.length = 0;
                    queue = [];
                    const open = ref(!openedLater);
                    wrapper = mount(
                        defineComponent({
                            setup: () => () =>
                                h(Dialog, { open: open.value, origin: new DOMRect(40, 60, 128, 40) }, () => [
                                    h(DialogContent, { class: "test-dialog" }, () => [
                                        h(DialogTitle, { class: "sr-only" }, () => "Test dialog"),
                                        h(DialogDescription, { class: "sr-only" }, () => "Late body."),
                                    ]),
                                ]),
                        }),
                        { attachTo: document.body, global: { stubs: { teleport: false } } },
                    );
                    await nextTick();
                    if (openedLater) {
                        open.value = true;
                        await nextTick();
                    }
                    await nextTick();
                    const plate = findDialog()!;
                    for (let t = 0; t < late; t += 1000 / 30) {
                        frame();
                        await nextTick();
                        expect(plate.style.opacity).toBe("0");
                    }
                    rest = { x: 464, y: 250, width: 512, height: 400 };
                    const entry = {
                        target: plate,
                        contentRect: new DOMRect(464, 250, 512, 400),
                        borderBoxSize: [{ inlineSize: 512, blockSize: 400 }],
                    } as unknown as ResizeObserverEntry;
                    for (const callback of observers) callback([entry], {} as ResizeObserver);
                    await nextTick();
                    await nextTick();
                    expect(plate.style.transform).toBe("translate(-616px, -370px) scale(0.25, 0.1)");
                    expect(plate.style.opacity).toBe("0");
                    frame();
                    await nextTick();
                    const first = Number(plate.style.opacity);
                    expect(first).toBeGreaterThan(0);
                    expect(first).toBeLessThan(0.25);
                    for (let i = 0; i < 60; i++) {
                        frame();
                        await nextTick();
                    }
                    expect(Number(plate.style.opacity)).toBeCloseTo(1, 2);
                    wrapper.unmount();
                    wrapper = undefined;
                }
            }
        } finally {
            wrapper?.unmount();
            spy.mockRestore();
            vi.restoreAllMocks();
            vi.unstubAllGlobals();
        }
    });

    it("writes no spring style at all when motion is off", async () => {
        const wrapper = mountDialog({ motion: "off" });
        await nextTick();
        await nextTick();
        const portal = findDialog();
        expect(portal).not.toBeNull();
        expect(portal!.style.opacity).toBeFalsy();
        expect(portal!.style.transform).toBeFalsy();
        wrapper.unmount();
    });
});

describe("DialogContent — while a plate waits for its body", () => {
    // Frames run by hand at 30 Hz, and the row's exit clock is 250 ms on a linear curve. The
    // plate has no box until the test gives it one through its ResizeObserver.
    const NONE = { x: 720, y: 450, width: 0, height: 0 };
    const BOX = { x: 464, y: 250, width: 512, height: 400 };
    const OPENER = "translate(-616px, -370px) scale(0.25, 0.1)";
    let now = 1000;
    let queue = new Map<number, FrameRequestCallback>();
    let id = 0;
    let rest = NONE;
    // An element opener, read at OPENER_BOX while it is on the page.
    const OPENER_BOX = { x: 40, y: 60, width: 128, height: 40 };
    let opener: Element | null = null;
    const observers: ResizeObserverCallback[] = [];
    let wrapper: VueWrapper | undefined;
    const frame = async () => {
        now += 1000 / 30;
        const run = [...queue.values()];
        queue = new Map();
        for (const cb of run) cb(now);
        await nextTick();
    };
    const plate = () => findDialog();
    const scrim = () => document.querySelector(".bg-overlay-scrim") as HTMLElement | null;
    const scrimAt = () => Number(scrim()?.style.opacity ?? NaN);
    async function lay(box: typeof BOX) {
        rest = box;
        const entry = {
            target: plate(),
            contentRect: new DOMRect(box.x, box.y, box.width, box.height),
            borderBoxSize: [{ inlineSize: box.width, blockSize: box.height }],
        } as unknown as ResizeObserverEntry;
        for (const callback of observers) callback([entry], {} as ResizeObserver);
        await nextTick();
        await nextTick();
    }
    async function openLate(origin: Element | DOMRect = new DOMRect(40, 60, 128, 40)): Promise<Ref<boolean>> {
        const open = ref(false);
        wrapper = mount(
            defineComponent({
                setup: () => () =>
                    h(Dialog, { open: open.value, origin }, () => [
                        h(DialogContent, { class: "test-dialog" }, () => [
                            h(DialogTitle, { class: "sr-only" }, () => "Test dialog"),
                            h(DialogDescription, { class: "sr-only" }, () => "Late body."),
                        ]),
                    ]),
            }),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        await nextTick();
        open.value = true;
        await nextTick();
        await nextTick();
        return open;
    }

    beforeEach(() => {
        now = 1000;
        queue = new Map();
        rest = NONE;
        opener = null;
        observers.length = 0;
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            const r = this.matches('[data-slot="dialog-content"]')
                ? rest
                : this === opener
                  ? OPENER_BOX
                  : { x: 0, y: 0, width: 0, height: 0 };
            return { ...r, top: r.y, left: r.x, right: r.x + r.width, bottom: r.y + r.height, toJSON: () => r } as DOMRect;
        });
        vi.spyOn(performance, "now").mockImplementation(() => now);
        vi.spyOn(exitClockModule, "readExitClock").mockReturnValue({ ms: 250, ease: (k) => k });
        vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
            queue.set(++id, cb);
            return id;
        });
        vi.stubGlobal("cancelAnimationFrame", (n: number) => queue.delete(n));
        vi.stubGlobal(
            "ResizeObserver",
            class {
                constructor(callback: ResizeObserverCallback) {
                    observers.push(callback);
                }
                observe() {}
                unobserve() {}
                disconnect() {}
            },
        );
    });
    afterEach(() => {
        wrapper?.unmount();
        wrapper = undefined;
        opener?.remove();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it("brings the scrim in from the open while the plate waits, and keeps it as the plate grows", async () => {
        await openLate();
        const seen: number[] = [];
        for (let i = 0; i < 9; i++) {
            await frame();
            expect(plate()!.style.opacity).toBe("0");
            seen.push(scrimAt());
        }
        expect(seen[0]).toBeGreaterThan(0);
        expect(seen[0]).toBeLessThan(0.2);
        for (let i = 1; i < seen.length; i++) expect(seen[i]).toBeGreaterThan(seen[i - 1] - 1e-9);
        expect(seen.at(-1)).toBe(1);

        await lay(BOX);
        expect(plate()!.style.transform).toBe(OPENER);
        expect(plate()!.style.opacity).toBe("0");
        // The scrim stays in. Once the plate has grown past it, it reads the plate's position,
        // whose second ring goes about 0.2 % of the way back out, as on any grown plate.
        for (let i = 0; i < 60; i++) {
            await frame();
            expect(scrimAt()).toBeGreaterThan(0.995);
        }
        expect(Number(plate()!.style.opacity)).toBeCloseTo(1, 2);
    });

    it("keeps the scrim coming in on its own clock when the body lands in mid-fade", async () => {
        await openLate();
        const seen: number[] = [];
        for (let i = 0; i < 3; i++) {
            await frame();
            seen.push(scrimAt());
        }
        expect(seen.at(-1)).toBeGreaterThan(0.3);
        expect(seen.at(-1)).toBeLessThan(0.7);

        await lay(BOX);
        expect(plate()!.style.transform).toBe(OPENER);
        // The plate grows beneath the scrim while the scrim runs on: it rises on every frame
        // until it is in, eight frames (250 ms) after the open as if the body had never been
        // late, and it never stops or falls.
        for (let i = 3; i < 12; i++) {
            await frame();
            const at = scrimAt();
            if (seen.at(-1)! < 1) expect(at).toBeGreaterThan(seen.at(-1)!);
            else expect(at).toBeGreaterThan(0.995);
            seen.push(at);
        }
        expect(seen[7]).toBe(1);
        expect(Number(plate()!.style.opacity)).toBeGreaterThan(0);
    });

    /** Opens the dialog again in mid-close: the scrim rises on every frame until it is in. */
    async function reopenRises(open: Ref<boolean>): Promise<void> {
        const before = scrimAt();
        expect(before).toBeGreaterThan(0.2);
        expect(before).toBeLessThan(0.8);
        open.value = true;
        await nextTick();
        await nextTick();
        let last = scrimAt();
        for (let i = 0; i < 12; i++) {
            await frame();
            const at = scrimAt();
            if (last < 0.99) expect(at).toBeGreaterThan(last);
            else expect(at).toBeGreaterThan(0.99);
            last = at;
        }
        expect(last).toBeGreaterThan(0.995);
    }

    it("keeps the scrim coming in on its own clock when the dialog opens again while it closes a plate that grew under it", async () => {
        // The body lands in mid-fade; the dialog closes a frame later, the scrim still ahead
        // of the plate, and opens again two frames into the close.
        const open = await openLate();
        for (let i = 0; i < 3; i++) await frame();
        await lay(BOX);
        await frame();
        open.value = false;
        await nextTick();
        for (let i = 0; i < 2; i++) await frame();
        await reopenRises(open);
    });

    it("keeps the scrim coming in on its own clock when the dialog opens again after a close while it waited", async () => {
        // The dialog closes while its plate waits, its body lands during the close, and it
        // opens again before the close ends.
        const open = await openLate();
        for (let i = 0; i < 4; i++) await frame();
        open.value = false;
        await nextTick();
        for (let i = 0; i < 2; i++) await frame();
        await lay(BOX);
        await frame();
        await reopenRises(open);
    });

    it("fades the scrim out on the exit clock when the dialog closes before its body, and never shows the plate", async () => {
        const open = await openLate();
        for (let i = 0; i < 4; i++) await frame();
        const before = scrimAt();
        expect(before).toBeGreaterThan(0.4);
        expect(before).toBeLessThan(0.6);

        open.value = false;
        await nextTick();
        const seen = [before];
        for (let i = 0; i < 12 && scrim(); i++) {
            await frame();
            if (plate()) expect(plate()!.style.opacity).toBe("0");
            if (scrim()) seen.push(scrimAt());
        }
        for (let i = 1; i < seen.length; i++) expect(seen[i]).toBeLessThanOrEqual(seen[i - 1]);
        expect(seen.at(-1)).toBeLessThan(0.15);
        expect(scrim()).toBeNull();
        expect(plate()).toBeNull();
    });

    it("holds again at its opener when its body goes, and grows from there when it comes back", async () => {
        await openLate();
        await lay(BOX);
        for (let i = 0; i < 60; i++) await frame();
        expect(Number(plate()!.style.opacity)).toBeCloseTo(1, 2);

        await lay(NONE);
        for (let i = 0; i < 5; i++) {
            await frame();
            expect(plate()!.style.opacity).toBe("0");
            expect(plate()!.style.transform).toBe("none");
            expect(scrimAt()).toBe(1);
        }

        await lay(BOX);
        expect(plate()!.style.transform).toBe(OPENER);
        expect(plate()!.style.opacity).toBe("0");
        await frame();
        expect(Number(plate()!.style.opacity)).toBeGreaterThan(0);
        expect(Number(plate()!.style.opacity)).toBeLessThan(0.25);
        expect(scrimAt()).toBe(1);
    });

    it("grows from the open's rect on the row that rect gives when its opener leaves the page while the plate waits", async () => {
        const spy = vi.spyOn(springMountModule, "useSpringMount");
        const button = document.createElement("button");
        document.body.appendChild(button);
        opener = button;
        await openLate(button);
        await frame();
        // A menu item whose menu closes: the opener leaves before the body lands.
        button.remove();
        await lay(BOX);
        // The frame grows the plate from the rect read at the open, and the entrance rides the
        // row that rect and the box give (the box fills jsdom's 1,024 × 768 room), not the
        // in-place row an opener with no rect gives.
        expect(plate()!.style.transform).toBe(OPENER);
        expect(toValue(spy.mock.calls.at(-1)![0].preset)).toBe("bloom");
    });
});
