// The critic's round 2 copy of tools/bm5/probe-land.mjs, reading its pages from trees/c2-out.
// The 11.4.0 landing's witness for BM-5's two fixes, built from BM-5's round-4 probe:
// `ends` as BM-5 wrote it, `narrow` (a readout wider than its slider) and `boxless` (a
// slider under an element with no box of its own, or an inline one, with overflow: hidden),
// read on the lane's cure (lane) and the fix (fix), or on the head (head). One browser per run, a new context per
// cell, both closed in a finally; the static server stops on exit. Run through the guard:
//   guarded -- node probe4.mjs chromium --out results/r4-chromium.json
//   guarded -- node probe4.mjs chromium-old ...   (Chromium with its anchor read before
//     transforms, as Chromium 125 to 143 place an anchored layer)
//   guarded --exclusive webkit -- node probe4.mjs webkit ...
//   guarded -- node probe4.mjs firefox ...
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { extname, join, dirname } from "node:path";
import { chromium, webkit, firefox } from "playwright";

const here = new URL(".", import.meta.url).pathname;
const trees = join(here, "../../../trees/c2-out");
const args = process.argv.slice(2);
const engineName = args[0];
const flag = (name, dflt) => {
    const i = args.indexOf(`--${name}`);
    return i >= 0 ? args[i + 1] : dflt;
};
const onlyCells = flag("cells", "").split(",").filter(Boolean);
const states = flag("states", "lane,fix").split(",");
const themes = flag("themes", "light,dark").split(",");
const out = flag("out", `../../readings/bm5-${engineName}.json`);

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
function serve() {
    const server = createServer(async (req, res) => {
        const url = new URL(req.url, "http://x");
        const [, state, ...rest] = url.pathname.split("/");
        try {
            const body = await readFile(join(trees, `harness-${state}`, rest.join("/") || "harness.html"));
            res.writeHead(200, { "content-type": TYPES[extname(url.pathname)] ?? "application/octet-stream" });
            res.end(body);
        } catch {
            res.writeHead(404);
            res.end();
        }
    });
    return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

const engine = { chromium, "chromium-old": chromium, webkit, firefox }[engineName];
if (!engine) throw new Error(`no engine ${engineName}`);
const launch = engineName === "chromium-old" ? { args: ["--disable-blink-features=CSSAnchorWithTransforms"] } : {};
const DESKTOP = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const PHONE = {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    ...(engineName.startsWith("chromium") ? { isMobile: true } : {}),
};

async function pixels(page, points) {
    const png = (await page.screenshot({ type: "png" })).toString("base64");
    return page.evaluate(
        ({ png, points }) =>
            new Promise((ok) => {
                const img = new Image();
                img.onload = () => {
                    const c = document.createElement("canvas");
                    c.width = img.width;
                    c.height = img.height;
                    const g = c.getContext("2d");
                    g.drawImage(img, 0, 0);
                    ok(points.map(([x, y]) => [...g.getImageData(Math.round(x), Math.round(y), 1, 1).data].slice(0, 3)));
                };
                img.src = `data:image/png;base64,${png}`;
            }),
        { png, points },
    );
}
const dist = (a, b) => Math.round(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]));
const round = (v) => Math.round(v * 10) / 10;

// The track's centre less the root's, and whether the body floats.
const offset = (page) =>
    page.evaluate(() => {
        const root = document.querySelector(".glass-slider");
        const track = root?.querySelector(".slider-track");
        if (!root || !track) return null;
        const a = root.getBoundingClientRect();
        const b = track.getBoundingClientRect();
        // The root's content box: the track lies on it, padded roots aside.
        const s = getComputedStyle(root);
        const px = (v) => parseFloat(v) || 0;
        const cx = a.left + (px(s.paddingLeft) + px(s.borderLeftWidth) + a.width - px(s.paddingRight) - px(s.borderRightWidth)) / 2;
        const cy = a.top + a.height / 2;
        return {
            dx: Math.round((b.left + b.width / 2 - cx) * 10) / 10,
            dy: Math.round((b.top + b.height / 2 - cy) * 10) / 10,
            floating: root.querySelector(".slider-body")?.matches(":popover-open") ?? false,
        };
    });
const rootCentre = (page) =>
    page.evaluate(() => {
        const r = document.querySelector(".glass-slider").getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
    });
// Tab's mark: a key, then the thumb focused, as Tab does.
async function tabTo(page) {
    // A plate that focused the thumb on its own open (the Popover) did so by script, not by
    // Tab, so the focus is taken off first.
    await page.evaluate(() => document.activeElement?.blur());
    await page.keyboard.press("Shift");
    await page.evaluate(() => document.querySelector(".glass-slider .slider-thumb")?.focus());
}

const cells = {
    // Item 3. At 390 with a 16 px margin the readout stays on the screen and on the
    // slider at both ends of the travel.
    async ends({ page, open }) {
        const reading = {};
        let pass = true;
        for (const text of ["written", "ms"]) {
            for (const v of [0, 100]) {
                await open("ends", { v: String(v), text });
                await tabTo(page);
                await page.waitForTimeout(450);
                const r = await page.evaluate(() => {
                    const root = document.querySelector(".glass-slider").getBoundingClientRect();
                    const el = document.querySelector(".slider-readout");
                    if (!el || getComputedStyle(el).display === "none") return null;
                    const b = el.getBoundingClientRect();
                    return {
                        text: el.textContent,
                        left: Math.round(b.left * 10) / 10,
                        right: Math.round(b.right * 10) / 10,
                        rootLeft: root.left,
                        rootRight: root.right,
                        opacity: getComputedStyle(el).opacity,
                    };
                });
                const key = `${text}@${v}`;
                if (!r) {
                    reading[key] = "no readout";
                    pass = false;
                    continue;
                }
                const ok = r.left >= -0.5 && r.right <= 390.5 && r.left >= r.rootLeft - 0.5 && r.right <= r.rootRight + 0.5;
                reading[key] = { ...r, ok };
                if (!ok) pass = false;
            }
        }
        return { pass, reading };
    },

    // The ruling's witness: a 110 px slider at the end of a row with a 16 px margin at 390, saying "0 milliseconds" and "1000 milliseconds" (a capsule wider than the
    // band), under Tab, at 0 and at 100. Its readout must lie inside the row and the
    // viewport. At 1440 the row stands at the viewport's right edge.
    async narrow({ page, open, width }) {
        const reading = {};
        let pass = true;
        const vw = Number(width);
        for (const v of [0, 100]) {
            await open("narrowrow", { v: String(v) });
            await tabTo(page);
            await page.waitForTimeout(450);
            const r = await page.evaluate(() => {
                const root = document.querySelector(".glass-slider").getBoundingClientRect();
                const rb = document.querySelector(".narrow-row").getBoundingClientRect();
                const el = document.querySelector(".slider-readout");
                if (!el || getComputedStyle(el).display === "none") return null;
                const b = el.getBoundingClientRect();
                const r1 = (x) => Math.round(x * 10) / 10;
                return {
                    text: el.textContent,
                    left: r1(b.left), right: r1(b.right), width: r1(b.width),
                    rootLeft: r1(root.left), rootRight: r1(root.right),
                    rowLeft: r1(rb.left), rowRight: r1(rb.right),
                    opacity: getComputedStyle(el).opacity,
                };
            });
            const key = `@${v}`;
            if (!r) {
                reading[key] = "no readout";
                pass = false;
                continue;
            }
            const ok = r.width > r.rootRight - r.rootLeft && r.left >= -0.5 && r.right <= vw + 0.5 && r.left >= r.rowLeft - 0.5 && r.right <= r.rowRight + 0.5;
            reading[key] = { ...r, ok };
            if (!ok) pass = false;
        }
        return { pass, reading };
    },

    // The critic's note: under an element with no box of its own (display: contents) or an
    // inline one, each with overflow: hidden, a slider in use shows its fill as at rest. The
    // fill's centre pixel is read at rest and under Tab; the body's clip is read beside.
    async boxless({ page, open }) {
        const reading = {};
        let pass = true;
        for (const wrap of ["contents", "inline"]) {
            await open("boxless", { wrap, v: "60" });
            await page.waitForTimeout(300);
            const at = await page.evaluate(() => {
                const r = document.querySelector(".glass-slider .slider-range")?.getBoundingClientRect() ?? document.querySelector(".glass-slider").getBoundingClientRect();
                return [r.left + r.width / 2, r.top + r.height / 2];
            });
            const [rest] = await pixels(page, [at]);
            await tabTo(page);
            await page.waitForTimeout(450);
            const floating = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
            const clip = await page.evaluate(() => document.querySelector(".slider-body")?.style.getPropertyValue("--slider-body-clip") ?? null);
            const [use] = await pixels(page, [at]);
            const page0 = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
            const d = dist(rest, use);
            const ok = floating && d <= 40;
            reading[wrap] = { rest, use, step: d, floating, clip, page: page0, ok };
            if (!ok) pass = false;
        }
        return { pass, reading };
    },
};
cells.ends.forms = [["390", PHONE]];
cells.narrow.forms = [["390", PHONE], ["1440", DESKTOP]];
cells.boxless.forms = [["1440", DESKTOP], ["390", PHONE]];
const REDUCE = flag("reduce", "both");

const server = await serve();
const port = server.address().port;
const browser = await engine.launch({ headless: true, ...launch });
const version = browser.version();
console.log(`${engineName} ${version}`);
const results = [];
try {
    for (const [name, cell] of Object.entries(cells)) {
        if (onlyCells.length && !onlyCells.includes(name)) continue;
        for (const [width, contextOptions] of cell.forms ?? [["1440", DESKTOP], ["390", PHONE]]) {
            for (const theme of themes) {
                for (const state of states) for (const motion of REDUCE === "both" ? ["no-preference", "reduce"] : [REDUCE]) {
                    const context = await browser.newContext({ ...contextOptions, colorScheme: theme, reducedMotion: motion });
                    const page = await context.newPage();
                    const errors = [];
                    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                    const open = async (fx, extra = {}) => {
                        const q = new URLSearchParams({ fx, ...extra });
                        if (theme === "dark") q.set("dark", "");
                        await page.goto(`http://127.0.0.1:${port}/${state}/harness.html?${q}`);
                        await page.waitForSelector("body[data-ready]", { state: "attached" });
                        await page.waitForTimeout(150);
                    };
                    let row;
                    try {
                        const r = await cell({ page, open, theme, width, state });
                        row = { cell: name, engine: engineName, version, state, theme, width, motion, ...r, errors };
                    } catch (e) {
                        row = { cell: name, engine: engineName, state, theme, width, motion, pass: false, error: String(e).slice(0, 400), errors };
                    } finally {
                        await context.close();
                    }
                    results.push(row);
                    await mkdir(dirname(join(here, out)), { recursive: true });
                    await writeFile(join(here, out), JSON.stringify(results, null, 2));
                    console.log(`${row.pass ? "GREEN" : "RED  "} ${name} ${engineName} ${state} ${theme} ${width} ${motion} ${JSON.stringify(row.reading ?? row.error)}`);
                }
            }
        }
    }
} finally {
    await browser.close();
    server.close();
}
