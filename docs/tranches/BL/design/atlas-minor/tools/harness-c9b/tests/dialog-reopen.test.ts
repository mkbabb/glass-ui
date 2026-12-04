// The critic's Dialog cells (round 9, second round): the reopen in mid-close of a plate that
// waited for its body, under reduced motion (the build's Dialog-level reopen tests run without
// it), and a second close and reopen before the first reopen's lead is taken back. The harness is
// the build's "while a plate waits for its body": 30 Hz frames run by hand, the row's exit clock
// 250 ms on a linear curve, the plate given a box through its ResizeObserver.
import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref, type Ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";
import * as exitClockModule from "@glass/composables/motion/spring/exitClock";

const NONE = { x: 720, y: 450, width: 0, height: 0 };
const BOX = { x: 464, y: 250, width: 512, height: 400 };
let now = 1000;
let queue = new Map<number, FrameRequestCallback>();
let id = 0;
let rest = NONE;
const observers: ResizeObserverCallback[] = [];
let wrapper: VueWrapper | undefined;
const frame = async () => {
    now += 1000 / 30;
    const run = [...queue.values()];
    queue = new Map();
    for (const cb of run) cb(now);
    await nextTick();
};
const plate = () => document.querySelector(".test-dialog") as HTMLElement | null;
const scrimAt = () => Number((document.querySelector(".bg-overlay-scrim") as HTMLElement | null)?.style.opacity ?? NaN);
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
async function openLate(): Promise<Ref<boolean>> {
    const open = ref(false);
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
    open.value = true;
    await nextTick();
    await nextTick();
    return open;
}
/** Opens again and reads the scrim on each frame until it is in: it rises on every frame. */
async function reopenRises(open: Ref<boolean>, frames = 12): Promise<number[]> {
    const before = scrimAt();
    open.value = true;
    await nextTick();
    await nextTick();
    // No jump at the reopen itself.
    expect(Math.abs(scrimAt() - before)).toBeLessThan(1e-9);
    const seen = [scrimAt()];
    for (let i = 0; i < frames; i++) {
        await frame();
        const at = scrimAt();
        if (seen.at(-1)! < 0.99) expect(at).toBeGreaterThan(seen.at(-1)!);
        else expect(at).toBeGreaterThan(0.99);
        seen.push(at);
    }
    return seen;
}

function reduce() {
    const mql = {
        matches: true,
        media: "(prefers-reduced-motion: reduce)",
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(() => true),
    } as unknown as MediaQueryList;
    vi.stubGlobal("matchMedia", vi.fn(() => mql));
}

beforeEach(() => {
    now = 1000;
    queue = new Map();
    rest = NONE;
    observers.length = 0;
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
        const r = this.matches('[data-slot="dialog-content"]') ? rest : { x: 0, y: 0, width: 0, height: 0 };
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
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("the critic's Dialog reopen cells", () => {
    it("under reduced motion: a reopen in mid-close of a plate that grew under the scrim", async () => {
        reduce();
        const open = await openLate();
        for (let i = 0; i < 3; i++) await frame();
        await lay(BOX);
        await frame();
        open.value = false;
        await nextTick();
        for (let i = 0; i < 2; i++) await frame();
        const seen = await reopenRises(open);
        expect(seen.at(-1)).toBeGreaterThan(0.995);
    });

    it("under reduced motion: a reopen after a close while the plate waited, its body landing in the close", async () => {
        reduce();
        const open = await openLate();
        for (let i = 0; i < 4; i++) await frame();
        open.value = false;
        await nextTick();
        for (let i = 0; i < 2; i++) await frame();
        await lay(BOX);
        await frame();
        const seen = await reopenRises(open);
        expect(seen.at(-1)).toBeGreaterThan(0.995);
    });

    it("a second close and reopen before the first reopen's scrim is taken back", async () => {
        const open = await openLate();
        for (let i = 0; i < 3; i++) await frame();
        await lay(BOX);
        await frame();
        open.value = false;
        await nextTick();
        for (let i = 0; i < 2; i++) await frame();
        await reopenRises(open, 2);
        open.value = false;
        await nextTick();
        for (let i = 0; i < 2; i++) await frame();
        const seen = await reopenRises(open);
        expect(seen.at(-1)).toBeGreaterThan(0.995);
    });
});
