// probe.mjs <engine> <out.json> <cells>: the critic's witness of the capsule (round 1).
// One browser per run, a new context per cell; page, context and browser closed in finally.
// The page is critic-dist (critic/slim) served by Playwright's router. Cells:
//   edge     the seam edge ink at rest open, light and dark, and at frame 3 of an expand.
//   rm       Reduce Motion, end and centred: per frame of an expand and a fold, the root's box
//            and cast, the capsule plate's strength, the copies, and the capsule area's pixels.
//   tracker  collapse=false (the tracker's dock): the split at rest, a press on the switch.
//   leave    hover dock: open, press the switch, leave at once: open or folded after.
//   twin     folded rest, #capsule against a #persistent-end twin: the plate's paint.
//   pad      folded hover dock: the pointer on the capsule's block pad, then the summary's.
//   inflight hover dock: a press on the switch while the expand is in flight.
//   stage    the demo's capsule stage, centred and end: open, then folded by the idle window.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";

const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", process.env.DIST ?? "critic-dist");
const [engine = "chromium", outPath, cellArg = "edge"] = process.argv.slice(2);
const cells = cellArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(browser, query, { width = 1440, rm = "no-preference", scheme = "light", touch = false } = {}) {
    const ctx = await browser.newContext({
        viewport: { width, height: width < 600 ? 844 : 900 },
        deviceScaleFactor: 1,
        reducedMotion: rm,
        colorScheme: scheme,
        hasTouch: touch,
    });
    await ctx.route("http://critic.test/**", (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(DIST, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
    const page = await ctx.newPage();
    await page.goto(`http://critic.test/slim/?${query}${scheme === "dark" ? "&scheme=dark" : ""}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error ?? null);
    if (err) throw new Error(err);
    return { ctx, page };
}

// A small PNG reader (8-bit RGB/RGBA, not interlaced), for the luminance of a clip.
function png(buf) {
    let i = 8, w = 0, h = 0, ct = 0;
    const idat = [];
    while (i < buf.length) {
        const len = buf.readUInt32BE(i);
        const type = buf.toString("ascii", i + 4, i + 8);
        const data = buf.subarray(i + 8, i + 8 + len);
        if (type === "IHDR") { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ct = data[9]; }
        if (type === "IDAT") idat.push(data);
        i += 12 + len;
    }
    const bpp = ct === 6 ? 4 : 3;
    const raw = inflateSync(Buffer.concat(idat));
    const out = Buffer.alloc(w * h * bpp);
    const stride = w * bpp;
    for (let y = 0; y < h; y++) {
        const f = raw[y * (stride + 1)];
        const row = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
        for (let x = 0; x < stride; x++) {
            const a = x >= bpp ? out[y * stride + x - bpp] : 0;
            const b = y > 0 ? out[(y - 1) * stride + x] : 0;
            const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
            let v = row[x];
            if (f === 1) v += a;
            else if (f === 2) v += b;
            else if (f === 3) v += (a + b) >> 1;
            else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
            out[y * stride + x] = v & 255;
        }
    }
    let n = 0, s = 0, s2 = 0;
    for (let p = 0; p < w * h; p++) {
        const L = 0.2126 * out[p * bpp] + 0.7152 * out[p * bpp + 1] + 0.0722 * out[p * bpp + 2];
        n++; s += L; s2 += L * L;
    }
    const mean = s / n;
    return { mean: +mean.toFixed(2), sd: +Math.sqrt(Math.max(0, s2 / n - mean * mean)).toFixed(2) };
}

const READ = `() => {
    const root = document.querySelector('.glass-dock');
    const main = root.querySelector(':scope > .dock-plate:not([data-copy])');
    const cp = root.querySelector('.dock-capsule-plate:not([data-copy])');
    const region = root.querySelector('.dock-capsule');
    const box = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map((v) => +v.toFixed(2)); };
    const cs = (el) => el ? getComputedStyle(el) : null;
    const copies = [...root.querySelectorAll('[data-copy]')].map((el) => ({ copy: el.dataset.copy, cls: el.className, op: +getComputedStyle(el).opacity, box: box(el), shadow: getComputedStyle(el).boxShadow.slice(0, 40) }));
    return {
        t: root.style.getPropertyValue('--dock-expand-t') || getComputedStyle(root).getPropertyValue('--dock-expand-t'),
        cls: root.className, morph: root.hasAttribute('data-morphing'), dark: document.documentElement.classList.contains('dark'),
        root: box(root), shadow: cs(root).boxShadow, main: box(main), mainOp: main ? +cs(main).opacity : null,
        cp: box(cp), cpOp: cp ? +cs(cp).opacity : null, cpVis: cp ? cs(cp).visibility : null, region: box(region),
        copies,
    };
}`;

async function frozen(page) {
    await page.clock.install({ time: new Date("2026-12-04T12:00:00.000Z") });
    await page.clock.pauseAt(new Date("2026-12-04T12:00:01.000Z"));
    await sleep(60);
    return async () => {
        await page.clock.runFor(16);
        await sleep(30);
    };
}

const cellsImpl = {

    async postures(browser, out) {
        for (const [name, q] of [["nocol", "cap=1&nocol=1&collapse=closed"], ["rtl", "cap=1&rtl=1&collapse=closed"], ["vertical", "cap=1&orient=vertical&collapse=closed"]]) {
            const key = `postures ${name}`;
            let ctx, page;
            try {
                ({ ctx, page } = await open(browser, q));
                await sleep(400);
                const geo = () => page.evaluate(() => {
                    const root = document.querySelector('.glass-dock');
                    const main = root.querySelector(':scope > .dock-plate:not([data-copy])');
                    const cp = root.querySelector('.dock-capsule-plate:not([data-copy])');
                    const reg = root.querySelector('.dock-capsule');
                    const run = root.querySelector('.dock-run');
                    const b = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(1)); };
                    const m = getComputedStyle(main), c = getComputedStyle(cp);
                    return { cls: root.className, morph: root.hasAttribute('data-morphing'), t: getComputedStyle(root).getPropertyValue('--dock-expand-t').trim(), root: b(root), main: b(main), cp: b(cp), region: b(reg), run: b(run), cpVis: c.visibility, cpOp: c.opacity, mainR: [m.borderTopLeftRadius, m.borderTopRightRadius, m.borderBottomRightRadius, m.borderBottomLeftRadius], cpR: [c.borderTopLeftRadius, c.borderTopRightRadius, c.borderBottomRightRadius, c.borderBottomLeftRadius], mainEdge: [m.borderTopColor, m.borderRightColor, m.borderBottomColor, m.borderLeftColor].map((x) => x.replace(/^.*\/ /, '').replace(')', '')), cpEdge: [c.borderTopColor, c.borderRightColor, c.borderBottomColor, c.borderLeftColor].map((x) => x.replace(/^.*\/ /, '').replace(')', '')), runClip: getComputedStyle(run).clipPath.slice(0, 80) };
                });
                const folded = await geo();
                const step = await frozen(page);
                await page.evaluate(() => window.__dock.expand());
                const frames = [];
                for (let i = 0; i < 36; i++) { await step(); frames.push(await geo()); }
                await page.evaluate(() => window.__dock.collapse());
                const back = [];
                for (let i = 0; i < 36; i++) { await step(); back.push(await geo()); }
                out[key] = { folded, expand: frames, fold: back };
            } catch (e) {
                out[key] = { error: String(e).slice(0, 400) };
            } finally {
                await page?.close().catch(() => {});
                await ctx?.close().catch(() => {});
            }
            const o = out[key];
            console.log(key, JSON.stringify(o.error ? o : { folded: o.folded, mid: o.expand[3], open: o.expand.at(-1), foldMid: o.fold[3], foldEnd: o.fold.at(-1) }).slice(0, 2400));
        }
    },
    async edge(browser, out) {
        for (const scheme of ["light", "dark"]) {
            const key = `edge 1440 ${scheme}`;
            let ctx, page;
            try {
                ({ ctx, page } = await open(browser, "cap=1&collapse=closed", { scheme }));
                await page.evaluate(() => window.__dock.expand());
                await sleep(1000);
                const rest = await page.evaluate(() => {
                    const root = document.querySelector('.glass-dock');
                    const main = root.querySelector(':scope > .dock-plate');
                    const cp = root.querySelector('.dock-capsule-plate');
                    const m = getComputedStyle(main), c = getComputedStyle(cp);
                    return {
                        cls: root.className,
                        main: { top: m.borderTopColor, right: m.borderRightColor, left: m.borderLeftColor, bottom: m.borderBottomColor, edgeVar: m.getPropertyValue('--_dock-capsule-edge').trim().slice(0, 160), radius: [m.borderTopLeftRadius, m.borderTopRightRadius, m.borderBottomRightRadius] },
                        cap: { top: c.borderTopColor, left: c.borderLeftColor, right: c.borderRightColor, radius: [c.borderTopLeftRadius, c.borderTopRightRadius], bg: c.backgroundColor, bf: c.backdropFilter, vis: c.visibility, op: c.opacity },
                        mainBg: m.backgroundColor, mainBf: m.backdropFilter,
                    };
                });
                // frame 3 of an expand, on the held clock
                await page.evaluate(() => window.__dock.collapse());
                await sleep(1200);
                const step = await frozen(page);
                await page.evaluate(() => window.__dock.expand());
                const mid = [];
                for (let i = 0; i < 6; i++) {
                    await step();
                    mid.push(await page.evaluate(() => {
                        const root = document.querySelector('.glass-dock');
                        const main = root.querySelector(':scope > .dock-plate');
                        const cp = root.querySelector('.dock-capsule-plate');
                        const m = getComputedStyle(main), c = getComputedStyle(cp);
                        return { t: getComputedStyle(root).getPropertyValue('--dock-expand-t').trim(), seamMain: m.borderRightColor, topMain: m.borderTopColor, seamCap: c.borderLeftColor, rMain: m.borderTopRightRadius, rCap: c.borderTopLeftRadius };
                    }));
                }
                out[key] = { rest, mid };
            } catch (e) {
                out[key] = { error: String(e).slice(0, 400) };
            } finally {
                await page?.close().catch(() => {});
                await ctx?.close().catch(() => {});
            }
            console.log(key, JSON.stringify(out[key]).slice(0, 900));
        }
    },

    async rm(browser, out) {
        for (const [cap, place] of (process.env.BAND ? [["1", "end"], ["1", "centred"]] : [["1", "end"], ["1", "centred"], ["0", "end"]])) {
            const key = `rm 1440 cap=${cap} ${place}`;
            let ctx, page;
            try {
                ({ ctx, page } = await open(browser, `cap=${cap}&collapse=closed&place=${place}`, { rm: "reduce" }));
                await sleep(300);
                const step = await frozen(page);
                const run = async (act) => {
                    const frames = [];
                    frames.push({ f: -1, ...(await page.evaluate((f) => (0, eval)(f)(), READ)) });
                    await page.evaluate((a) => window.__dock[a](), act);
                    for (let i = 0; i < 14; i++) {
                        await step();
                        const r = await page.evaluate((f) => (0, eval)(f)(), READ);
                        frames.push({ f: i, ...r });
                    }
                    return frames;
                };
                const pix = async (frames, clipBox) => {
                    // the capsule area's luminance mean and spread on each frame, re-run on the held clock
                    return clipBox;
                };
                const expand = await run("expand");
                const fold = await run("collapse");
                // pixels: re-run each with a screenshot of the open capsule plate's area per frame
                const area = expand.at(-1).cp ?? expand.at(-1).root;
                const clip = area ? (process.env.BAND ? { x: area[0] + 30, y: area[1] + 1, width: Math.max(4, area[2] - 60), height: 6 } : { x: area[0] + 6, y: area[1] + 6, width: Math.max(4, area[2] - 12), height: Math.max(4, area[3] - 12) }) : null;
                const shots = { expand: [], fold: [] };
                if (clip) {
                    for (const act of ["expand", "collapse"]) {
                        shots[act === "expand" ? "expand" : "fold"].push({ f: -1, ...png(await page.screenshot({ clip, animations: "allow" })) });
                        await page.evaluate((a) => window.__dock[a](), act);
                        for (let i = 0; i < 12; i++) {
                            await step();
                            shots[act === "expand" ? "expand" : "fold"].push({ f: i, ...png(await page.screenshot({ clip, animations: "allow" })) });
                        }
                    }
                }
                out[key] = { expand, fold, clip, shots };
            } catch (e) {
                out[key] = { error: String(e).slice(0, 400) };
            } finally {
                await page?.close().catch(() => {});
                await ctx?.close().catch(() => {});
            }
            console.log(key, JSON.stringify(out[key]?.shots ?? out[key]).slice(0, 1200));
        }
    },

    async tracker(browser, out) {
        for (const [width, touch] of [[390, true], [1440, false]]) {
            const key = `tracker ${width}`;
            let ctx, page;
            try {
                ({ ctx, page } = await open(browser, "cap=1&collapse=never&on=hover", { width, touch }));
                await sleep(800);
                const rest = await page.evaluate((f) => {
                    const r = (0, eval)(f)();
                    const root = document.querySelector('.glass-dock');
                    const run = root.querySelector('.dock-run');
                    const rr = run.getBoundingClientRect();
                    const seats = [...run.querySelectorAll('[data-seat]')].map((s) => s.getBoundingClientRect());
                    return { ...r, role: root.getAttribute('role'), runRole: run.getAttribute('role'), run: [rr.left, rr.right].map((v) => +v.toFixed(2)), lastSeatRight: +Math.max(...seats.map((s) => s.right)).toFixed(2), K: root.style.getPropertyValue('--dock-capsule-px') };
                }, READ);
                const th = await page.locator("[data-seat=theme]").boundingBox();
                await page.evaluate(() => {
                    window.__rows = [];
                    const tick = () => {
                        const root = document.querySelector('.glass-dock');
                        const cp = root.querySelector('.dock-capsule-plate').getBoundingClientRect();
                        const b = root.getBoundingClientRect();
                        window.__rows.push([b.left, b.width, cp.left, cp.width, root.className.includes('collapsed') ? 1 : 0, document.documentElement.classList.contains('dark') ? 1 : 0]);
                        if (window.__rows.length < 150) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                });
                if (touch) await page.tap("[data-seat=theme]");
                else await page.mouse.click(th.x + th.width / 2, th.y + th.height / 2);
                await sleep(1300);
                const rows = await page.evaluate(() => window.__rows);
                const moved = Math.max(...rows.map((r) => Math.max(Math.abs(r[0] - rows[0][0]), Math.abs(r[1] - rows[0][1]), Math.abs(r[2] - rows[0][2]), Math.abs(r[3] - rows[0][3]))));
                out[key] = { rest, press: { frames: rows.length, movedPx: +moved.toFixed(2), folded: rows.some((r) => r[4]), dark: [rows[0][5], rows.at(-1)[5]] } };
            } catch (e) {
                out[key] = { error: String(e).slice(0, 400) };
            } finally {
                await page?.close().catch(() => {});
                await ctx?.close().catch(() => {});
            }
            console.log(key, JSON.stringify(out[key]).slice(0, 900));
        }
    },

    async leave(browser, out) {
        const key = "leave 1440";
        let ctx, page;
        try {
            ({ ctx, page } = await open(browser, "cap=1&collapse=closed&on=hover"));
            await page.mouse.move(10, 10);
            await sleep(200);
            const sm = await page.locator(".dock-layer--summary").boundingBox();
            await page.mouse.move(sm.x + sm.width / 2, sm.y + sm.height / 2, { steps: 6 });
            await sleep(1500);
            const opened = await page.evaluate(() => document.querySelector('.glass-dock').classList.contains('expanded'));
            const th = await page.locator("[data-seat=theme]").boundingBox();
            await page.mouse.move(th.x + th.width / 2, th.y + th.height / 2, { steps: 6 });
            await sleep(300);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(150);
            await page.mouse.move(th.x + th.width / 2, 40, { steps: 4 });
            const seen = [];
            for (let i = 0; i < 15; i++) {
                await sleep(100);
                seen.push(await page.evaluate(() => (document.querySelector('.glass-dock').classList.contains('collapsed') ? 0 : 1)));
            }
            out[key] = { opened, openAfterLeave: seen };
        } catch (e) {
            out[key] = { error: String(e).slice(0, 400) };
        } finally {
            await page?.close().catch(() => {});
            await ctx?.close().catch(() => {});
        }
        console.log(key, JSON.stringify(out[key]).slice(0, 600));
    },

    async twin(browser, out) {
        for (const width of [390, 1440]) {
            for (const scheme of ["light", "dark"]) {
                const key = `twin ${width} ${scheme}`;
                const read = {};
                for (const q of ["cap=1", "pe=1"]) {
                    let ctx, page;
                    try {
                        ({ ctx, page } = await open(browser, `${q}&collapse=closed`, { width, scheme }));
                        await sleep(500);
                        read[q] = await page.evaluate(() => {
                            const root = document.querySelector('.glass-dock');
                            const main = root.querySelector(':scope > .dock-plate');
                            const m = getComputedStyle(main);
                            const r = main.getBoundingClientRect(), b = root.getBoundingClientRect();
                            const cp = root.querySelector('.dock-capsule-plate');
                            const props = ['backgroundColor', 'backdropFilter', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius', 'opacity', 'clipPath', 'scale', 'animationName'];
                            return {
                                plate: Object.fromEntries(props.map((p) => [p, m[p]])),
                                plateBox: [r.left - b.left, r.top - b.top, r.width, r.height].map((v) => +v.toFixed(2)),
                                rootBox: [b.width, b.height].map((v) => +v.toFixed(2)),
                                rootShadow: getComputedStyle(root).boxShadow,
                                cpVis: cp ? getComputedStyle(cp).visibility : null,
                                seats: [...root.querySelectorAll('[data-seat=theme],[data-seat=song]')].map((s) => +(s.getBoundingClientRect().left - b.left).toFixed(2)),
                            };
                        });
                    } catch (e) {
                        read[q] = { error: String(e).slice(0, 300) };
                    } finally {
                        await page?.close().catch(() => {});
                        await ctx?.close().catch(() => {});
                    }
                }
                const a = read["cap=1"].plate ?? {}, b = read["pe=1"].plate ?? {};
                const differ = Object.keys(a).filter((k) => a[k] !== b[k]).map((k) => [k, a[k], b[k]]);
                out[key] = { read, differ };
                console.log(key, JSON.stringify({ differ, cap: read["cap=1"].plateBox, pe: read["pe=1"].plateBox, rootCap: read["cap=1"].rootBox, rootPe: read["pe=1"].rootBox, seatsCap: read["cap=1"].seats, seatsPe: read["pe=1"].seats, cpVis: read["cap=1"].cpVis, shadowEq: read["cap=1"].rootShadow === read["pe=1"].rootShadow }));
            }
        }
    },

    async pad(browser, out) {
        const key = "pad 1440";
        let ctx, page;
        try {
            ({ ctx, page } = await open(browser, "cap=1&collapse=closed&on=hover"));
            await page.mouse.move(10, 10);
            await sleep(200);
            const g = await page.evaluate(() => {
                const root = document.querySelector('.glass-dock').getBoundingClientRect();
                const reg = document.querySelector('.dock-capsule').getBoundingClientRect();
                const sm = document.querySelector('.dock-layer--summary').getBoundingClientRect();
                return { top: root.top, rtop: reg.top, regionX: reg.left + reg.width / 2, sumX: sm.left + sm.width / 2, gapX: reg.left + 3 };
            });
            const at = async (x, y) => {
                await page.mouse.move(x, y, { steps: 5 });
                await sleep(1300);
                return page.evaluate(() => (document.querySelector('.glass-dock').classList.contains('collapsed') ? 0 : 1));
            };
            const capsulePad = await at(g.regionX, g.top + 2);
            const capsuleEdge = await at(g.gapX, g.top + 2);
            const summaryPad = await at(g.sumX, g.top + 2);
            out[key] = { geom: g, openOnCapsulePad: capsulePad, openOnCapsuleLeadingEdge: capsuleEdge, openOnSummaryPad: summaryPad };
        } catch (e) {
            out[key] = { error: String(e).slice(0, 400) };
        } finally {
            await page?.close().catch(() => {});
            await ctx?.close().catch(() => {});
        }
        console.log(key, JSON.stringify(out[key]).slice(0, 600));
    },

    async inflight(browser, out) {
        const key = "inflight 1440";
        let ctx, page;
        try {
            ({ ctx, page } = await open(browser, "cap=1&collapse=closed&on=hover"));
            await page.mouse.move(10, 10);
            await sleep(200);
            const sm = await page.locator(".dock-layer--summary").boundingBox();
            await page.mouse.move(sm.x + sm.width / 2, sm.y + sm.height / 2, { steps: 4 });
            await page.waitForFunction(() => document.querySelector('.glass-dock').hasAttribute('data-morphing'), null, { timeout: 4000 });
            const th = await page.locator("[data-seat=theme]").boundingBox();
            await page.mouse.move(th.x + th.width / 2, th.y + th.height / 2);
            await page.mouse.down();
            await page.mouse.up();
            const seen = [];
            for (let i = 0; i < 15; i++) {
                await sleep(100);
                seen.push(await page.evaluate(() => (document.querySelector('.glass-dock').classList.contains('collapsed') ? 0 : 1)));
            }
            const dark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
            out[key] = { open: seen, dark };
        } catch (e) {
            out[key] = { error: String(e).slice(0, 400) };
        } finally {
            await page?.close().catch(() => {});
            await ctx?.close().catch(() => {});
        }
        console.log(key, JSON.stringify(out[key]).slice(0, 600));
    },

    async stage(browser, out) {
        for (const width of [390, 1440]) {
            for (const place of ["centred", "end"]) {
                const key = `stage ${width} ${place}`;
                let ctx, page;
                try {
                    ({ ctx, page } = await open(browser, `stage=${place}`, { width }));
                    await sleep(600);
                    const read = () => page.evaluate(() => {
                        const docks = document.querySelectorAll('.glass-dock');
                        const root = docks[0];
                        const reg = root?.querySelector('.dock-capsule')?.getBoundingClientRect();
                        const b = root?.getBoundingClientRect();
                        return { docks: docks.length, capsule: root?.hasAttribute('data-capsule'), cls: root?.className, root: b && [b.left, b.width, b.height].map((v) => +v.toFixed(1)), region: reg && [+reg.left.toFixed(1), +reg.width.toFixed(1)], vw: innerWidth };
                    });
                    const open1 = await read();
                    await page.mouse.move(5, 5);
                    await sleep(7500);
                    const folded = await read();
                    out[key] = { open: open1, folded, capsuleTravel: open1.region && folded.region ? +(open1.region[0] - folded.region[0]).toFixed(1) : null };
                } catch (e) {
                    out[key] = { error: String(e).slice(0, 400) };
                } finally {
                    await page?.close().catch(() => {});
                    await ctx?.close().catch(() => {});
                }
                console.log(key, JSON.stringify(out[key]).slice(0, 600));
            }
        }
    },
};

const out = { engine, at: new Date().toISOString() };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const c of cells) await cellsImpl[c](browser, out);
} finally {
    await browser.close().catch(() => {});
}
if (outPath) writeFileSync(outPath, JSON.stringify(out, null, 1));
