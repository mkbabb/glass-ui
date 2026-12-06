// tile.mjs <engine> <origin> <out.json>: the Substrates card's corners on / and /substrates.
// For each card corner, the first step along the diagonal (k, k) from the box's corner
// whose pixel leaves the ground outside the card by more than 24/255 on any channel. A
// rounded 24 px corner leaves near k = 7 (24 * (1 - 1/sqrt 2)); a square one at 0 or 1.
// One browser per run, a context per cell, both closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";

const [engine, origin, out] = process.argv.slice(2);
const CELLS = [
    { name: "1440-light", viewport: { width: 1440, height: 900 }, scheme: "light" },
    { name: "1440-dark", viewport: { width: 1440, height: 900 }, scheme: "dark" },
    { name: "390-light", viewport: { width: 390, height: 844 }, scheme: "light", touch: true },
    { name: "390-dark", viewport: { width: 390, height: 844 }, scheme: "dark", touch: true },
];
const PAGES = [
    { path: "/", card: "/substrates" },
    { path: "/substrates", card: "/substrates/aurora" },
];

function corners(png, pad) {
    const px = (x, y) => {
        const i = (png.width * y + x) << 2;
        return [png.data[i], png.data[i + 1], png.data[i + 2]];
    };
    const w = png.width - 2 * pad;
    const h = png.height - 2 * pad;
    const spec = {
        tl: [pad, pad, 1, 1],
        tr: [pad + w - 1, pad, -1, 1],
        bl: [pad, pad + h - 1, 1, -1],
        br: [pad + w - 1, pad + h - 1, -1, -1],
    };
    const outv = {};
    for (const [key, [x0, y0, dx, dy]] of Object.entries(spec)) {
        const ground = px(x0 - 3 * dx, y0 - 3 * dy);
        let k = 0;
        for (; k < 16; k++) {
            const p = px(x0 + k * dx, y0 + k * dy);
            if (Math.max(...p.map((c, j) => Math.abs(c - ground[j]))) > 24) break;
        }
        outv[key] = k;
    }
    // the tile's own pixel at the top edge's middle, against the ground: the plate is painted there
    const mid = px(pad + (w >> 1), pad + 2);
    const ground = px(pad + (w >> 1), pad - 3);
    outv.topMidDelta = Math.max(...mid.map((c, j) => Math.abs(c - ground[j])));
    return outv;
}

const browser = await (engine === "webkit" ? webkit : chromium).launch();
const rows = [];
try {
    for (const cell of CELLS) {
        const context = await browser.newContext({
            viewport: cell.viewport,
            colorScheme: cell.scheme,
            hasTouch: Boolean(cell.touch),
            isMobile: engine === "chromium" && Boolean(cell.touch),
            deviceScaleFactor: 1,
        });
        try {
            for (const pg of PAGES) {
                const page = await context.newPage();
                await page.goto(origin + pg.path, { waitUntil: "load" });
                const card = page.locator(`[data-story-card][data-route-window="${pg.card}"]`);
                await card.waitFor({ state: "visible", timeout: 15000 });
                await card.scrollIntoViewIfNeeded();
                await page.mouse.move(2, 2);
                await page.waitForTimeout(2500);
                const box = await card.boundingBox();
                const pad = 6;
                const clip = { x: Math.round(box.x) - pad, y: Math.round(box.y) - pad, width: Math.round(box.width) + 2 * pad, height: Math.round(box.height) + 2 * pad };
                const png = PNG.sync.read(await page.screenshot({ clip }));
                const radius = await card.evaluate((el) => getComputedStyle(el).borderTopLeftRadius);
                const canvas = await card.evaluate((el) => {
                    const c = el.querySelector("canvas");
                    return c ? `${c.width}x${c.height}` : "none";
                });
                rows.push({ engine, cell: cell.name, page: pg.path, state: "rest", card: pg.card, radius, canvas, box: { w: Math.round(box.width), h: Math.round(box.height) }, ...corners(png, pad) });
                writeFileSync(out.replace(/\.json$/, `-${cell.name}-${pg.path === "/" ? "home" : "substrates"}.png`), PNG.sync.write(png));
                if (!cell.touch) {
                    // Hovered: the card lifts 2 px and its Aurora runs. Read 60 ms into the lift
                    // and again once the field has run for 1.5 s, on the lifted box.
                    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
                    for (const [state, wait] of [["hover-60ms", 60], ["hover-running", 1500]]) {
                        await page.waitForTimeout(wait);
                        const b = await card.boundingBox();
                        const c2 = { x: Math.round(b.x) - pad, y: Math.round(b.y) - pad, width: Math.round(b.width) + 2 * pad, height: Math.round(b.height) + 2 * pad };
                        const p2 = PNG.sync.read(await page.screenshot({ clip: c2 }));
                        rows.push({ engine, cell: cell.name, page: pg.path, state, card: pg.card, radius, canvas, box: { w: Math.round(b.width), h: Math.round(b.height) }, ...corners(p2, pad) });
                        writeFileSync(out.replace(/\.json$/, `-${cell.name}-${pg.path === "/" ? "home" : "substrates"}-${state}.png`), PNG.sync.write(p2));
                    }
                }
                await page.close();
            }
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(rows, null, 1));
for (const r of rows) console.log(`${r.engine} ${r.cell} ${r.page.padEnd(12)} ${r.state.padEnd(13)} radius ${r.radius} canvas ${r.canvas} tl ${r.tl} tr ${r.tr} bl ${r.bl} br ${r.br} topMid ${r.topMidDelta}`);
