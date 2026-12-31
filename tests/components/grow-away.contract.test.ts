// A plate that rests away from what was pressed: the first box, its glass before its cut, and what a Dialog, a Sheet and a Select keep of their markup. The travel is read in a browser.
import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, ref, type Component, type Ref } from "vue";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { arrives, firstBox, leaves, legs, says } from "@glass/components/_shared/overlay/grow-away";

const rect = (l: number, t: number, w: number, h: number) => ({ l, t, r: l + w, b: t + h });

describe("the first box", () => {
    it("is the part of a long row its record stands over, grown to twice the corner", () => {
        expect(firstBox(rect(170, 414, 1100, 44), rect(400, 170, 640, 560), 28)).toEqual(rect(400, 408, 640, 56));
    });
    it("is as much of a long row as its plate can cover, where the plate rests to one side", () => {
        expect(firstBox(rect(125, 408, 578, 56), rect(464, 305, 512, 289), 28)).toEqual(rect(191, 408, 512, 56));
    });
    it("is all of a card smaller than its plate", () => {
        expect(firstBox(rect(944, 150, 400, 280), rect(0, 0, 1440, 900), 16)).toEqual(rect(944, 150, 400, 280));
    });
    it("is round about the middle of a small mark", () => {
        expect(firstBox(rect(700, 420, 12, 12), rect(400, 170, 640, 560), 28)).toEqual(rect(678, 398, 56, 56));
    });
});

describe("a plate and what was pressed", () => {
    it("are not seen apart: whole over it before the cut opens, and carried once it is gone", () => {
        for (let q = 0; q <= 1.0001; q += 0.01) {
            if (arrives(q) < 0.95) expect(legs(q).inline).toBeLessThan(0.05);
            if (leaves(q) > 0.01) expect(legs(q).carry).toBe(0);
            // Nor are the words of both.
            expect(Math.min(leaves(q), says(q))).toBeLessThan(0.05);
        }
        expect(legs(1)).toEqual({ block: 1, inline: 1, carry: 1 });
    });
});

let open: Ref<boolean>;
let settled: string[];
const page = (props: object, Content: Component) => {
    settled = [];
    return mount(
        defineComponent({
            setup() {
                open = ref(false);
                return () =>
                    h(Dialog, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v), ...props }, () => [
                        h(DialogTrigger, { class: "opener" }, () => "Open"),
                        h(Content, { class: "site", onSettle: (x: string) => settled.push(x) }, () => h(DialogTitle, () => "Durham")),
                    ]);
            },
        }),
        { attachTo: document.body, global: { stubs: { teleport: false } } },
    );
};
const content = () => document.querySelector<HTMLElement>(".site");
afterEach(() => document.body.replaceChildren());

describe.each([["Dialog", DialogContent], ["Sheet", SheetContent]] as const)("a %s that grows", (_name, Content) => {
    it("keeps its role, writes no attribute of the prop, settles and leaves", async () => {
        const w = page({ grow: true }, Content);
        open.value = true;
        await flushPromises();
        expect(content()!.getAttribute("role")).toBe("dialog");
        expect(content()!.hasAttribute("data-origin")).toBe(true);
        expect(document.querySelector("[grow]")).toBeNull();
        open.value = false;
        await flushPromises();
        expect(content()).toBeNull();
        expect(document.querySelector("[data-grow-lent]")).toBeNull();
        expect(settled.at(-1)).toBe("closed");
        w.unmount();
    });
    it("does not grow without `grow` or an `origin`", async () => {
        const w = page({}, Content);
        open.value = true;
        await flushPromises();
        expect(content()!.hasAttribute("data-origin")).toBe(false);
        w.unmount();
    });
});
