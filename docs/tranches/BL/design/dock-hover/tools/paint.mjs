// paint.mjs <chromium|webkit> <out.json> [target,...]
//
// Where the hover paints on the invitation's dock. For each seat: the dock photographed at rest and with the mouse
// resting on the seat (450 ms, past the 200 ms tint), the two compared pixel by pixel, and the changed region's
// box read against the plate and the seat: how far its top sits below the plate's top and its bottom above the
// plate's bottom, and its centre against the plate's centre and the seat's. With the seat's own computed
// background-clip and padding. Targets: `preview` (127.0.0.1:4180, read-only) and `base`/`cure` (the witness
// page's invitation, v=refine). 1440 and 390, light and dark. One browser per run, a context per cell.
import { chromium, webkit } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { PNG } from "pngjs";

const [engineName = "chromium", outPath = "paint.json", targetArg = "preview,base"] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const HERE = new URL(".", import.meta.url).pathname;
const TREES = join(HERE, "..", "trees");
const TARGETS = { base: join(TREES, "page-base-2", "dist"), cure: join(TREES, "page-cure-2", "dist") };
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

async function url(ctx, target) {
    if (target === "preview") return "http://127.0.0.1:4180/";
    await ctx.route(`http://${target}.dock.test/**`, async (r) => {
        let path = normalize(decodeURIComponent(new URL(r.request().url()).pathname)).replace(/^\/+/, "") || "index.html";
        try {
            await r.fulfill({ status: 200, body: await readFile(join(TARGETS[target], path)), contentType: TYPES[extname(path)] ?? "application/octet-stream" });
        } catch {
            await r.fulfill({ status: 404, body: "" });
        }
    });
    return `http://${target}.dock.test/?page=invite&v=refine`;
}

function diffBox(a, b, threshold = 24) {
    const A = PNG.sync.read(a);
    const B = PNG.sync.read(b);
    let x0 = Infinity, y0 = Infinity, x1 = -1, y1 = -1, n = 0;
    for (let y = 0; y < A.height; y++) {
        for (let x = 0; x < A.width; x++) {
            const i = (y * A.width + x) * 4;
            const d = Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]);
            if (d > threshold) {
                n++;
                if (x < x0) x0 = x;
                if (y < y0) y0 = y;
                if (x > x1) x1 = x;
                if (y > y1) y1 = y;
            }
        }
    }
    return n ? { x0, y0, x1: x1 + 1, y1: y1 + 1, n } : null;
}

const browser = await engine.launch({ headless: true });
const rows = [{ engine: engineName, version: browser.version() }];
try {
    for (const target of targetArg.split(",")) {
        for (const w of [1440, 390]) {
            for (const scheme of ["light", "dark"]) {
                const scale = 2;
                const ctx = await browser.newContext({ viewport: { width: w, height: w === 1440 ? 900 : 844 }, deviceScaleFactor: scale, colorScheme: scheme, reducedMotion: "reduce" });
                try {
                    const page = await ctx.newPage();
                    await page.goto(await url(ctx, target), { waitUntil: "load" });
                    await page.waitForSelector(".glass-dock");
                    await sleep(target === "preview" ? 3000 : 600);
                    const geo = await page.evaluate(() => {
                        const r = (el) => { const b = el.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; };
                        const root = document.querySelector(".glass-dock");
                        const seats = [...root.querySelectorAll(".dock-run > :is(a, button), .dock-persistent > :is(a, button)")].map((el) => {
                            const s = getComputedStyle(el);
                            return { name: el.getAttribute("aria-label") || el.textContent.trim(), box: r(el), clip: s.backgroundClip, pad: [s.paddingTop, s.paddingBottom], cls: el.className };
                        });
                        return { plate: r(root.querySelector(".dock-plate")), root: r(root), seats };
                    });
                    const [pl, pt, pr, pb] = geo.plate;
                    const clip = { x: Math.max(0, pl - 12), y: Math.max(0, pt - 12), width: pr - pl + 24, height: pb - pt + 24 };
                    await page.mouse.move(clip.x + clip.width / 2, Math.max(4, clip.y - 160));
                    await sleep(400);
                    const restShot = await page.screenshot({ clip, animations: "disabled" });
                    for (const seat of geo.seats) {
                        const c = { x: (seat.box[0] + seat.box[2]) / 2, y: (seat.box[1] + seat.box[3]) / 2 };
                        await page.mouse.move(c.x, c.y, { steps: 4 });
                        await sleep(450);
                        const shot = await page.screenshot({ clip, animations: "disabled" });
                        const box = diffBox(restShot, shot);
                        const after = await page.evaluate(() => {
                            const b = document.querySelector(".glass-dock .dock-plate").getBoundingClientRect();
                            return [b.left, b.top, b.right, b.bottom];
                        });
                        let read = null;
                        if (box) {
                            const top = clip.y + box.y0 / scale, bottom = clip.y + box.y1 / scale;
                            read = {
                                changed: [clip.x + box.x0 / scale, top, clip.x + box.x1 / scale, bottom].map((v) => Math.round(v * 10) / 10),
                                pixels: box.n,
                                belowPlateTop: Math.round((top - pt) * 10) / 10,
                                abovePlateBottom: Math.round((pb - bottom) * 10) / 10,
                                centreBelowPlateCentre: Math.round(((top + bottom) / 2 - (pt + pb) / 2) * 10) / 10,
                                centreBelowSeatCentre: Math.round(((top + bottom) / 2 - (seat.box[1] + seat.box[3]) / 2) * 10) / 10,
                            };
                        }
                        rows.push({ target, w, scheme, seat: seat.name, clip: seat.clip, pad: seat.pad, seatBox: seat.box, plate: geo.plate, plateAfter: after, read });
                        console.log(`${target} ${w} ${scheme} ${seat.name}: ${JSON.stringify(read)} clip ${seat.clip} pad ${seat.pad}`);
                        await page.mouse.move(clip.x + clip.width / 2, Math.max(4, clip.y - 160), { steps: 4 });
                        await sleep(350);
                    }
                } finally {
                    await ctx.close();
                }
            }
        }
    }
} finally {
    await browser.close();
    await writeFile(outPath, JSON.stringify(rows, null, 1));
}
