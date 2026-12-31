// @vitest-environment happy-dom
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";
import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";

// Ten places of 40 px, 48 apart, in a group with no box of its own, and a run 200 px long.
describe("the run's fit", () => {
    // happy-dom has no layout, and some of these it does not declare: each is defined for the test alone.
    const define = (name: string, get: (this: HTMLElement) => unknown) => Object.defineProperty(HTMLElement.prototype, name, { configurable: true, get });
    const NAMES = ["offsetParent", "offsetTop", "offsetHeight", "clientHeight"];
    const was = NAMES.map((n) => Object.getOwnPropertyDescriptor(HTMLElement.prototype, n));
    afterEach(() => NAMES.forEach((n, i) => (was[i] ? Object.defineProperty(HTMLElement.prototype, n, was[i]!) : delete (HTMLElement.prototype as never)[n])));

    /** An observer that reports each box once, as a browser does after the first layout. */
    class Observer {
        constructor(private readonly tell: ResizeObserverCallback) {}
        observe(target: Element) {
            setTimeout(() => this.tell([{ target, contentRect: new DOMRect(0, 0, 40, 200), borderBoxSize: [], contentBoxSize: [] } as never], this as never), 0);
        }
        unobserve() {}
        disconnect() {}
    }
    afterEach(() => vi.unstubAllGlobals());

    const read = async (seats: number, port: number) => {
        const runOf = (el: HTMLElement) => el.closest<HTMLElement>(".dock-run");
        const at = (el: HTMLElement) => [...(runOf(el)?.querySelectorAll("button") ?? [])].indexOf(el as HTMLButtonElement);
        define("offsetParent", function (this: HTMLElement) {
            return this.style.display === "contents" ? null : at(this) >= 0 ? runOf(this) : document.body;
        });
        define("offsetTop", function (this: HTMLElement) {
            return Math.max(0, at(this)) * 48;
        });
        define("offsetHeight", function (this: HTMLElement) {
            return at(this) >= 0 ? 40 : port;
        });
        define("clientHeight", () => port);
        vi.stubGlobal("ResizeObserver", Observer);
        const w = mount(GlassDock, {
            attachTo: document.body,
            props: { orientation: "vertical" as const, collapse: "open" as const },
            slots: { default: () => h("div", { style: "display: contents", role: "group" }, Array.from({ length: seats }, (_, i) => h(DockControl, { shape: "icon", key: i }, () => i))) },
        });
        await nextTick();
        await new Promise((r) => setTimeout(r, 80));
        const fits = w.find(".glass-dock").element.hasAttribute("data-run-fits");
        w.unmount();
        return fits;
    };

    it("counts places inside a group that has no box", async () => {
        expect(await read(4, 200)).toBe(true);
        expect(await read(10, 200)).toBe(false);
    });
});
