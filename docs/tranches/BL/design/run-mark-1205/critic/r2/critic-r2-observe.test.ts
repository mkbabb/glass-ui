// Round-2 critic: a seat declared after mount, with no change to aria-current or the run's children.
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

describe("critic r2: late declaration", () => {
    it("a current link declared after mount", async () => {
        const spy = visibleOverflow();
        const wrapper = mount(GlassDock, {
            props: { collapse: "open" as const },
            slots: {
                default: () => [
                    h("span", { class: "s1" }, h("a", { href: "#home", class: "home", "aria-current": "page" }, "Home")),
                    h("span", { class: "s2" }, h("a", { href: "#about" }, "About")),
                ],
            },
            attachTo: document.body,
        });
        try {
            await settle();
            const run = wrapper.find(".dock-run").element as HTMLElement;
            const before = markOf(run) !== null;
            (run.querySelector("a.home") as HTMLElement).setAttribute("data-glass-dock-seat", "");
            await settle();
            await frame();
            await settle();
            const after = markOf(run) !== null;
            appendFileSync(process.env.CRITIC_OUT ?? "/dev/null", "LATE-DECLARE " + JSON.stringify({ before, after, marked: run.hasAttribute("data-marked") }) + "\n");
            expect(true).toBe(true);
        } finally {
            wrapper.unmount();
            spy.mockRestore();
        }
    });
});
