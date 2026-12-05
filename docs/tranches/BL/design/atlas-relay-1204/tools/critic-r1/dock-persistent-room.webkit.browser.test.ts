// The room between a persistent region and the run is one length in both postures.
//
// The run's clip reaches the ring reserve past its slot, so the slot beside a persistent
// region keeps at least that much room. When the open dock kept the family gap plus the
// reserve and the folded dock the gap alone, every dock that opened grew by the reserve,
// and an end-anchored dock slid its leading persistent seats by it from under a resting
// pointer. The room is now the larger of the gap and the reserve, folded and open.
//
// A REAL ENGINE, because the witness is a resolved length: happy-dom drops every `@layer`
// block and resolves no `round()` or `max()`. The page is the bundled Chromium Playwright
// installs; the CSS is run.css's source bytes, with the lengths it reads (the gap, the
// ring's reach and the pads) set on the dock as the density rungs and ring tokens set them.

import { readFileSync } from "node:fs";
import { webkit, type Browser, type Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const RUN = readFileSync("src/components/dock/styles/run.css", "utf8");

const dock = (id: string, cls: string, gap: number) =>
    `<div id="${id}" class="glass-dock ${cls}" style="--dock-layer-gap:${gap}px;--dock-ring-reserve:4px;` +
    `--dock-padding-inline:8px;--dock-padding-block:6px"><div class="dock-controls">` +
    `<div class="dock-persistent dock-persistent-start"></div><div class="dock-layers"></div>` +
    `<div class="dock-persistent dock-persistent-end"></div></div></div>`;

const GAPS = [6, 4, 3];
const BODY = GAPS.flatMap((gap) => [
    dock(`h-folded-${gap}`, "collapsed", gap),
    dock(`h-open-${gap}`, "expanded", gap),
    dock(`v-folded-${gap}`, "vertical collapsed", gap),
    dock(`v-open-${gap}`, "vertical expanded", gap),
]).join("");

let browser: Browser;
let page: Page;

beforeAll(async () => {
    browser = await webkit.launch();
    page = await browser.newPage();
    await page.setContent(`<style>${RUN}</style>${BODY}`);
}, 60_000);

afterAll(async () => {
    await browser?.close();
});

/** The layers' used margins on the dock's scroll axis, start and end, in px. */
async function room(id: string) {
    return page.evaluate((dockId) => {
        const root = document.getElementById(dockId)!;
        const cs = getComputedStyle(root.querySelector(".dock-layers")!);
        const vertical = root.classList.contains("vertical");
        return [
            parseFloat(vertical ? cs.marginTop : cs.marginLeft),
            parseFloat(vertical ? cs.marginBottom : cs.marginRight),
        ];
    }, id);
}

describe("The room beside a persistent region", () => {
    for (const axis of ["h", "v"] as const) {
        for (const gap of GAPS) {
            it(`${axis === "h" ? "horizontal" : "vertical"}, a ${gap} px gap: the same room folded and open, never under the ring's reach`, async () => {
                const folded = await room(`${axis}-folded-${gap}`);
                const open = await room(`${axis}-open-${gap}`);
                expect(open).toEqual(folded);
                expect(open).toEqual([Math.max(gap, 4), Math.max(gap, 4)]);
            });
        }
    }
});
