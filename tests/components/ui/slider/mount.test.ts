// A page of Sliders is laid out once as it mounts. 11.4.2 wrote each one's anchor name as it
// mounted, and reka reads each thumb's size as it mounts, so every Slider after the first laid the
// page out again. Nothing is written on a Slider as it mounts, and its names are its own, on the
// server's page too.
import { mount } from "@vue/test-utils";
import { createSSRApp, defineComponent, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";

const Page = defineComponent({
    props: { n: { type: Number, default: 3 } },
    setup: (props) => () => h("div", Array.from({ length: props.n }, (_, i) => h(Slider, { key: i, modelValue: [i * 10], "aria-label": `Amount ${i}` }))),
});

describe("a page of Sliders mounting", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });

    it("writes no style between one Slider's reading and the next", async () => {
        const seen: string[] = [];
        const size = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetWidth")!;
        Object.defineProperty(HTMLElement.prototype, "offsetWidth", { configurable: true, get() { seen.push("read"); return 12; } });
        const proto = Object.getPrototypeOf(document.createElement("div").style) as CSSStyleDeclaration;
        const set = proto.setProperty;
        vi.spyOn(proto, "setProperty").mockImplementation(function (this: CSSStyleDeclaration, name: string, value: string | null, priority?: string) {
            if (/anchor/.test(name)) seen.push("write");
            return set.call(this, name, value, priority);
        });
        try {
            const page = mount(Page, { props: { n: 5 }, attachTo: document.body });
            await nextTick();
            expect(seen).toContain("read");
            expect(seen).not.toContain("write");
            page.unmount();
        } finally {
            Object.defineProperty(HTMLElement.prototype, "offsetWidth", size);
        }
    });

    it("hydrates a server's page with no mismatch, and names nothing there", async () => {
        const html = await renderToString(createSSRApp(Page));
        expect(html).not.toMatch(/anchor/);
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const error = vi.spyOn(console, "error").mockImplementation(() => {});
        const host = document.createElement("div");
        host.innerHTML = html;
        document.body.append(host);
        const app = createSSRApp(Page);
        app.mount(host);
        await nextTick();
        expect([...warn.mock.calls, ...error.mock.calls].filter(([m]) => /ydrat|mismatch/.test(String(m)))).toEqual([]);
        expect(host.querySelectorAll(".glass-slider")).toHaveLength(3);
        app.unmount();
    });
});
