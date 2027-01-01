import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import DarkModeToggle from "@glass/components/dark-mode-toggle/DarkModeToggle.vue";
import { useGlobalDark } from "@glass/composables/dark/useGlobalDark";

const dark = useGlobalDark();

describe("DarkModeToggle", () => {
    beforeEach(async () => {
        dark.isDark.value = false;
        dark.setDisableTransitions(false);
        await nextTick();
    });

    afterEach(() => {
        dark.isDark.value = false;
    });

    it("is one named native pressed command", async () => {
        const wrapper = mount(DarkModeToggle, { attachTo: document.body });
        const button = wrapper.get("button");

        expect(button.attributes("type")).toBe("button");
        expect(button.attributes("aria-label")).toBe("Dark mode");
        expect(button.attributes("aria-pressed")).toBe("false");

        button.element.focus();
        expect(document.activeElement).toBe(button.element);

        await button.trigger("click");
        expect(button.attributes("aria-label")).toBe("Dark mode");
        expect(button.attributes("aria-pressed")).toBe("true");

        await button.trigger("click");
        expect(dark.isDark.value).toBe(false);
        wrapper.unmount();
    });

    it("marks its state with its glyph alone and runs three legs on a tap", async () => {
        const wrapper = mount(DarkModeToggle);
        const button = wrapper.get("button");

        expect(button.attributes("data-glyph-mark")).toBe("");
        expect(button.attributes("data-motion-count")).toBe("3");
        expect(button.attributes("data-press-armed")).toBeUndefined();
        expect(button.attributes("style")).toBeUndefined();
        expect(button.get("svg").attributes("data-allow-motion")).toBe("");

        await button.trigger("pointerdown", { button: 0, pointerType: "touch" });
        await button.trigger("pointercancel");
        await button.trigger("click");
        expect(dark.isDark.value).toBe(true);
        wrapper.unmount();
    });

    it("gives each toggle on a page its own night mask", () => {
        const page = mount({ components: { DarkModeToggle }, template: "<div><DarkModeToggle /><DarkModeToggle /></div>" });
        const masks = page.findAll("mask").map((m) => m.attributes("id"));
        expect(new Set(masks).size).toBe(2);
        expect(page.findAll("g[mask]").map((g) => g.attributes("mask"))).toEqual(masks.map((id) => `url(#${id})`));
        page.unmount();
    });

    it("draws one star by day and one crescent by night, each part in motion kept through a flip", () => {
        const wrapper = mount(DarkModeToggle);
        for (const part of ["star", "disc", "night", "day", "crescent"])
            expect(wrapper.get(`.toggle-${part}`).attributes("data-allow-motion"), part).toBe("");
        expect(wrapper.findAll("path")).toHaveLength(2);
        expect(wrapper.html()).not.toMatch(/gradient|filter|stroke/);
        wrapper.unmount();
    });

    it("answers a press at once, by pointer and by key", async () => {
        const wrapper = mount(DarkModeToggle, { attachTo: document.body });
        const button = wrapper.get("button");
        const down = (type: string, init: object) =>
            button.element.dispatchEvent(new (type === "keydown" ? KeyboardEvent : PointerEvent)(type, { bubbles: true, composed: true, ...init }));
        down("pointerdown", { isPrimary: true, button: 0 });
        expect(button.attributes("data-glass-press")).toBe("");
        window.dispatchEvent(new Event("blur"));
        expect(button.attributes("data-glass-press")).toBeUndefined();
        down("keydown", { key: "Enter" });
        expect(button.attributes("data-glass-press")).toBe("");
        window.dispatchEvent(new Event("blur"));
        wrapper.unmount();
    });

    it("turns once for an Enter held down", () => {
        const wrapper = mount(DarkModeToggle, { attachTo: document.body });
        const down = (repeat: boolean) =>
            wrapper.get("button").element.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", repeat, cancelable: true, bubbles: true }));
        expect(down(false)).toBe(true);
        expect(down(true)).toBe(false);
        window.dispatchEvent(new Event("blur"));
        wrapper.unmount();
    });

    it("runs a wrapper's own handlers beside its click", async () => {
        const calls: string[] = [];
        const names = ["onPointerdown", "onPointerup", "onKeydown", "onBlur", "onClick"] as const;
        const attrs = Object.fromEntries(names.map((n) => [n, () => calls.push(n)]));
        const wrapper = mount(DarkModeToggle, { attrs, attachTo: document.body });
        const button = wrapper.get("button");

        await button.trigger("pointerdown", { button: 0, pointerType: "mouse" });
        await button.trigger("pointerup");
        await button.trigger("keydown", { key: "Enter" });
        await button.trigger("blur");
        await button.trigger("click");

        expect(calls).toEqual([...names]);
        expect(dark.isDark.value).toBe(true);
        wrapper.unmount();
    });
});
