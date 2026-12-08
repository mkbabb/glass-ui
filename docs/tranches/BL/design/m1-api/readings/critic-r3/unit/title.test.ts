import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, nextTick } from "vue";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";

describe("titles", () => {
    for (const attrs of ['aria-label="Layers"', ""]) {
        it(`lists the title elements (${attrs || "no aria-label"})`, async () => {
            const Host = defineComponent({
                components: { Dialog, DialogContent, DialogTitle },
                template: `<Dialog :open="true"><DialogContent ${attrs}><DialogTitle>Layers</DialogTitle><p>x</p></DialogContent></Dialog>`,
            });
            const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
            await nextTick();
            await nextTick();
            const surface = document.querySelector<HTMLElement>('[data-slot="dialog-content"]')!;
            const id = surface.getAttribute("aria-labelledby")!;
            const els = [...document.querySelectorAll(`[id="${id}"]`)].map((e) => `${e.tagName}.${e.className}|${e.textContent}`);
            expect(JSON.stringify({ attrs, label: surface.getAttribute("aria-label"), els, contents: document.querySelectorAll('[data-slot="dialog-content"]').length })).toBe("SHOW");
            expect(els.length).toBeGreaterThan(0);
            wrapper.unmount();
            document.body.innerHTML = "";
        });
    }
});
