// Under a coarse pointer every Slider thumb is a target the touch floor wide.
//
// The thumb paints at the band's height (20 px at md); its `::after` is the target, the
// floor wide (44 px) and as tall as the box. It reaches `p·slop` before the thumb and
// `(1 − p)·slop` after it, so it stays inside the box at either end of the travel,
// and it paints nothing. A single thumb has one, and so has each end of a range. A REAL
// ENGINE, because the target is a media query and a pseudo-element's box. The sheet moves
// a thumb to `p·(W − H)` along the track and its target the `p·slop` back, each by
// `translate`, so the target's box is read with its own shift.

import { readFileSync } from "node:fs";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const SIZING = readFileSync("src/styles/tokens/sizing.css", "utf8");
const SLIDER = readFileSync("src/components/slider/styles.css", "utf8");
const W = 144;

const thumb = (p: number) =>
    `<span class="slider-thumb" style="position:absolute; inset-block-start:12px; ` +
    `inset-inline-start:calc(${p} * (100% - 20px)); --slider-p:${p}"></span>`;
const slider = (id: string, ps: number[]) =>
    `<div class="glass-slider" id="${id}" data-size="md"` +
    `${ps.length > 1 ? " data-range" : ""}` +
    ` style="inline-size:${W}px"><span class="slider-track"></span>` +
    `${ps.map(thumb).join("")}</div>`;

let browser: Browser;
let page: Page;

beforeAll(async () => {
    browser = await engine.launch();
    const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
    });
    page = await context.newPage();
    await page.setContent(
        `<meta name="viewport" content="width=device-width, initial-scale=1">` +
            `<style>${SIZING}</style><style>${SLIDER}</style>` +
            `<div style="display:grid; gap:40px; padding:40px">` +
            slider("start", [0]) +
            slider("mid", [0.5]) +
            slider("end", [1]) +
            slider("range", [0, 1]) +
            `</div>`,
    );
}, 60_000);

afterAll(async () => {
    await browser?.close();
});

/** Each thumb's painted size, its target's size, and what lies 18 px to either side. */
async function targets(id: string) {
    return page.evaluate((sliderId) => {
        const root = document.getElementById(sliderId)!;
        const box = root.getBoundingClientRect();
        return [...root.querySelectorAll(".slider-thumb")].map((t) => {
            const b = t.getBoundingClientRect();
            const a = getComputedStyle(t, "::after");
            // The target's box, moved along the track by its own `translate`.
            const shift = a.translate === "none" ? 0 : parseFloat(a.translate);
            const left = b.left + parseFloat(a.left) + shift;
            const right = b.right - parseFloat(a.right) + shift;
            const cy = b.top + b.height / 2;
            const at = (x: number) =>
                document.elementFromPoint(x, cy)?.closest(".slider-thumb") === t;
            return {
                painted: b.width,
                width: right - left,
                inside: left >= box.left - 0.5 && right <= box.right + 0.5,
                before: at(Math.max(box.left + 1, b.left + b.width / 2 - 18)),
                after: at(Math.min(box.right - 1, b.left + b.width / 2 + 18)),
                matches: matchMedia("(pointer: coarse)").matches,
            };
        });
    }, id);
}

describe("a Slider thumb under a coarse pointer", () => {
    it.each(["start", "mid", "end", "range"])(
        "%s: a 44 px target inside the box",
        async (id) => {
            for (const t of await targets(id)) {
                expect(t.matches).toBe(true);
                expect(t.painted).toBe(20);
                expect(t.width).toBeCloseTo(44, 1);
                expect(t.inside).toBe(true);
                expect(t.before && t.after).toBe(true);
            }
        },
    );
});
