// Three corner radii a page: each demo story at 1440, counting the distinct radii its own
// content paints. A pill counts once, whatever its size, and the dock is not a story's own.
// A corner the law derives from another is not counted: 8 against a plate's pad, a room's 28
// (the surface and the mark), a tick box's 4, and a square box at a quarter of its side.
// The stories over three are listed; another one fails here until it is ruled.
//
// It reads the built demo (`npm run demo:dist:build`, which `scripts/release.sh` runs first).

import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join } from "node:path";
import { chromium, type Browser, type Page } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";

const DIST = join(process.cwd(), "dist-demo");
const BUDGET = 3;
const OVER = [
    "/containers/command",
    "/containers/configurator",
    // Its menu is open in the page's own `<main>`, so a checked row's round dot counts.
    "/containers/dropdown-menu",
    "/data/timeline",
    "/dock/nav",
    "/forms/chip",
    "/foundations/colors",
    "/foundations/radii",
    "/motion/deck",
    "/motion/scroll",
    "/motion/springs",
    "/navigation/toc-tracking",
    "/substrates/aurora",
    "/substrates/blob",
    "/substrates/constellation",
    "/substrates/fourier-field",
];
const SECTIONS =
    "foundations display forms containers data feedback navigation motion substrates compositions dock";
const TYPES: Record<string, string> = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".svg": "image/svg+xml",
    ".json": "application/json",
};

let server: Server;
let browser: Browser;
let page: Page;
let url: string;

beforeAll(async () => {
    if (!existsSync(join(DIST, "index.html")))
        throw new Error("dist-demo/ is not built: run `npm run demo:dist:build` first");
    server = createServer((request, response) => {
        let file = join(DIST, decodeURIComponent(request.url!.split("?")[0]!));
        if (!existsSync(file) || statSync(file).isDirectory()) file = join(DIST, "index.html");
        response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
        createReadStream(file).pipe(response);
    });
    await new Promise<void>((ready) => server.listen(0, "127.0.0.1", ready));
    url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    browser = await chromium.launch();
    const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        reducedMotion: "reduce",
    });
    page = await context.newPage();
});

afterAll(async () => {
    await browser?.close();
    server?.closeAllConnections();
    server?.close();
});

/** The distinct radii the story's own content paints. */
const radii = () =>
    page.evaluate(() => {
        const seen = new Set<string>();
        for (const el of document.querySelector("main")!.querySelectorAll<HTMLElement>("*")) {
            const style = getComputedStyle(el);
            if (!el.getClientRects().length || el.closest(".glass-dock")) continue;
            const paints =
                style.backgroundColor !== "rgba(0, 0, 0, 0)" ||
                style.backgroundImage !== "none" ||
                style.borderTopWidth !== "0px" ||
                style.boxShadow !== "none";
            const radius = style.borderTopLeftRadius;
            if (!paints || radius === "0px") continue;
            const half = Math.min(el.offsetHeight || Infinity, el.offsetWidth || Infinity) / 2;
            const round = radius.endsWith("%") || parseFloat(radius) >= half - 0.5;
            const drawn = Math.round(parseFloat(radius));
            const plate = el.parentElement?.closest('.card, .glass-overlay-plate, [data-slot="dialog-content"], [data-slot="sheet-content"], .configurator-shell');
            const square = Math.abs(el.offsetWidth - el.offsetHeight) < 1;
            if (!round && ((drawn === 8 && plate) || drawn === 28 || (drawn === 4 && square && el.offsetWidth <= 24))) continue;
            if (!round && square && Math.abs(drawn - el.offsetWidth / 4) < 1) continue;
            seen.add(round ? "round" : `${drawn}px`);
        }
        return [...seen].sort();
    });

it("a story draws three radii or fewer, and the listed ones alone draw more", { timeout: 240_000 }, async () => {
    const stories = new Set<string>();
    for (const section of SECTIONS.split(" ")) {
        await page.goto(`${url}/${section}`);
        await page.waitForTimeout(700);
        const links = await page.evaluate(() =>
            [...document.querySelectorAll<HTMLAnchorElement>("a[href]")].map((a) => new URL(a.href).pathname),
        );
        for (const link of links) if (/^\/[\w-]+\/[\w-]+$/.test(link)) stories.add(link);
    }
    expect(stories.size).toBeGreaterThan(50);
    const over: Record<string, string[]> = {};
    for (const story of stories) {
        await page.goto(url + story);
        await page.waitForTimeout(650);
        const drawn = await radii();
        if (drawn.length > BUDGET) over[story] = drawn;
    }
    const added = Object.entries(over).filter(([story]) => !OVER.includes(story));
    expect(added).toEqual([]);

    // The count sees a planted page of four.
    await page.goto(`${url}/display/card`);
    await page.waitForTimeout(650);
    await page.evaluate(() => {
        for (const px of [3, 7, 19, 29]) {
            const el = document.createElement("div");
            el.style.cssText = `width:90px;height:90px;background:red;border-radius:${px}px`;
            document.querySelector("main")!.append(el);
        }
    });
    expect((await radii()).length).toBeGreaterThan(BUDGET);
});
