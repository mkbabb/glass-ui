import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import Site from "./Site.vue";

const scopes = (el: Element) => el.getAttributeNames().filter((n) => n.startsWith("data-v-"));

describe("a site's scoped rule for the class it gives a fold", () => {
    const wrapper = mount(Site);
    const [own] = scopes(wrapper.element);

    it("finds the box that wears the class", () => {
        expect(own).toBeTruthy();
        for (const name of [".files", ".row"]) {
            const box = wrapper.get(name).element;
            expect(box.classList, name).toContain("disclosure-content-body");
            expect(scopes(box), name).toEqual([own]);
        }
    });

    it("finds it through a wrapper too, by the wrapper's scope and the page's", () => {
        const box = wrapper.get(".wrapped").element;
        expect(box.classList).toContain("inner");
        expect(scopes(box)).toHaveLength(2);
        expect(scopes(box)).toContain(own);
        // The region is the root, and Vue marks it alike.
        expect(scopes(box.parentElement!).sort()).toEqual(scopes(box).sort());
    });

    it("finds it from the slot that holds it, by that slot's `:slotted` rule", () => {
        const box = wrapper.get(".held").element;
        expect(scopes(box).filter((n) => n.endsWith("-s"))).toHaveLength(1);
        expect(scopes(box.parentElement!).sort()).toEqual(scopes(box).sort());
    });
});
