// The pointer while a latched unit is out: the stylesheet takes it from every box of the unit
// (the unit's own, its `::before` and `::after`, and every descendant's), whatever
// `pointer-events` the site gives them, and `v-latch` writes nothing but the state and the edge.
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

    it("is taken from every box of an out unit, with no exception", () => {
        const latch = [...css.matchAll(/([^{}]*\[data-latch[^{}]*)\{([^{}]*)\}/g)].map(([, sel, body]) => ({
            selectors: sel!.split(",").map((s) => s.trim()),
            body: body!.trim(),
        }));
        const pointer = latch.filter((r) => r.body.includes("pointer-events"));
        expect(pointer).toEqual([
            {
                selectors: [
                    '[data-latch="out"]',
                    '[data-latch="out"]::before',
                    '[data-latch="out"]::after',
                    '[data-latch="out"] *',
                    '[data-latch="out"] *::before',
                    '[data-latch="out"] *::after',
                ],
                body: "pointer-events: none !important;",
            },
        ]);
        expect(css).not.toMatch(/data-latch-live|:not\(\[data-latch/);
    });

    it("is hidden in one media, which the README gives a site for its own undrawn rules", () => {
        const media = "screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)";
        expect(css).toContain(`@media ${media} { @layer components.glass { [data-latch="out"] {`);
        expect(readFileSync("src/composables/motion/scroll/vLatch.ts", "utf8")).toContain(`const MOVING = "${media}";`);
        const readme = readFileSync("src/composables/motion/README.md", "utf8");
        expect(readme.replace(/\s+/g, " ")).toContain("The state is written under Reduce Motion, in print and in forced colours too");
        expect(readme).toContain(`@media ${media} {\n      [data-latch="out"]`);
    });

    it("writes only the state and the edge, and reads no style after its writes", async () => {
        vi.stubGlobal("matchMedia", (q: string) => ({ matches: true, media: q, addEventListener() {}, removeEventListener() {} }));
        const root = document.body.appendChild(document.createElement("section"));
        const own = root.appendChild(document.createElement("article"));
        const plain = root.appendChild(document.createElement("article"));
        const real = window.getComputedStyle.bind(window);
        const reads: Element[] = [];
        vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element, pseudo?: string | null) => {
            reads.push(el);
            const cs = real(el, pseudo);
            const tokens: Record<string, string> = { "--exit-curve": "ease", "--spring-present": "ease", "--motion-tempo": "1" };
            return new Proxy(cs, {
                get(target, key) {
                    // A site's own `pointer-events: auto` on one unit.
                    if (key === "pointerEvents") return el === own ? "auto" : "none";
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
        for (const el of [own, plain]) vLatch.mounted!(el, { value: "rise" } as never, null as never, null as never);
        await Promise.resolve();
        const [edge] = TestIntersectionObserver.instances.slice(before);
        // In view, then wholly past the foot: out, with one style read a unit, before the writes.
        deliver(edge!, [entry(own, 300, 200), entry(plain, 300, 200)]);
        await frame();
        await Promise.resolve();
        reads.length = 0;
        deliver(edge!, [entry(own, 900, 200), entry(plain, 900, 200)]);
        await frame();
        await Promise.resolve();
        expect([own.dataset.latch, plain.dataset.latch]).toEqual(["out", "out"]);
        expect(reads.filter((el) => el === own || el === plain)).toEqual([own, plain]);
        for (const el of [own, plain]) expect(el.getAttributeNames().sort()).toEqual(["data-latch", "data-latch-from"]);
        for (const el of [own, plain]) vLatch.beforeUnmount!(el, {} as never, null as never, null as never);
        scope.stop();
    });
});
