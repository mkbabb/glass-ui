import { createApp, createSSRApp, defineAsyncComponent, defineComponent, h, nextTick, ref, Suspense, type Component, type VNode } from "vue";
import { renderToString } from "vue/server-renderer";
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useBreakpoint } from "@glass/composables/dom/useBreakpoint";
import { useHydrating } from "@glass/composables/dom/useHydrating";
import { useReducedMotion } from "@glass/composables/motion/core/useReducedMotion";

/* A visitor whose settings the server could not know: every media query matches. */
const matching = () => ({
    matches: true,
    media: "",
    addEventListener: () => {},
    removeEventListener: () => {},
});

afterEach(() => vi.unstubAllGlobals());

async function hydrated(component: Component) {
    vi.stubGlobal("matchMedia", undefined);
    const html = await renderToString(createSSRApp(component));
    vi.stubGlobal("matchMedia", matching);
    const host = document.createElement("div");
    host.innerHTML = html;
    const warnings: string[] = [];
    const app = createSSRApp(component);
    app.config.warnHandler = (message) => warnings.push(message);
    app.mount(host);
    await nextTick();
    return { html, live: host.innerHTML, warnings, done: () => app.unmount() };
}

describe("a component over a server's markup", () => {
    it("is hydrating until it mounts, and never on the page alone", async () => {
        const seen: boolean[] = [];
        const Part = defineComponent(() => {
            const hydrating = useHydrating();
            return () => (seen.push(hydrating.value), h("i"));
        });
        const page = await hydrated(Part);
        expect(seen).toEqual([false, true, false]);
        page.done();
        seen.length = 0;
        mount(Part).unmount();
        expect(seen).toEqual([false]);
    });

    it("is false for a part kept from an earlier mount, and for the parts inside it", async () => {
        const seen: string[] = [];
        const probe = (name: string, inside?: Component) =>
            defineComponent(() => {
                seen.push(`${name} ${useHydrating().value}`);
                return () => h("i", inside && h(inside));
            });
        const kept = h(probe("kept", probe("inner")));
        const Holder = defineComponent(() => () => h("b", [kept]));
        const shown = ref(0);
        const app = createApp(() => h("div", [shown.value === 1 && kept, shown.value === 2 && h(Holder)]));
        app.mount(document.createElement("div"));
        for (const step of [1, 0, 1, 0, 2, 0, 2]) {
            shown.value = step;
            await nextTick();
        }
        app.unmount();
        expect(seen).toEqual(Array(4).fill(["kept false", "inner false"]).flat());
    });

    it("is true in a lazy part and under an awaited setup, and their markup stays", async () => {
        const Part = defineComponent(() => {
            const hydrating = useHydrating();
            return () => h("i", { class: hydrating.value ? "served" : "live" });
        });
        const Awaited = defineComponent({
            async setup() {
                await Promise.resolve();
                return () => h("b", [h(Part)]);
            },
        });
        for (const tree of [
            () => h("div", [h(defineAsyncComponent(async () => Part))]),
            () => h("div", [h(Suspense, null, { default: () => h(Awaited) })]),
        ]) {
            const html = await renderToString(createSSRApp({ render: tree }));
            const host = document.createElement("div");
            host.innerHTML = html.replace('class="live"', 'class="served"');
            const node = host.querySelector("i");
            const said: string[] = [];
            const app = createSSRApp({ render: tree });
            app.config.warnHandler = (message) => said.push(message);
            app.mount(host);
            await vi.waitFor(() => expect(host.querySelector("i")?.className).toBe("live"));
            expect(host.querySelector("i")).toBe(node);
            expect(said.filter((line) => /ydrat/.test(line))).toEqual([]);
            app.unmount();
        }
    });

    it("is false on the page for a part that comes back under an awaited setup", async () => {
        const seen: boolean[] = [];
        const on = ref(true);
        const Part = defineComponent(() => (seen.push(useHydrating().value), () => h("i")));
        const kept = h(Part);
        const under = (child: () => VNode) =>
            defineComponent({
                async setup() {
                    await Promise.resolve();
                    return () => h("b", [on.value ? child() : null]);
                },
            });
        const turn = async () => {
            await vi.waitFor(() => expect(seen).toHaveLength(1));
            for (on.value of [false, true]) await nextTick();
        };
        const Page = under(() => kept);
        const app = createApp(() => h(Suspense, null, { default: () => h(Page) }));
        app.mount(document.createElement("div"));
        await turn();
        app.unmount();
        expect(seen).toEqual([false, false]);

        const Served = under(() => h(Part));
        const tree = { render: () => h("div", [h(Suspense, null, { default: () => h(Served) })]) };
        const host = document.createElement("div");
        host.innerHTML = await renderToString(createSSRApp(tree));
        seen.length = 0;
        const live = createSSRApp(tree);
        live.mount(host);
        await turn();
        live.unmount();
        expect(seen).toEqual([true, false]);
    });

    for (const [name, use] of [
        ["useReducedMotion", () => useReducedMotion()],
        ["useBreakpoint", () => useBreakpoint("(min-width: 1px)").matches],
    ] as const)
        it(`${name} repeats the server's answer, then tells the truth`, async () => {
            const page = await hydrated(
                defineComponent(() => {
                    const on = use();
                    return () => h("i", { class: on.value ? "yes" : "no" });
                }),
            );
            expect(page.html).toContain('class="no"');
            expect(page.warnings).toEqual([]);
            expect(page.live).toContain('class="yes"');
            page.done();
        });
});
