// A segmented tab under 640 px reads at least 14 px, under a mouse and under a finger.
//
// The tab reads the caption step under 640 px (segmented.css), and the step floors at
// 14 px below 768 px whatever the pointer, and on touch at every width
// (tokens/light-dark.css). The touch floor lives in the coarse block itself, so a page
// that inlines that block after the sheet, restating the base floor ahead of it, as a
// critical-CSS slice does, keeps it on a phone. A REAL ENGINE, because the floors are
// media queries; the page is the source bytes of the token partials, the type scale and
// the tab's sheet.

import { readFileSync } from "node:fs";
import postcss from "postcss";
import { chromium, webkit, type Browser, type BrowserContextOptions } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const ROOT = readFileSync("src/styles/tokens.css", "utf8");
const TOKENS = [...ROOT.matchAll(/@import "\.\/(tokens\/[^"]+)";/g)]
    .map((m) => readFileSync(`src/styles/${m[1]}`, "utf8"))
    .join("\n");
const SCALE = readFileSync("src/styles/typography/scale.css", "utf8");
const TABS = readFileSync("src/components/tabs/styles/segmented.css", "utf8");
// The slice: the base floor and the coarse block alone, after the sheet.
let floor = "";
postcss
    .parse(readFileSync("src/styles/tokens/sizing.css", "utf8"))
    .walkDecls("--type-caption-floor", (d) => {
        floor = d.value;
    });
let coarse = "";
postcss
    .parse(readFileSync("src/styles/tokens/light-dark.css", "utf8"))
    .walkAtRules("media", (m) => {
        if (m.params === "(pointer: coarse)") coarse += m.toString();
    });
const SLICE = `:root { --type-caption-floor: ${floor}; }${coarse}`;

const PHONE = { width: 390, height: 844 };
const FINE: BrowserContextOptions = { viewport: PHONE };
const COARSE: BrowserContextOptions = {
    viewport: PHONE,
    hasTouch: true,
    isMobile: true,
};

let browser: Browser;

beforeAll(async () => {
    browser = await engine.launch();
}, 60_000);

afterAll(async () => {
    await browser?.close();
});

async function tabFont(options: BrowserContextOptions, slice = false) {
    const context = await browser.newContext(options);
    try {
        const page = await context.newPage();
        await page.setContent(
            `<meta name="viewport" content="width=device-width, initial-scale=1">` +
                `<style>${TOKENS}</style><style>${SCALE}</style><style>${TABS}</style>` +
                (slice ? `<style>${SLICE}</style>` : "") +
                `<div class="segmented-tabs">` +
                `<button class="segmented-tab">Rural</button></div>`,
        );
        return await page.evaluate(() => ({
            width: window.innerWidth,
            coarse: matchMedia("(pointer: coarse)").matches,
            px: parseFloat(
                getComputedStyle(document.querySelector(".segmented-tab")!).fontSize,
            ),
        }));
    } finally {
        await context.close();
    }
}

describe("a segmented tab at 390 px", () => {
    it("reads at least 14 px under a mouse", async () => {
        const r = await tabFont(FINE);
        expect(r).toMatchObject({ width: 390, coarse: false });
        expect(r.px).toBeGreaterThanOrEqual(14);
    });

    it("reads at least 14 px under a finger", async () => {
        const r = await tabFont(COARSE);
        expect(r).toMatchObject({ width: 390, coarse: true });
        expect(r.px).toBeGreaterThanOrEqual(14);
    });

    it("reads at least 14 px under a finger, behind a coarse slice", async () => {
        const r = await tabFont(COARSE, true);
        expect(r).toMatchObject({ width: 390, coarse: true });
        expect(r.px).toBeGreaterThanOrEqual(14);
    });
});
