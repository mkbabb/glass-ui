// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from "vitest";
import { readFit } from "@glass/components/dock/composables/useDockFit";

// Seven seats of 40 px, 48 apart, in a side dock's run with an 8 px pad at each end: 344 px in all.
describe("a side dock's fit", () => {
    const set = (el: HTMLElement, props: Record<string, unknown>) => {
        for (const [name, value] of Object.entries(props)) Object.defineProperty(el, name, { configurable: true, value });
    };
    const read = (port: number) => {
        const root = document.createElement("div");
        const run = document.createElement("div");
        run.style.setProperty("scroll-padding-block-start", "8px");
        // A pad of the run's own at its sides is no part of its length.
        run.style.paddingInlineStart = "24px";
        set(run, { clientHeight: port });
        for (let i = 0; i < 7; i++) {
            const seat = document.createElement("button");
            set(seat, { offsetParent: run, offsetTop: 8 + i * 48, offsetHeight: 40 });
            run.append(seat);
        }
        root.append(run);
        document.body.append(root);
        return { fits: readFit(root, run, true).fits, window: run.style.getPropertyValue("--_dock-run-window") };
    };
    afterEach(() => document.body.replaceChildren());

    it("shows every seat while both end pads are whole", () => {
        expect(read(344)).toEqual({ fits: true, window: "" });
    });
    it("shows a seat fewer and does not eat into the pads", () => {
        expect(read(330)).toEqual({ fits: false, window: "280px" });
    });
});
