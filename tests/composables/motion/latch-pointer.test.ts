// The pointer while a latched unit is out: the stylesheet takes it from every box of the unit
// (its own `::before` and `::after` and its descendants'), and a unit a site keeps live with
// `pointer-events` of its own is marked by `v-latch`, so each of its parts keeps its own.
import { readFileSync } from "node:fs";
import { effectScope } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TestIntersectionObserver } from "../../setup";
import { useScrollLatch } from "@glass/composables/motion/scroll/useScrollLatch";
import { vLatch } from "@glass/composables/motion/scroll/vLatch";

const css = readFileSync("src/styles/scroll-choreography.css", "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ");

function entry(target: Element, top: number, height: number) {
    const shown = Math.max(0, Math.min(top + height, 800) - Math.max(top, 56));
    return {
        target,
        isIntersecting: shown > 0,
        intersectionRatio: shown / height,
        boundingClientRect: { top, bottom: top + height } as DOMRectReadOnly,
        rootBounds: { top: 56, bottom: 800 } as DOMRectReadOnly,
    } as IntersectionObserverEntry;
}
function deliver(observer: TestIntersectionObserver, entries: IntersectionObserverEntry[]): void {
    (observer as unknown as { callback: IntersectionObserverCallback }).callback(entries, observer as unknown as IntersectionObserver);
}
const frame = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => r()));

describe("the pointer while a latched unit is out", () => {
    afterEach(() => {
        document.body.innerHTML = "";
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it("is taken from every box of an out unit that is not live, its pseudo-elements included", () => {
        const rule = css.match(/([^{}]*)\{ pointer-events: inherit !important; \}/)?.[1] ?? "";
        const selectors = rule.split(",").map((s) => s.trim());
        expect(selectors).toEqual([
            '[data-latch="out"]:not([data-latch-live]) *',
            '[data-latch="out"]:not([data-latch-live]) *::before',
            '[data-latch="out"]:not([data-latch-live]) *::after',
            '[data-latch="out"]:not([data-latch-live])::before',
            '[data-latch="out"]:not([data-latch-live])::after',
        ]);
    });

    it("marks a unit out that still takes the pointer live, and only that one", async () => {
        vi.stubGlobal("matchMedia", (q: string) => ({ matches: true, media: q, addEventListener() {}, removeEventListener() {} }));
        const root = document.body.appendChild(document.createElement("section"));
        const live = root.appendChild(document.createElement("article"));
        const plain = root.appendChild(document.createElement("article"));
        const real = window.getComputedStyle.bind(window);
        vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element, pseudo?: string | null) => {
            const cs = real(el, pseudo);
            const tokens: Record<string, string> = { "--exit-curve": "ease", "--spring-present": "ease", "--motion-tempo": "1" };
            return new Proxy(cs, {
                get(target, key) {
                    if (key === "pointerEvents") return el === live ? "auto" : "none";
                    // happy-dom resolves neither; the hidden state's values stand in.
                    if (key === "translate") return "none";
                    if (key === "opacity") return "0";
                    if (key === "getPropertyValue") return (name: string) => tokens[name] ?? target.getPropertyValue(name);
                    const v = Reflect.get(target, key);
                    return typeof v === "function" ? v.bind(target) : v;
                },
            });
        });
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        for (const el of [live, plain]) vLatch.mounted!(el, { value: "rise" } as never, null as never, null as never);
        await Promise.resolve();
        const [edge] = TestIntersectionObserver.instances.slice(before);
        // In view, then wholly past the foot: out.
        deliver(edge!, [entry(live, 300, 200), entry(plain, 300, 200)]);
        await frame();
        await Promise.resolve();
        deliver(edge!, [entry(live, 900, 200), entry(plain, 900, 200)]);
        await frame();
        await Promise.resolve();
        expect([live.dataset.latch, plain.dataset.latch]).toEqual(["out", "out"]);
        expect(live.hasAttribute("data-latch-live")).toBe(true);
        expect(plain.hasAttribute("data-latch-live")).toBe(false);
        // In again: the mark goes.
        deliver(edge!, [entry(live, 300, 200)]);
        await frame();
        await Promise.resolve();
        expect(live.dataset.latch).toBe("in");
        expect(live.hasAttribute("data-latch-live")).toBe(false);
        for (const el of [live, plain]) vLatch.beforeUnmount!(el, {} as never, null as never, null as never);
        scope.stop();
    });
});
