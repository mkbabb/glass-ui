// The critic's attack (round 1): a ref passed inside v-latch's binding, then a re-render of
// the host. Copied into the tree's tests/ to run.
import { computed, defineComponent, effectScope, h, nextTick, ref, withDirectives } from "vue";
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TestIntersectionObserver } from "../../setup";
import { useScrollLatch } from "@glass/composables/motion/scroll/useScrollLatch";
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

describe("critic: a ref inside v-latch's binding, and a re-render of its host", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("leaves the site's ref a boolean, and keeps holding the unit", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        // A figure's registration object, as atlas's FigureLatch is: `held` is a ref inside it,
        // so the template does not unwrap it.
        const pinned = ref(true);
        const latch = { held: pinned };
        const tick = ref(0);
        const scope = effectScope();
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        const before = TestIntersectionObserver.instances.length;
        const Host = defineComponent(() => () => withDirectives(h("figure", { id: "fig", "data-tick": tick.value }), [[vLatch, { kind: "fade", held: latch.held }]]));
        const w = mount(Host, { attachTo: root });
        await Promise.resolve();
        await Promise.resolve();
        const card = root.querySelector("#fig")!;
        const edge = TestIntersectionObserver.instances.slice(before)[0]!;
        deliver(edge, [entry(card, 300, 200, edge)]);
        await settle();
        // Any re-render of the host: the directive's `updated` runs.
        tick.value++;
        await settle();
        expect(typeof pinned.value).toBe("boolean");
        expect(pinned.value).toBe(true);
        deliver(edge, [entry(card, 900, 200, edge)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("in");
        w.unmount();
        scope.stop();
    });

    it("writes nothing into a computed hold on a re-render", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const open = ref(true);
        const held = computed(() => open.value);
        const tick = ref(0);
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const scope = effectScope();
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        const Host = defineComponent(() => () => withDirectives(h("figure", { "data-tick": tick.value }), [[vLatch, { held }]]));
        const w = mount(Host, { attachTo: root });
        await Promise.resolve();
        tick.value++;
        await settle();
        const readonly = warn.mock.calls.filter((c) => String(c[0]).includes("readonly"));
        warn.mockRestore();
        expect(readonly).toEqual([]);
        w.unmount();
        scope.stop();
    });
});
