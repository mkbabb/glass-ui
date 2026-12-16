// The critic's round-2 unit attacks on the latch. Copied into the critic's tree at
// tests/composables/motion/ and run there; it is not part of any patch.
import { effectScope } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { TestIntersectionObserver } from "../../setup";
import { useScrollLatch, type ScrollLatchFlip } from "@glass/composables/motion/scroll/useScrollLatch";
import { vLatch } from "@glass/composables/motion/scroll/vLatch";

function entry(target: Element, top: number, height: number, observer: TestIntersectionObserver) {
    const margin = String(observer.options?.rootMargin ?? "");
    const isLine = margin.includes("%");
    const rootTop = isLine ? 120 : 56;
    const rootBottom = isLine ? 600 : 800;
    const shown = Math.max(0, Math.min(top + height, rootBottom) - Math.max(top, rootTop));
    return {
        target,
        isIntersecting: shown > 0,
        intersectionRatio: shown / height,
        boundingClientRect: { top, bottom: top + height } as DOMRectReadOnly,
        rootBounds: { top: rootTop, bottom: rootBottom } as DOMRectReadOnly,
    } as IntersectionObserverEntry;
}

function deliver(observer: TestIntersectionObserver, entries: IntersectionObserverEntry[]): void {
    (observer as unknown as { callback: IntersectionObserverCallback }).callback(entries, observer as unknown as IntersectionObserver);
}

const frame = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => r()));
const settle = async (): Promise<void> => {
    await frame();
    await Promise.resolve();
};

describe("one element watched twice: v-latch and a site's own observe", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("a site that watches a latched figure after it is read leaves the figure told", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const fig = root.appendChild(document.createElement("figure"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        vLatch.mounted!(fig, { value: "fade" } as never, null as never, null as never);
        await Promise.resolve();
        const [edge] = TestIntersectionObserver.instances.slice(before);
        deliver(edge!, [entry(fig, 900, 320, edge!)]);
        await settle();
        expect(fig.getAttribute("data-latch")).toBe("out");

        // The figure's marks, run by the site on the same element once its data is in.
        const seen: ScrollLatchFlip[] = [];
        scope.run(() => useScrollLatch().observe(fig, (f) => seen.push(f)));
        deliver(edge!, [entry(fig, 300, 320, edge!)]);
        await settle();
        expect(seen.map((f) => f.state)).toContain("in");
        expect(fig.getAttribute("data-latch")).toBe("in");
        scope.stop();
    });

    it("a figure latched after a site watches it leaves the site told", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const fig = root.appendChild(document.createElement("figure"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        const seen: ScrollLatchFlip[] = [];
        scope.run(() => {
            useScrollLatch({ root, inset: 56 }).observe(fig, (f) => seen.push(f));
        });
        vLatch.mounted!(fig, { value: "fade" } as never, null as never, null as never);
        await Promise.resolve();
        const [edge] = TestIntersectionObserver.instances.slice(before);
        deliver(edge!, [entry(fig, 900, 320, edge!)]);
        await settle();
        deliver(edge!, [entry(fig, 300, 320, edge!)]);
        await settle();
        expect(fig.getAttribute("data-latch")).toBe("in");
        expect(seen.map((f) => f.state)).toEqual(["out", "in"]);
        scope.stop();
    });
});

describe("a site listener that throws", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("leaves the units told on the same frame told", async () => {
        const swallow = (e: ErrorEvent) => e.preventDefault();
        window.addEventListener("error", swallow);
        const root = document.body.appendChild(document.createElement("section"));
        const own = root.appendChild(document.createElement("div"));
        const card = root.appendChild(document.createElement("article"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => {
            useScrollLatch({ root, inset: 56 }).observe(own, (f) => {
                if (!f.first && f.state === "in") throw new Error("a site listener that throws");
            });
        });
        vLatch.mounted!(card, { value: "rise" } as never, null as never, null as never);
        await Promise.resolve();
        const [edge] = TestIntersectionObserver.instances.slice(before);
        deliver(edge!, [entry(own, 900, 200, edge!), entry(card, 900, 200, edge!)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("out");
        try {
            deliver(edge!, [entry(own, 500, 200, edge!), entry(card, 500, 200, edge!)]);
            await settle();
        } catch {
            // the throw itself is the site's
        }
        // Later frames that keep both in view.
        deliver(edge!, [entry(card, 480, 200, edge!)]);
        await settle();
        window.removeEventListener("error", swallow);
        expect(card.getAttribute("data-latch")).toBe("in");
        scope.stop();
    });
});
