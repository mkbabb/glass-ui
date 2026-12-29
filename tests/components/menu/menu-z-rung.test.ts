// A menu and its submenu stand on `--z-popover`, above the dock. The rung is the overlay
// contract's, so no content component spells it.

import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@glass/components/menu";

const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount();
});

describe("DropdownMenu — G-2, the menu and the submenu both take the rung", () => {
    it("an open menu and its open submenu stand on it", async () => {
        const Host = defineComponent(() => () =>
            h(DropdownMenu, { open: true, modal: false }, () => [
                h(DropdownMenuTrigger, {}, () => "Open"),
                h(DropdownMenuContent, {}, () => [
                    h(DropdownMenuItem, {}, () => "One"),
                    h(DropdownMenuSub, { open: true }, () => [
                        h(DropdownMenuSubTrigger, {}, () => "More"),
                        h(DropdownMenuSubContent, {}, () => [
                            h(DropdownMenuItem, {}, () => "Nested"),
                        ]),
                    ]),
                ]),
            ]),
        );
        mounted.push(
            mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } }),
        );
        for (let i = 0; i < 4; i++) await nextTick();

        const menu = document.querySelector<HTMLElement>('[data-slot="menu-content"]');
        const sub = document.querySelector<HTMLElement>('[data-slot="menu-sub-content"]');
        expect(menu).not.toBeNull();
        expect(sub).not.toBeNull();
        expect(menu!.style.getPropertyValue("--overlay-z")).toContain("var(--z-popover)");
        expect(sub!.style.getPropertyValue("--overlay-z")).toContain("var(--z-popover)");
    });
});
