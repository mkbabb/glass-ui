// Critic round 9: the scrim's lead when a dialog that waited for its body is closed while the lead
// is still ahead of the plate, and opened again before the close ends. Same harness as the row's
// "while a plate waits for its body" block: 30 Hz frames by hand, a 250 ms linear exit clock.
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
const scrim = () => document.querySelector(".bg-overlay-scrim") as HTMLElement | null;
const scrimAt = () => Number(scrim()?.style.opacity ?? NaN);
const plateAt = () => Number(plate()?.style.opacity ?? NaN);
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

/** The longest run of frames over which the scrim moves 0.002 or less between 0.03 and 0.97. */
function longestStop(seen: number[]): number {
    let best = 0, run = 0;
    for (let i = 1; i < seen.length; i++) {
        const still = Math.abs(seen[i] - seen[i - 1]) <= 0.002 && seen[i - 1] > 0.03 && seen[i - 1] < 0.97;
        run = still ? run + 1 : 0;
        best = Math.max(best, run);
    }
    return best;
}

describe("critic r9: a reopen in mid-close after the lead ran ahead", () => {
    it("body in mid-fade, close one frame after it lands, reopen two frames later: does the scrim stop?", async () => {
        const open = await openLate();
        const trace: Array<[string, number, number]> = [];
        for (let i = 0; i < 3; i++) { await frame(); trace.push(["held", scrimAt(), plateAt()]); }
        await lay(BOX);
        await frame(); trace.push(["grow", scrimAt(), plateAt()]);
        open.value = false; await nextTick();
        for (let i = 0; i < 2; i++) { await frame(); trace.push(["close", scrimAt(), plateAt()]); }
        open.value = true; await nextTick(); await nextTick();
        const reopen: number[] = [scrimAt()];
        for (let i = 0; i < 14; i++) { await frame(); reopen.push(scrimAt()); trace.push(["reopen", scrimAt(), plateAt()]); }
        console.log("TRACE a", JSON.stringify(trace.map(([k, s, p]) => [k, +s.toFixed(3), +p.toFixed(3)])));
        console.log("STOP a", longestStop(reopen));
        expect(longestStop(reopen)).toBe(0);
    });

    it("closed while held, the body lands during the close, reopened: does the scrim stop?", async () => {
        const open = await openLate();
        const trace: Array<[string, number, number]> = [];
        for (let i = 0; i < 4; i++) { await frame(); trace.push(["held", scrimAt(), plateAt()]); }
        open.value = false; await nextTick();
        for (let i = 0; i < 2; i++) { await frame(); trace.push(["close", scrimAt(), plateAt()]); }
        await lay(BOX);
        await frame(); trace.push(["close+body", scrimAt(), plateAt()]);
        open.value = true; await nextTick(); await nextTick();
        const reopen: number[] = [scrimAt()];
        for (let i = 0; i < 14; i++) { await frame(); reopen.push(scrimAt()); trace.push(["reopen", scrimAt(), plateAt()]); }
        console.log("TRACE b", JSON.stringify(trace.map(([k, s, p]) => [k, +s.toFixed(3), +p.toFixed(3)])));
        console.log("STOP b", longestStop(reopen));
        expect(longestStop(reopen)).toBe(0);
    });

    it("control: the same reopen in mid-close with the body there from the open", async () => {
        const open = await openLate();
        await lay(BOX);
        for (let i = 0; i < 20; i++) await frame();
        open.value = false; await nextTick();
        for (let i = 0; i < 3; i++) await frame();
        open.value = true; await nextTick(); await nextTick();
        const reopen: number[] = [scrimAt()];
        for (let i = 0; i < 14; i++) { await frame(); reopen.push(scrimAt()); }
        console.log("CONTROL", JSON.stringify(reopen.map((s) => +s.toFixed(3))));
        expect(longestStop(reopen)).toBe(0);
    });
});
