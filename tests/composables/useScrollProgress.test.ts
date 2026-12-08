// useScrollProgress on a scroller: the element's own scroll as 0..1, read on its scroll
// and on a change of its size or its content's, from the published motion-core entry.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref, type Ref } from "vue";
import { mount } from "@vue/test-utils";
import { useScrollProgress } from "@glass/composables/motion/core";

let sizeCallbacks: (() => void)[] = [];
let observed = new Set<Element>();
let frames: FrameRequestCallback[] = [];
const frame = () => frames.splice(0).forEach((cb) => cb(0));
class FakeRO {
    constructor(private cb: () => void) {
        sizeCallbacks.push(cb);
    }
    observe(el: Element) {
        observed.add(el);
    }
    unobserve(el: Element) {
        observed.delete(el);
    }
    disconnect() {
        sizeCallbacks = sizeCallbacks.filter((c) => c !== this.cb);
    }
}

beforeEach(() => {
    sizeCallbacks = [];
    observed = new Set();
    vi.stubGlobal("ResizeObserver", FakeRO);
    frames = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => frames.push(cb));
});
afterEach(() => vi.unstubAllGlobals());

function scroller(height: number, client: number): HTMLElement {
    const el = document.createElement("div");
    el.appendChild(document.createElement("div"));
    let h_ = height;
    Object.defineProperty(el, "scrollHeight", { get: () => h_, configurable: true });
    Object.defineProperty(el, "clientHeight", { get: () => client, configurable: true });
    Object.assign(el, { grow: (n: number) => (h_ = n) });
    document.body.appendChild(el);
    return el;
}

function host(el: Ref<HTMLElement | null>, enabled?: Ref<boolean>) {
    let progress!: Ref<number>;
    const w = mount(
        defineComponent({
            setup() {
                progress = useScrollProgress({ scroller: el, enabled });
                return () => h("i");
            },
        }),
    );
    return { w, progress: () => progress.value };
}

describe("useScrollProgress({ scroller })", () => {
    it("reads the scroller's own scroll as 0..1, on each scroll", async () => {
        const el = scroller(1000, 400);
        const { w, progress } = host(ref(el));
        await nextTick();
        expect(progress()).toBe(0);
        el.scrollTop = 300;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scroll"));
        expect(progress()).toBe(0);
        frame();
        expect(progress()).toBe(0.5);
        el.scrollTop = 600;
        el.dispatchEvent(new Event("scroll"));
        frame();
        expect(progress()).toBe(1);
        w.unmount();
    });

    it("is 0 while the scroller does not overflow, and re-reads when its content grows", async () => {
        const el = scroller(400, 400) as HTMLElement & { grow(n: number): void };
        const { w, progress } = host(ref(el));
        await nextTick();
        expect(progress()).toBe(0);
        el.scrollTop = 150;
        el.grow(700);
        sizeCallbacks.forEach((cb) => cb());
        frame();
        expect(progress()).toBe(0.5);
        w.unmount();
    });

    it("observes a child appended after it attached, and re-reads on the append", async () => {
        const el = scroller(1000, 400) as HTMLElement & { grow(n: number): void };
        const { w, progress } = host(ref(el));
        await nextTick();
        el.scrollTop = 600;
        el.dispatchEvent(new Event("scroll"));
        frame();
        expect(progress()).toBe(1);
        // A row lands at the column's end: the extent grows with no scroll.
        const row = document.createElement("div");
        el.grow(1600);
        el.appendChild(row);
        await new Promise((r) => setTimeout(r, 0));
        expect(observed.has(row)).toBe(true);
        frame();
        expect(progress()).toBe(0.5);
        el.removeChild(row);
        await new Promise((r) => setTimeout(r, 0));
        expect(observed.has(row)).toBe(false);
        w.unmount();
    });

    it("leaves no listener after unmount, and attaches only while enabled", async () => {
        const el = scroller(1000, 400);
        const add = vi.spyOn(el, "addEventListener");
        const remove = vi.spyOn(el, "removeEventListener");
        const enabled = ref(false);
        const { w, progress } = host(ref(el), enabled);
        await nextTick();
        expect(add).not.toHaveBeenCalled();
        enabled.value = true;
        await nextTick();
        expect(add).toHaveBeenCalledTimes(1);
        el.scrollTop = 150;
        el.dispatchEvent(new Event("scroll"));
        frame();
        expect(progress()).toBe(0.25);
        w.unmount();
        expect(remove).toHaveBeenCalledTimes(1);
        expect(sizeCallbacks).toHaveLength(0);
    });
});
