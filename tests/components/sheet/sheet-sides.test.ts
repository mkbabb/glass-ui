// `start` and `end` are the window's left and right by the direction the sheet is drawn in. The
// stylesheet, the slide and the drag all read the one edge the sheet writes, `data-edge`.
import { mount } from "@vue/test-utils";
import { h, nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";

import { Dialog, DialogTitle } from "@glass/components/dialog";
import * as surface from "@glass/components/sheet";
import { edgeOf } from "@glass/components/sheet/motion";

const { SheetContent } = surface;
const plate = () => document.querySelector<HTMLElement>('[data-slot="sheet-content"]')!;
/** happy-dom gives a `dir` no `direction`, so both are written. */
const turn = (dir: string) => {
    document.body.style.direction = dir;
    document.documentElement.dir = dir;
};
let shown: ReturnType<typeof mount> | undefined;

async function open(props: Record<string, unknown>) {
    shown = mount({ render: () => h(Dialog, { open: true }, () => h(SheetContent, { motion: "off", ...props }, () => h(DialogTitle, () => "Layers"))) }, { attachTo: document.body, global: { stubs: { teleport: false } } });
    await nextTick();
    await nextTick();
    return plate();
}

afterEach(() => {
    shown?.unmount();
    turn("ltr");
    document.body.innerHTML = "";
});

describe("a Sheet's side", () => {
    it("is an edge by the direction", () => {
        expect((["start", "end", "top", "bottom"] as const).map((s) => [edgeOf(s, false), edgeOf(s, true)])).toEqual([
            ["left", "right"],
            ["right", "left"],
            ["top", "top"],
            ["bottom", "bottom"],
        ]);
    });

    it.each([
        ["end by default", {}, "ltr", "end", "right"],
        ["start", { side: "start" }, "ltr", "start", "left"],
        ["end, right to left", {}, "rtl", "end", "left"],
        ["start, right to left", { side: "start" }, "rtl", "start", "right"],
        ["end, with a dir of its own", { dir: "rtl" }, "ltr", "end", "left"],
    ])("%s", async (_, props, dir, side, edge) => {
        turn(dir);
        const el = await open(props);
        expect([el.dataset.side, el.dataset.edge]).toEqual([side, edge]);
        expect(el.classList.contains(edge === "left" ? "border-r" : "border-l")).toBe(true);
    });

    it("goes to the other edge as the page turns", async () => {
        const el = await open({});
        expect(el.dataset.edge).toBe("right");
        turn("rtl");
        await new Promise((resolve) => setTimeout(resolve));
        await nextTick();
        expect(plate().dataset.edge).toBe("left");
    });

    it("exports the Sheet, the scrim's two laws and nothing of its engine", () => {
        expect(Object.keys(surface).sort()).toEqual(["SheetContent", "scrimDetentOpacity", "scrimOpacity"]);
    });
});
