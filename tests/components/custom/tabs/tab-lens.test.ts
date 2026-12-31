// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nextTick, type Component } from "vue";
import { mount, type VueWrapper } from "@vue/test-utils";
import { SegmentedTabs } from "@glass/components/tabs";

// A row of four tabs, 100 by 40, in a strip with 4 px round them.
const OPTIONS = ["a", "b", "c", "d"].map((value) => ({ value, label: value.toUpperCase(), disabled: value === "d" }));
const rect = (x: number, y: number, w: number, h: number) => ({ x, y, left: x, top: y, width: w, height: h, right: x + w, bottom: y + h, toJSON: () => ({}) }) as DOMRect;
const later = (ms: number) => new Promise((r) => setTimeout(r, ms));

let w: VueWrapper;
async function open(props: Record<string, unknown> = {}) {
    w = mount(SegmentedTabs as Component, { attachTo: document.body, props: { options: OPTIONS, modelValue: "a", ariaLabel: "Row", "onUpdate:modelValue": (v: string) => w.setProps({ modelValue: v }), ...props } });
    await nextTick();
    const strip = w.element as HTMLElement;
    return { strip, tabs: [...strip.querySelectorAll<HTMLElement>(".segmented-tabs__port > .segmented-tab")] };
}
const send = (el: EventTarget, type: string, x: number, y = 24) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, isPrimary: true, button: 0, pointerId: 1, pointerType: "touch", clientX: x, clientY: y }));

describe("the strip's lens", () => {
    beforeEach(() => {
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            const tabs = [...document.querySelectorAll(".segmented-tabs__port > .segmented-tab")];
            const i = tabs.indexOf(this);
            if (i >= 0) return rect(4 + i * 100, 4, 100, 40);
            return this.matches(".glass-lens, .glass-lens *") ? rect(0, 0, 0, 0) : rect(0, 0, 408, 48);
        });
        vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(100);
    });
    afterEach(() => {
        w.unmount();
        vi.restoreAllMocks();
    });

    it("selects the tab it is let go over, and clicks none that it passed", async () => {
        const { tabs } = await open();
        const clicks = tabs.map((t) => vi.fn().mockName(t.textContent!));
        tabs.forEach((t, i) => t.addEventListener("click", clicks[i]!));
        send(tabs[0]!, "pointerdown", 54);
        for (let x = 60; x <= 254; x += 10) send(window, "pointermove", x);
        await later(500);
        send(window, "pointerup", 254);
        await later(20);
        expect(w.emitted("update:modelValue")).toEqual([["c"]]);
        clicks.forEach((c) => expect(c).not.toHaveBeenCalled());
    });

    it("never lands on a tab that is disabled", async () => {
        const { tabs } = await open();
        send(tabs[0]!, "pointerdown", 54);
        send(window, "pointermove", 70);
        send(window, "pointermove", 354);
        await later(500);
        send(window, "pointerup", 354);
        expect(w.emitted("update:modelValue")).toEqual([["c"]]);
    });

    it("chooses nothing for a wobble of 5 px, a slide across the row, or a cancelled slide", async () => {
        const { tabs } = await open();
        send(tabs[0]!, "pointerdown", 54);
        send(window, "pointermove", 59);
        send(window, "pointerup", 59);
        send(tabs[0]!, "pointerdown", 54);
        send(window, "pointermove", 64, 80);
        send(window, "pointerup", 64, 80);
        send(tabs[0]!, "pointerdown", 54);
        send(window, "pointermove", 154);
        await later(60);
        send(window, "pointercancel", 154);
        await later(40);
        expect(w.emitted("update:modelValue")).toBeUndefined();
    });

    // A strip a site fades out as it unmounts keeps what it draws until it is gone.
    it("stays in a strip that is unmounted under it", async () => {
        const { strip, tabs } = await open();
        send(tabs[0]!, "pointerdown", 54);
        for (let x = 60; x <= 154; x += 10) send(window, "pointermove", x);
        const row = strip.querySelector(".segmented-tabs")!;
        w.unmount();
        expect(row.querySelector(".glass-lens[data-drawn]")).not.toBeNull();
        await open();
    });

    it("hides its copy from assistive technology and from the keyboard", async () => {
        const { strip, tabs } = await open({ semantics: "tabs" });
        send(tabs[0]!, "pointerdown", 54);
        const lens = strip.querySelector<HTMLElement>(".glass-lens")!;
        expect(lens.getAttribute("aria-hidden")).toBe("true");
        expect(lens.inert).toBe(true);
        expect(lens.querySelectorAll("[role], [id], [tabindex], [aria-selected]").length).toBe(0);
        send(window, "pointerup", 54);
    });

    it("masks each tab by the span of the lens over it, and gives it back whole", async () => {
        const { tabs } = await open();
        send(tabs[0]!, "pointerdown", 54);
        for (let x = 60; x <= 104; x += 4) send(window, "pointermove", x);
        await later(500);
        // Held between the first two: what stands beside it is seen, and nothing under it.
        const shown = tabs.map((t) => t.style.maskSize.match(/-?[\d.]+px(?= calc)/g)!.map(parseFloat));
        expect(shown[0]![0]).toBeGreaterThan(24);
        expect(shown[0]![1]).toBeLessThan(24);
        expect(shown[1]![0]).toBeLessThan(24);
        expect(shown[1]![1]).toBeGreaterThan(24);
        send(window, "pointerup", 104);
        await later(900);
        expect(document.querySelectorAll("[data-lens-cut]").length).toBe(0);
    });

    it("is off where the site writes lens=false", async () => {
        const { strip, tabs } = await open({ lens: false });
        send(tabs[0]!, "pointerdown", 54);
        expect(strip.querySelector(".glass-lens")).toBeNull();
        expect(strip.hasAttribute("data-draggable")).toBe(false);
        send(window, "pointerup", 54);
    });

    it("lends the scroll to the port while the lens of a strip that pans is up, and takes it back", async () => {
        const { strip: root, tabs } = await open();
        const strip = root.querySelector<HTMLElement>(".segmented-tabs")!;
        strip.setAttribute("data-overflow", "");
        const port = strip.querySelector<HTMLElement>(".segmented-tabs__port")!;
        strip.scrollLeft = 30;
        send(tabs[0]!, "pointerdown", 54);
        expect(strip.hasAttribute("data-lent")).toBe(true);
        expect(port.scrollLeft).toBe(30);
        // Beside the port, so that the port does not cut it.
        expect(strip.querySelector(".glass-lens")!.parentElement).toBe(strip);
        send(window, "pointerup", 54);
        await later(900);
        expect(strip.hasAttribute("data-lent")).toBe(false);
        expect(strip.scrollLeft).toBe(30);
        expect(strip.querySelector(".glass-lens")?.parentElement ?? port).toBe(port);
    });

    it("colours a tab under a pointer only where the pointer hovers", () => {
        const css = readFileSync("src/components/tabs/styles/segmented.css", "utf8");
        const bare = css.replace(/@media \(hover: hover\) \{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "").replace(/\/\*[\s\S]*?\*\//g, "");
        expect(css).toContain("@media (hover: hover)");
        expect(bare).not.toMatch(/\.segmented-tab[^{,]*:hover/);
    });
});
