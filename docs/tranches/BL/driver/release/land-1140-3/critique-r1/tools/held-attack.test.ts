// The critic's attacks on the latch's hold (round 1). Copied into the tree's tests/ to run.
import { defineComponent, effectScope, h, nextTick, ref, withDirectives } from "vue";
import { mount } from "@vue/test-utils";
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
const settle = async () => {
    await frame();
    await Promise.resolve();
    await nextTick();
};

describe("critic: the hold", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("follows the unit to a new root, and the old root no longer hears it", async () => {
        const a = document.body.appendChild(document.createElement("section"));
        const b = document.body.appendChild(document.createElement("section"));
        const card = a.appendChild(document.createElement("article"));
        const root = ref<Element | null>(a);
        const pinned = ref(true);
        const seen: ScrollLatchFlip[] = [];
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => useScrollLatch({ root, inset: 56 }).observe(card, (f) => seen.push(f), { held: pinned }));
        const [edgeA] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeA!, [entry(card, 300, 200, edgeA!)]);
        await frame();
        const mid = TestIntersectionObserver.instances.length;
        root.value = b;
        const [edgeB] = TestIntersectionObserver.instances.slice(mid);
        expect(edgeB).toBeDefined();
        deliver(edgeB!, [entry(card, 300, 200, edgeB!)]);
        await frame();
        edgeA!.observe.mockClear();
        edgeB!.observe.mockClear();
        pinned.value = false;
        await nextTick();
        expect(edgeA!.observe).not.toHaveBeenCalled();
        expect(edgeB!.observe).toHaveBeenCalledWith(card);
        scope.stop();
    });

    it("on one element with a second, unheld unit: a release while wholly out sends out only the held one", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const card = root.appendChild(document.createElement("figure"));
        const pinned = ref(true);
        const heldSeen: ScrollLatchFlip[] = [];
        const freeSeen: ScrollLatchFlip[] = [];
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => {
            const latch = useScrollLatch({ root, inset: 56 });
            latch.observe(card, (f) => heldSeen.push(f), { held: pinned });
            latch.observe(card, (f) => freeSeen.push(f));
        });
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(card, 300, 200, edgeObserver!)]);
        await frame();
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        expect(heldSeen.map((f) => f.state)).toEqual(["in"]);
        expect(freeSeen.map((f) => f.state)).toEqual(["in", "out"]);
        pinned.value = false;
        await nextTick();
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        expect(heldSeen.map((f) => f.state)).toEqual(["in", "out"]);
        expect(freeSeen.map((f) => f.state)).toEqual(["in", "out"]);
        scope.stop();
    });

    it("hears a ref passed inside v-latch's binding with no re-render of the host", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const pinned = ref(true);
        const binding = { kind: "fade" as const, held: pinned };
        let renders = 0;
        const scope = effectScope();
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        const before = TestIntersectionObserver.instances.length;
        const Host = defineComponent(() => () => {
            renders++;
            return withDirectives(h("figure", { id: "fig" }), [[vLatch, binding]]);
        });
        const w = mount(Host, { attachTo: root });
        await Promise.resolve();
        await Promise.resolve();
        const card = root.querySelector("#fig")!;
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        const edgeAll = edgeObserver ?? TestIntersectionObserver.instances.find((o) => o.observe.mock.calls.some(([el]) => el === card))!;
        deliver(edgeAll, [entry(card, 300, 200, edgeAll)]);
        await settle();
        deliver(edgeAll, [entry(card, 900, 200, edgeAll)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("in");
        edgeAll.observe.mockClear();
        pinned.value = false;
        await nextTick();
        expect(renders).toBe(1);
        expect(edgeAll.observe).toHaveBeenCalledWith(card);
        deliver(edgeAll, [entry(card, 900, 200, edgeAll)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("out");
        w.unmount();
        scope.stop();
    });

    it("a template boolean that flips through a re-render is heard (string binding to object and back)", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const pinned = ref<boolean | null>(null);
        const scope = effectScope();
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        const before = TestIntersectionObserver.instances.length;
        const Host = defineComponent(() => () =>
            withDirectives(h("figure", { id: "fig", "data-p": String(pinned.value) }), [[vLatch, pinned.value === null ? "fade" : { kind: "fade", held: pinned.value }]]),
        );
        const w = mount(Host, { attachTo: root });
        await Promise.resolve();
        await Promise.resolve();
        const card = root.querySelector("#fig")!;
        const edgeObserver = TestIntersectionObserver.instances.slice(before).find((o) => o.observe.mock.calls.some(([el]) => el === card)) ?? TestIntersectionObserver.instances.find((o) => o.observe.mock.calls.some(([el]) => el === card))!;
        deliver(edgeObserver, [entry(card, 300, 200, edgeObserver)]);
        await settle();
        pinned.value = true;
        await settle();
        deliver(edgeObserver, [entry(card, 900, 200, edgeObserver)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("in");
        pinned.value = null; // back to the plain string: the hold is gone
        await settle();
        deliver(edgeObserver, [entry(card, 900, 200, edgeObserver)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("out");
        w.unmount();
        scope.stop();
    });

    it("released while straddling the bar, stays in", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const card = root.appendChild(document.createElement("article"));
        const pinned = ref(true);
        const seen: ScrollLatchFlip[] = [];
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => useScrollLatch({ root, inset: 56 }).observe(card, (f) => seen.push(f), { held: pinned }));
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(card, 300, 200, edgeObserver!)]);
        await frame();
        deliver(edgeObserver!, [entry(card, -100, 200, edgeObserver!)]);
        await frame();
        pinned.value = false;
        await nextTick();
        deliver(edgeObserver!, [entry(card, -100, 200, edgeObserver!)]);
        await frame();
        expect(seen.map((f) => f.state)).toEqual(["in"]);
        scope.stop();
    });

    it("a hold whose stop is called outside any scope is no longer heard", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const card = root.appendChild(document.createElement("article"));
        const pinned = ref(true);
        const scope = effectScope();
        let latch!: ReturnType<typeof useScrollLatch>;
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => (latch = useScrollLatch({ root, inset: 56 })));
        const stop = latch.observe(card, () => {}, { held: () => pinned.value });
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(card, 300, 200, edgeObserver!)]);
        await frame();
        stop();
        edgeObserver!.observe.mockClear();
        pinned.value = false;
        await nextTick();
        expect(edgeObserver!.observe).not.toHaveBeenCalled();
        scope.stop();
    });
});
