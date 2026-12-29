import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { createApp } from "vue";
import * as surface from "@glass/components/fading-scroll";
import FadingScroll from "@glass/components/fading-scroll/FadingScroll.vue";

describe("FadingScroll", () => {
    it("creates a region only when the caller names the scroll port", () => {
        const unnamed = mount(FadingScroll);
        expect(unnamed.attributes("role")).toBeUndefined();
        expect(unnamed.attributes("aria-label")).toBeUndefined();
        expect(unnamed.attributes("tabindex")).toBe("0");

        const named = mount(FadingScroll, {
            props: { ariaLabel: "Filter choices" },
        });
        expect(named.attributes()).toMatchObject({
            role: "region",
            "aria-label": "Filter choices",
        });
    });

    it("marks each side that feathers, and only that side", () => {
        const both = mount(FadingScroll);
        expect(both.attributes()).toMatchObject({ "data-fade-start": "", "data-fade-end": "" });

        const end = mount(FadingScroll, { props: { fadeStart: false } });
        expect(end.attributes("data-fade-start")).toBeUndefined();
        expect(end.attributes("data-fade-end")).toBe("");
    });

    it("listens to no scroll and writes nothing when it moves", async () => {
        // Mounted by Vue alone: the test utility's own mount listens to every event.
        const listen = vi.spyOn(HTMLElement.prototype, "addEventListener");
        const host = document.body.appendChild(document.createElement("div"));
        const app = createApp(FadingScroll);
        app.mount(host);
        const el = host.firstElementChild as HTMLElement;
        const before = el.outerHTML;
        el.scrollLeft = 40;
        el.dispatchEvent(new Event("scroll"));
        await new Promise((r) => setTimeout(r, 50));

        expect(listen.mock.calls.filter(([type]) => type === "scroll")).toEqual([]);
        expect(el.outerHTML).toBe(before);
        listen.mockRestore();
        app.unmount();
    });

    it("ships the component alone", () => {
        expect(Object.keys(surface)).toEqual(["FadingScroll"]);
    });
});
