import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@glass/components/dialog";

describe("DialogContent attributes", () => {
    it("forwards consumer attributes and DOM listeners to the content element", async () => {
        const onPointerdown = vi.fn();
        const Host = defineComponent(() => () =>
            h(Dialog, { open: true }, () =>
                h(
                    DialogContent,
                    {
                        id: "attribute-dialog",
                        "data-owner": "consumer",
                        onPointerdown,
                    },
                    () => [
                        h(DialogTitle, null, () => "Title"),
                        h(DialogDescription, null, () => "Description"),
                    ],
                ),
            ),
        );
        const wrapper = mount(Host, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();

        const content = document.getElementById("attribute-dialog")!;
        expect(content.getAttribute("data-owner")).toBe("consumer");
        content.dispatchEvent(new Event("pointerdown", { bubbles: true }));
        expect(onPointerdown).toHaveBeenCalledOnce();
        wrapper.unmount();
    });
});

// THE ORIGIN. The root takes the element (or rect) the plate grows from and hands it to
// the content through an injection; it never reaches the DOM as an attribute.
describe("Dialog root — the origin", () => {
    it("declares an element or a rect on the ROOT, typed", () => {
        const source = readFileSync("src/components/dialog/Dialog.vue", "utf8");
        expect(source).toMatch(/origin\?:\s*DialogOrigin/);
        // The type is the shared origin rule's, the one the ExpandableContainer reads too.
        const types = readFileSync("src/components/dialog/origin.ts", "utf8");
        expect(types).toMatch(/DialogOrigin\s*=\s*OriginSource/);
        const shared = readFileSync("src/components/_shared/overlay/origin.ts", "utf8");
        expect(shared).toMatch(/OriginSource\s*=\s*Element\s*\|\s*DOMRectReadOnly\s*\|\s*null/);
    });

    it("never forwards it into the DOM", async () => {
        const origin = new DOMRect(120, 240, 320, 180);
        const Host = defineComponent(() => () =>
            h(Dialog, { open: true, origin }, () =>
                h(DialogContent, { id: "origin-dialog" }, () => [
                    h(DialogTitle, null, () => "Title"),
                    h(DialogDescription, null, () => "Description"),
                ]),
            ),
        );
        const wrapper = mount(Host, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();

        expect(document.getElementById("origin-dialog")).not.toBeNull();
        expect(document.querySelector("[origin]")).toBeNull();
        expect(document.body.innerHTML).not.toContain("DOMRect");
        wrapper.unmount();
    });
});

// O-32 §3.2—reka ships no aria-modal (0 at 2.9.10 through 2.10.5); the role=dialog
// node takes it from the dialog root's own `modal` flag, the way PopoverContent derives
// it from its modal axis. Absent, not "false", for a non-modal dialog.
describe("DialogContent — aria-modal follows the root's modal flag", () => {
    async function mountModal(modal: boolean | undefined) {
        const Host = defineComponent(() => () =>
            h(Dialog, { open: true, ...(modal === undefined ? {} : { modal }) }, () =>
                h(DialogContent, { id: "modal-dialog" }, () => [
                    h(DialogTitle, null, () => "Title"),
                    h(DialogDescription, null, () => "Description"),
                ]),
            ),
        );
        const wrapper = mount(Host, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();
        mounted.push(wrapper);
    }

    const mounted: { unmount(): void }[] = [];
    afterEach(() => {
        for (const wrapper of mounted.splice(0)) wrapper.unmount();
    });

    it("stamps aria-modal=\"true\" on a modal dialog (the default)", async () => {
        await mountModal(undefined);
        const content = document.getElementById("modal-dialog")!;
        expect(content.getAttribute("role")).toBe("dialog");
        expect(content.getAttribute("aria-modal")).toBe("true");
    });

    it("omits aria-modal on :modal=\"false\"", async () => {
        await mountModal(false);
        const content = document.getElementById("modal-dialog")!;
        expect(content.hasAttribute("aria-modal")).toBe(false);
    });
});
