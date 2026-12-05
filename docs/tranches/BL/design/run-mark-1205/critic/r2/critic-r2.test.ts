// Round-2 critic: what the CHANGELOG's advice ("put data-glass-dock-seat on the wrapper")
// does to the keyboard, against declaring the current link itself.
import { appendFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";

const frame = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => r()));
async function settle(): Promise<void> {
    await nextTick();
    await nextTick();
    await frame();
    await nextTick();
}
function visibleOverflow() {
    const real = window.getComputedStyle.bind(window);
    return vi.spyOn(window, "getComputedStyle").mockImplementation(
        (el, pseudo) =>
            new Proxy(real(el, pseudo), {
                get(target, prop) {
                    const value = Reflect.get(target, prop, target);
                    if ((prop === "overflowX" || prop === "overflowY") && value === "") return "visible";
                    return typeof value === "function" ? value.bind(target) : value;
                },
            }),
    );
}
const markOf = (run: Element): Element | null => run.querySelector(":scope > .dock-run-mark");

describe("critic r2", () => {
    it("declared wrapper: the run writes a tab stop into the role-less div", async () => {
        const spy = visibleOverflow();
        const wrapper = mount(GlassDock, {
            props: { collapse: "open" as const },
            slots: {
                default: () => [
                    h("div", { "data-glass-dock-seat": "", class: "w1" }, h("a", { href: "#home", "aria-current": "page" }, "Home")),
                    h("div", { "data-glass-dock-seat": "", class: "w2" }, h("a", { href: "#about" }, "About")),
                ],
            },
            attachTo: document.body,
        });
        try {
            await settle();
            const run = wrapper.find(".dock-run").element as HTMLElement;
            const [w1, w2] = [run.querySelector(".w1") as HTMLElement, run.querySelector(".w2") as HTMLElement];
            const links = Array.from(run.querySelectorAll("a"));
            const report = {
                marked: markOf(run) !== null,
                w1: { tabindex: w1.getAttribute("tabindex"), role: w1.getAttribute("role") },
                w2: { tabindex: w2.getAttribute("tabindex"), role: w2.getAttribute("role") },
                links: links.map((a) => ({ tabindex: a.getAttribute("tabindex"), tabIndex: a.tabIndex })),
            };
            // ArrowRight from the first wrapper's link: where does focus go?
            links[0].focus();
            links[0].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
            await settle();
            const active = document.activeElement as HTMLElement | null;
            appendFileSync(process.env.CRITIC_OUT ?? "/dev/null", "DECLARED-WRAPPER " + JSON.stringify({ ...report, afterArrow: active?.tagName + "." + (active?.className ?? "") }) + "\n");
            expect(report.marked).toBe(true);
        } finally {
            wrapper.unmount();
            spy.mockRestore();
        }
    });

    it("declared link inside a plain span: marked, and the run writes into neither", async () => {
        const spy = visibleOverflow();
        const wrapper = mount(GlassDock, {
            props: { collapse: "open" as const },
            slots: {
                default: () => [
                    h("span", { class: "s1" }, h("a", { href: "#home", "data-glass-dock-seat": "", "aria-current": "page" }, "Home")),
                    h("span", { class: "s2" }, h("a", { href: "#about", "data-glass-dock-seat": "" }, "About")),
                ],
            },
            attachTo: document.body,
        });
        try {
            await settle();
            const run = wrapper.find(".dock-run").element as HTMLElement;
            const spans = Array.from(run.querySelectorAll("span.s1, span.s2"));
            const links = Array.from(run.querySelectorAll("a"));
            const report = {
                marked: markOf(run) !== null,
                spans: spans.map((s) => s.getAttribute("tabindex")),
                links: links.map((a) => a.getAttribute("tabindex")),
            };
            appendFileSync(process.env.CRITIC_OUT ?? "/dev/null", "DECLARED-LINK " + JSON.stringify(report) + "\n");
            expect(report.marked).toBe(true);
        } finally {
            wrapper.unmount();
            spy.mockRestore();
        }
    });
});
