// Under a coarse pointer every Slider thumb is a target the touch floor wide.
//
// The thumb paints at the band's height (20 px at md) and the box is that tall too; its
// `::after` is the target, 44 px each way. It reaches `p·slop` before the thumb and
// `(1 − p)·slop` after it, so it stays inside the box at either end of the travel,
// and it paints nothing. A single thumb has one, and so has each end of a range. A REAL
// ENGINE, because the target is a media query and a pseudo-element's box. The sheet moves
// a thumb to `p·(W − H)` along the track by `translate`, and its target is placed round it
// by insets alone, so a mark a site draws in that pseudo is never shifted.

import { readFileSync } from "node:fs";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const SIZING = readFileSync("src/styles/tokens/sizing.css", "utf8");
const SLIDER = readFileSync("src/components/slider/styles.css", "utf8");
const RESPONSIVE = readFileSync("src/styles/utilities/responsive.css", "utf8");
const W = 144;

const thumb = (p: number) =>
    `<span class="slider-thumb" style="position:absolute; inset-block-start:0; ` +
    `inset-inline-start:calc(${p} * (100% - 20px)); --slider-p:${p}"></span>`;
const slider = (id: string, ps: number[]) =>
    `<div class="glass-slider" id="${id}" data-size="md" data-control-target` +
    `${ps.length > 1 ? " data-range" : ""}` +
    ` style="inline-size:${W}px"><glass-hit></glass-hit><span class="slider-track"></span>` +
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
            `<style>${SIZING}</style><style>${RESPONSIVE}</style><style>${SLIDER}</style>` +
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
            const left = b.left + parseFloat(a.left);
            const right = b.right - parseFloat(a.right);
            const cy = b.top + b.height / 2;
            const at = (x: number) =>
                document.elementFromPoint(x, cy)?.closest(".slider-thumb") === t;
            return {
                painted: b.width,
                translate: a.translate,
                width: right - left,
                inside: left >= box.left - 0.5 && right <= box.right + 0.5,
                before: at(Math.max(box.left + 1, b.left + b.width / 2 - 18)),
                after: at(Math.min(box.right - 1, b.left + b.width / 2 + 18)),
                box: box.height,
                // On the thumb, above and below the band, and on the bare track beside it.
                tall: [-20, 20].every((d) => {
                    const hit = document.elementFromPoint(b.left + b.width / 2, cy + d);
                    return hit?.closest(".slider-thumb") === t;
                }),
                track: [-20, 20].every((d) =>
                    [0.25, 0.75].every((f) =>
                        root.contains(document.elementFromPoint(box.left + f * box.width, cy + d)),
                    ),
                ),
                matches: matchMedia("(pointer: coarse)").matches,
            };
        });
    }, id);
}

describe("a Slider thumb under a coarse pointer", () => {
    it.each(["start", "mid", "end", "range"])(
        "%s: a 44 px target, inside the box along the track",
        async (id) => {
            for (const t of await targets(id)) {
                expect(t.matches).toBe(true);
                expect(t.painted).toBe(20);
                expect(t.translate).toBe("none");
                expect(t.box).toBe(20);
                expect(t.tall && t.track).toBe(true);
                expect(t.width).toBeCloseTo(44, 1);
                expect(t.inside).toBe(true);
                expect(t.before && t.after).toBe(true);
            }
        },
    );
});
