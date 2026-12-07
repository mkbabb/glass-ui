// The Command's search row has two registers. Inline it is a FIELD on the Select
// trigger's register (`control-surface glass-control-edge`, its height and stadium); in a
// CommandDialog it is the plate's header (no field classes, a seam beneath). The paint,
// the palette's 18dvh seat and the empty row's place are read in the browser.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick } from "vue";
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandInput,
    CommandItem,
    CommandList,
} from "@glass/components/command";

const wrappers: Array<{ unmount: () => void }> = [];
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    document.body.innerHTML = "";
});

const rows = () => [
    h(CommandInput, { placeholder: "Find" }),
    h(CommandList, null, () => [
        h(CommandEmpty, null, () => "No match"),
        h(CommandItem, { value: "durham" }, () => "Durham"),
    ]),
];

describe("CommandInput's register", () => {
    it("is a field inline, on the Select trigger's register", () => {
        const w = mount(Command, { slots: { default: rows }, attachTo: document.body });
        wrappers.push(w);
        const row = w.get('[data-slot="command-input-wrapper"]');
        expect(row.attributes("data-register")).toBe("field");
        expect(row.classes()).toEqual(
            expect.arrayContaining(["command__input-wrapper", "control-surface", "glass-control-edge"]),
        );
    });

    it("is the plate's header in a CommandDialog", async () => {
        const w = mount(CommandDialog, {
            props: { open: true },
            slots: { default: rows },
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        wrappers.push(w);
        await nextTick();
        const row = document.querySelector('[data-slot="command-input-wrapper"]');
        expect(row?.getAttribute("data-register")).toBe("palette");
        expect(row?.classList.contains("control-surface")).toBe(false);
        expect(row?.classList.contains("glass-control-edge")).toBe(false);
        const plate = document.querySelector('[data-slot="dialog-content"]');
        expect(plate?.classList.contains("command-dialog__content")).toBe(true);
        // The plate's anchor is the stylesheet's, so the palette can seat itself.
        expect(plate?.classList.contains("top-1/2")).toBe(false);
        expect(plate?.classList.contains("left-1/2")).toBe(false);
    });
});
