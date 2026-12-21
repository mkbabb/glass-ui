// The critic's attacks on v-latch's hold (round 2), through a real host render. Copied into
// the tree's tests/composables/motion/ to run.
import { computed, defineComponent, effectScope, h, nextTick, reactive, ref, withDirectives } from "vue";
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

// A host whose figure carries v-latch with the binding `bind()` gives at each render; `tick`
// renders it again.
function host(bind: () => unknown) {
    const root = document.body.appendChild(document.createElement("section"));
    const tick = ref(0);
    const scope = effectScope();
    scope.run(() => useScrollLatch({ root, inset: 56 }));
    const before = TestIntersectionObserver.instances.length;
    const Host = defineComponent(() => () => withDirectives(h("figure", { id: "fig", "data-tick": tick.value }), [[vLatch, bind()]]));
    const w = mount(Host, { attachTo: root });
    return {
        root,
        tick,
        async start() {
            await Promise.resolve();
            await Promise.resolve();
            const card = root.querySelector("#fig")!;
            const edge = TestIntersectionObserver.instances.slice(before)[0]!;
            deliver(edge, [entry(card, 300, 200, edge)]);
            await settle();
            return { card, edge };
        },
        stop() {
            w.unmount();
            scope.stop();
        },
    };
}

describe("critic round 2: v-latch's hold through a host's renders", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("leaves a writable computed in the binding unwritten: the site's own state stays a boolean", async () => {
        const open = ref(true);
        const held = computed({ get: () => open.value, set: (v) => void (open.value = v as boolean) });
        const latch = { held };
        const t = host(() => ({ kind: "fade", held: latch.held }));
        const { card, edge } = await t.start();
        t.tick.value++;
        await settle();
        t.tick.value++;
        await settle();
        expect(typeof open.value).toBe("boolean");
        expect(open.value).toBe(true);
        deliver(edge, [entry(card, 900, 200, edge)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("in");
        open.value = false;
        await settle();
        deliver(edge, [entry(card, 900, 200, edge)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("out");
        t.stop();
    });

    it("hears a release of a ref the site swaps for another ref at a render", async () => {
        const a = ref(true);
        const b = ref(false);
        // An index, not shallowRef(a): given a ref, shallowRef hands it back.
        const pick = ref(0);
        const reg = { get held() { return [a, b][pick.value]; } };
        const t = host(() => ({ kind: "fade", held: reg.held }));
        const { card, edge } = await t.start();
        deliver(edge, [entry(card, 900, 200, edge)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("in");
        pick.value = 1;
        await settle();
        deliver(edge, [entry(card, 900, 200, edge)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("out");
        expect([a.value, b.value]).toEqual([true, false]);
        t.stop();
    });

    it("reads nothing again on a render that leaves the hold as it was (a ref, and a getter made at each render)", async () => {
        const pinned = ref(true);
        const reg = { held: pinned };
        const forms: Array<() => unknown> = [() => ({ held: reg.held }), () => ({ held: () => pinned.value })];
        for (const bind of forms) {
            const t = host(bind);
            const { edge } = await t.start();
            edge.observe.mockClear();
            edge.unobserve.mockClear();
            for (let i = 0; i < 3; i++) {
                t.tick.value++;
                await settle();
            }
            expect([edge.observe.mock.calls.length, edge.unobserve.mock.calls.length]).toEqual([0, 0]);
            expect(pinned.value).toBe(true);
            t.stop();
            document.body.innerHTML = "";
        }
    });

    it("hears a getter's release with no render of the host", async () => {
        const pinned = ref(true);
        const t = host(() => ({ held: () => pinned.value }));
        const { card, edge } = await t.start();
        deliver(edge, [entry(card, 900, 200, edge)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("in");
        pinned.value = false;
        await settle();
        deliver(edge, [entry(card, 900, 200, edge)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("out");
        t.stop();
    });

    it("a reactive object as the whole binding: is a release of its held heard?", async () => {
        // Outside the documented forms (the binding is an object; held a boolean, a ref or a
        // getter), read for the record: the render reads `state`, not `state.held`.
        const state = reactive({ kind: "fade" as const, held: true });
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const t = host(() => state);
        const { card, edge } = await t.start();
        deliver(edge, [entry(card, 900, 200, edge)]);
        await settle();
        expect(card.getAttribute("data-latch")).toBe("in");
        state.held = false;
        await settle();
        deliver(edge, [entry(card, 900, 200, edge)]);
        await settle();
        const heard = card.getAttribute("data-latch");
        warn.mockRestore();
        // Recorded either way; the assertion names what happened.
        expect({ heard }).toEqual({ heard: "out" });
        t.stop();
    });
});
