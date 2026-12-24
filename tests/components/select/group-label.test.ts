// A Select's group label reads the picker family's secondary rung and is never under
// 14 px: the rung's own floor is 12 px on a fine pointer, and a reader reads the label to
// find a row. The class carries the floor; the browser's reading of the size at 1440,
// 1024, 768 and 390 px is the landing's.
import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick } from "vue";

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@glass/components/select";

const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const w of mounted.splice(0)) w.unmount();
});

describe("a Select's group label", () => {
    it("is sized at the family's secondary rung, never under 14 px", async () => {
        const Host = defineComponent(() => () =>
            h(Select, { modelValue: "a", defaultOpen: true }, () => [
                h(SelectTrigger, { "aria-label": "Fruit" }, () => h(SelectValue)),
                h(SelectContent, {}, () =>
                    h(SelectGroup, {}, () => [h(SelectLabel, {}, () => "Fruit"), h(SelectItem, { value: "a" }, () => "Apple")]),
                ),
            ]),
        );
        mounted.push(mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } }));
        await vi.waitFor(() => expect(document.querySelector("[data-slot='select-content']")).not.toBeNull());
        for (let i = 0; i < 3; i++) await nextTick();
        const label = [...document.querySelectorAll<HTMLElement>("[data-slot='select-content'] div")].find((el) => el.textContent === "Fruit");
        expect(label).toBeDefined();
        expect(label!.className.split(/\s+/)).toContain("text-[length:var(--dropdown-text-secondary)]");
        // The rung holds the floor for the whole family.
        expect(readFileSync("src/styles/tokens/sizing.css", "utf8")).toMatch(/--dropdown-text-secondary:\s*max\(0\.875rem,/);
        expect(label!.className).not.toMatch(/(^|\s)text-dropdown-secondary(\s|$)/);
    });
});
