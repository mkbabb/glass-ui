// Copied for the 11.2.1 landing's third part from the sci70 lane; pages are this seat's scratch
// tree's builds (sw-dist-<branch>): base (63f2dc716), escrow (the Escape row as its lane cut it)
// and head. VW sets the dock and escape cells' desk width.
// probe.mjs <engine> <out.json> <branches> <cells>: the sci70 lane's witness reads. The page is
// tools/w, built into trees/t/w-dist-<branch> (tools/build.sh) and served from there by a route on
// a fake host, so no server runs. One browser per run; a fresh context per cell and branch; every
// page, context and the browser closed in finally. Cells: dock (both schemes, both inks), escape,
// slider (coarse), tabs (390 px, fine and coarse, with and without sci's critical slice).
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack";
const [engine = "chromium", outPath, branchArg = "v1120,cure", cellArg = "dock,escape,slider,tabs"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const { PNG } = req("pngjs");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { viewport: { width: Number(process.env.VW ?? 1440), height: 900 } };
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: engine !== "firefox" };

function route(ctx, b) {
    const dist = join(TREE, `sw-dist-${b}`);
    return ctx.route(`http://${b}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

async function load(page, b, qs) {
    await page.goto(`http://${b}.test/w/?${qs}`, { timeout: 20000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
    await sleep(500);
}

// ── colour ──
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return +((x + 0.05) / (y + 0.05)).toFixed(3);
};
const hex = (c) => "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
/** The per-channel median of a rect of the screenshot: the fill under a minority of text. */
function median(png, r) {
    const ch = [[], [], []];
    const x0 = Math.max(0, Math.round(r.x)), y0 = Math.max(0, Math.round(r.y));
    const x1 = Math.min(png.width, Math.round(r.x + r.w)), y1 = Math.min(png.height, Math.round(r.y + r.h));
    for (let y = y0; y < y1; y++)
        for (let x = x0; x < x1; x++) {
            const i = (y * png.width + x) * 4;
            for (let k = 0; k < 3; k++) ch[k].push(png.data[i + k]);
        }
    if (!ch[0].length) return null;
    return ch.map((a) => a.sort((p, q) => p - q)[a.length >> 1]);
}

/** Every surface of the dock mount: its rects (for sampling) and its computed paint. */
async function dockRects(page) {
    return page.evaluate(() => {
        const R = (el, inset = 0) => {
            if (!el) return null;
            const b = el.getBoundingClientRect();
            return { x: b.x + inset, y: b.y + inset, w: b.width - 2 * inset, h: b.height - 2 * inset };
        };
        const cs = (el) => {
            if (!el) return null;
            const s = getComputedStyle(el);
            return { bg: s.backgroundColor, bf: s.backdropFilter ?? s.webkitBackdropFilter, wbf: s.webkitBackdropFilter, level: s.getPropertyValue("--glass-level").trim() };
        };
        const out = {};
        for (const d of document.querySelectorAll("[data-w^=dock-]")) {
            const plate = d.querySelector(".dock-plate");
            const label = d.querySelector(".m-label");
            out[d.dataset.w] = { plate: R(label), plateCs: cs(plate), rootCs: cs(d) };
        }
        for (const t of document.querySelectorAll("[data-w^=tabs-]")) {
            const track = t.matches(".glass-capsule-track") ? t : t.querySelector(".glass-capsule-track") ?? t;
            const tabs = [...t.querySelectorAll(".segmented-tab")];
            const on = tabs.find((x) => x.matches("[aria-pressed=true],[aria-selected=true],[data-state=on],[data-state=active]"));
            const off = tabs.filter((x) => x !== on).at(-1);
            const ind = t.querySelector(".segmented-indicator, .glass-capsule");
            out[t.dataset.w] = {
                track: R(off, 3), indicator: R(on, 4), trackCs: cs(track), indicatorCs: cs(ind), indBox: R(ind),
                offInk: off && getComputedStyle(off).color, onInk: on && getComputedStyle(on).color,
            };
        }
        const sel = document.querySelector("[data-w=select]");
        out.select = { box: R(sel, 5), cs: cs(sel) };
        const sw = document.querySelector("[data-w=switch]");
        if (sw) {
            const b = sw.getBoundingClientRect();
            const checked = sw.getAttribute("data-state") === "checked" || sw.getAttribute("aria-checked") === "true";
            // the third of the switch away from its knob
            out.switch = { box: { x: checked ? b.x + 3 : b.x + b.width * 0.7, y: b.y + b.height * 0.35, w: b.width * 0.27 - 3, h: b.height * 0.3 }, cs: cs(sw), checked };
        }
        for (const s of document.querySelectorAll("[data-w^=slider-]")) {
            const track = s.querySelector(".slider-track") ?? s;
            const b = track.getBoundingClientRect();
            // the unfilled run past the last thumb
            const thumbs = [...s.querySelectorAll(".slider-thumb")].map((x) => x.getBoundingClientRect());
            const after = Math.max(...thumbs.map((t) => t.right), b.x);
            out[s.dataset.w] = { track: { x: after + 3, y: b.y + b.height * 0.35, w: Math.max(2, b.right - after - 8), h: b.height * 0.3 }, cs: cs(track) };
        }
        const btn = document.querySelector("[data-w=button]");
        out.button = { box: R(btn, 5), cs: cs(btn) };
        return out;
    });
}

async function cellDock(browser, b) {
    const res = {};
    for (const scheme of ["light", "dark"])
        for (const ink of ["default", "paper"]) {
            const ctx = await browser.newContext(DESK);
            try {
                await route(ctx, b);
                const page = await ctx.newPage();
                await load(page, b, `c=dock&scheme=${scheme}&ink=${ink}`);
                const rects = await dockRects(page);
                const png = PNG.sync.read(await page.screenshot());
                const plate = (k) => median(png, rects[k].plate);
                const plates = Object.fromEntries(Object.keys(rects).filter((k) => k.startsWith("dock-")).map((k) => [k, plate(k)]));
                const p0 = plates["dock-where"] ?? plates["dock-place"];
                const row = { plates: Object.fromEntries(Object.entries(plates).map(([k, v]) => [k, v && hex(v)])), cs: {} };
                const read = (name, rect, against) => {
                    const c = rect && median(png, rect);
                    row[name] = c ? { hex: hex(c), onPlate: ratio(c, against) } : null;
                    return c;
                };
                for (const t of ["tabs-show", "tabs-rural", "tabs-by"]) {
                    const dk = t === "tabs-by" ? "dock-where" : "dock-place";
                    const tr = read(`${t}.track`, rects[t].track, plates[dk]);
                    const ind = read(`${t}.indicator`, rects[t].indicator, plates[dk]);
                    if (tr && ind) row[`${t}.indicatorOnTrack`] = ratio(ind, tr);
                    // the indicator's lower edge (rim and shadow): the darkest pixel in a band
                    // from 2 px inside its bottom to 3 px below, across its middle 60 %
                    const ib = rects[t].indBox;
                    if (ib && tr) {
                        let dark = null;
                        for (let y = Math.round(ib.y + ib.h - 2); y <= Math.round(ib.y + ib.h + 3); y++)
                            for (let x = Math.round(ib.x + ib.w * 0.2); x <= Math.round(ib.x + ib.w * 0.8); x++) {
                                const i = (y * png.width + x) * 4;
                                const c = [png.data[i], png.data[i + 1], png.data[i + 2]];
                                if (!dark || lum(c) < lum(dark)) dark = c;
                            }
                        row[`${t}.indicatorEdge`] = { hex: hex(dark), onTrack: ratio(dark, tr), onPlate: ratio(dark, plates[dk]) };
                    }
                    row.cs[t] = { track: rects[t].trackCs, indicator: rects[t].indicatorCs, offInk: rects[t].offInk, onInk: rects[t].onInk };
                }
                read("select", rects.select.box, plates["dock-where"]);
                read("switch", rects.switch?.box, plates["dock-more"]);
                read("slider-one.track", rects["slider-one"].track, plates["dock-more"]);
                read("slider-range.track", rects["slider-range"].track, plates["dock-nslp"]);
                read("button", rects.button.box, plates["dock-more"]);
                row.cs.select = rects.select.cs;
                row.cs.switch = rects.switch?.cs;
                row.cs.sliderTrack = rects["slider-one"].cs;
                row.cs.plate = rects["dock-where"].plateCs;
                row.cs.root = rects["dock-where"].rootCs;
                // hover on the Select trigger: the step a pointer still finds
                const sb = rects.select.box;
                await page.mouse.move(sb.x + sb.w / 2, sb.y + sb.h / 2);
                await sleep(450);
                const png2 = PNG.sync.read(await page.screenshot());
                const hov = median(png2, sb);
                row["select.hover"] = hov && { hex: hex(hov), onPlate: ratio(hov, plates["dock-where"]) };
                if (process.env.SHOTS) await page.screenshot({ path: join(HERE, "..", "readings", "png", `${b}-${engine}-${scheme}-${ink}-dock.png`), clip: { x: 0, y: 0, width: 1440, height: 260 } });
                res[`${scheme}/${ink}`] = row;
                void p0;
            } finally {
                await ctx.close();
            }
        }
    return res;
}

async function cellEscape(browser, b) {
    const res = {};
    const runs = [
        ["place", "select"], ["place", "popover"], ["place", "menu"], ["place", "sub"],
        ["sheet", "select"], ["sheet", "popover"], ["sheet", "menu"], ["sheet", "sub"],
        ["cmd", "cmd"],
    ];
    for (const [k, what] of runs) {
        const ctx = await browser.newContext(DESK);
        try {
            await route(ctx, b);
            const page = await ctx.newPage();
            await load(page, b, `c=escape&k=${k}`);
            if (what === "sub") {
                await page.click("#t-menu");
                await sleep(400);
                const sub = page.locator('[role=menuitem]:has-text("More")');
                await sub.focus({ timeout: 5000 });
                await sleep(200);
                await page.keyboard.press("ArrowRight");
            } else if (what !== "cmd") await page.click(`#t-${what}`);
            await sleep(500);
            const before = await page.evaluate(() => window.__m.state());
            const layers = await page.evaluate(() => window.__m.layers());
            await page.keyboard.press("Escape");
            await sleep(500);
            const after = await page.evaluate(() => window.__m.state());
            let second = null;
            if (what === "sub") {
                await page.keyboard.press("Escape");
                await sleep(500);
                second = await page.evaluate(() => window.__m.state());
            }
            res[`${k}/${what}`] = { before, layers, after, second };
        } catch (e) {
            res[`${k}/${what}`] = { error: String(e).slice(0, 300) };
        } finally {
            await ctx.close();
        }
    }
    return res;
}


// Added at the landing: a Tooltip over a Popover (k=tip), a Popover that opens on hover (k=hover)
// and a Popover kept inside another (k=nest), each in the place panel, in light and dark at 1440
// and 390. One Escape; then the page's state and what its window listeners heard.
async function cellEscape2(browser, b) {
    const res = {};
    for (const scheme of ["light", "dark"])
        for (const width of [1440, 390])
            for (const k of ["tip", "hover", "nest"]) {
                const ctx = await browser.newContext({ viewport: { width, height: 844 }, colorScheme: scheme });
                const key = `${scheme}-${width}/${k}`;
                try {
                    await route(ctx, b);
                    const page = await ctx.newPage();
                    await load(page, b, `c=escape&k=${k}${scheme === "dark" ? "&scheme=dark" : ""}`);
                    let how = null;
                    if (k === "hover") {
                        const box = await page.locator("#t-popover").boundingBox();
                        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
                        await page.waitForFunction(() => window.__m.state().popover, null, { timeout: 4000 }).catch(() => {});
                        await sleep(400);
                    } else {
                        await page.click("#t-popover");
                        await sleep(500);
                        if (k === "tip") {
                            const t = await page.locator("#t-tip").boundingBox();
                            await page.mouse.move(t.x + t.width / 2, t.y + t.height / 2, { steps: 4 });
                            how = "hover";
                            await page.waitForFunction(() => window.__m.state().tip, null, { timeout: 2500 }).catch(() => {});
                            await sleep(300);
                        } else {
                            await page.click("#t-inner");
                            await sleep(500);
                        }
                    }
                    const before = await page.evaluate(() => window.__m.state());
                    const layers = await page.evaluate(() => window.__m.layers());
                    await page.keyboard.press("Escape");
                    await sleep(500);
                    const after = await page.evaluate(() => window.__m.state());
                    res[key] = { how, before, layers, after };
                } catch (e) {
                    res[key] = { error: String(e).slice(0, 300) };
                } finally {
                    await ctx.close();
                }
            }
    return res;
}

async function thumbs(page, sel) {
    return page.evaluate((s) => {
        const out = [];
        for (const root of document.querySelectorAll(s)) {
            const ts = [...root.querySelectorAll(".slider-thumb")];
            ts.forEach((t, i) => {
                const b = t.getBoundingClientRect();
                const a = getComputedStyle(t, "::after");
                const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
                const hit = {};
                for (const [dx, dy] of [[-21, 0], [-18, 0], [-12, 0], [0, 0], [12, 0], [18, 0], [21, 0], [0, -20], [0, 20], [18, 18]]) {
                    const el = document.elementFromPoint(cx + dx, cy + dy);
                    const th = el?.closest(".slider-thumb");
                    hit[`${dx},${dy}`] = th === t ? "this" : th ? `thumb${ts.indexOf(th)}` : el?.closest(".glass-slider") === root ? "slider" : "out";
                }
                out.push({
                    w: root.dataset.w ?? root.getAttribute("aria-label"), i,
                    painted: { w: +b.width.toFixed(2), h: +b.height.toFixed(2) },
                    box: +root.getBoundingClientRect().height.toFixed(2),
                    after: { content: a.content, l: a.left, r: a.right, t: a.top, b: a.bottom },
                    cx, cy, hit,
                });
            });
        }
        return out;
    }, sel);
}

async function cellSlider(browser, b) {
    const ctx = await browser.newContext(PHONE);
    const res = {};
    try {
        await route(ctx, b);
        const page = await ctx.newPage();
        await load(page, b, "c=slider");
        res.coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
        const ts = await thumbs(page, ".glass-slider");
        res.thumbs = ts;
        const taps = {};
        const plan = [["ends", 0, 18], ["ends", 1, -18], ["start", 0, 18], ["mid", 0, 18], ["mid", 0, -18], ["close", 0, -18], ["close", 1, 18], ["close", 0, 0], ["close", 1, 0], ["close", 0, 6]];
        for (const [w, i, dx] of plan) {
            await page.evaluate(() => { window.__m.reset(); document.activeElement?.blur?.(); });
            await sleep(250);
            const t = (await thumbs(page, `[data-w=${w}]`))[i];
            await page.touchscreen.tap(t.cx + dx, t.cy);
            await sleep(450);
            const v = await page.evaluate(() => window.__m.values());
            const focus = await page.evaluate(() => {
                const a = document.activeElement;
                const root = a?.closest?.(".glass-slider");
                return a?.classList?.contains("slider-thumb") ? `${root?.dataset.w}:thumb${[...root.querySelectorAll(".slider-thumb")].indexOf(a)}` : a?.tagName;
            });
            taps[`${w}#${i}@${dx}`] = { value: v[w], focus };
        }
        res.taps = taps;
        // the close range: a tap between the two ends, 2 px toward the upper
        await page.evaluate(() => window.__m.reset());
        await sleep(250);
        const [lo, hi] = await thumbs(page, "[data-w=close]");
        const mid = (lo.cx + hi.cx) / 2;
        res.between = { lo: lo.cx, hi: hi.cx, at: mid + 2, hit: await page.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y); const t = el?.closest(".slider-thumb"); return t ? [...t.parentElement.querySelectorAll(".slider-thumb")].indexOf(t) : el?.className?.toString().slice(0, 40); }, [mid + 2, lo.cy]) };
        // the sliders in sci's static dock, under the same pointer
        const page2 = await ctx.newPage();
        await load(page2, b, "c=dock");
        res.dock = await thumbs(page2, "[data-w^=slider-]");
    } finally {
        await ctx.close();
    }
    return res;
}

async function cellTabs(browser, b) {
    const res = {};
    const cases = [
        ["fine-390", { viewport: { width: 390, height: 844 } }, ""],
        ["coarse-390", PHONE, ""],
        ["fine-390-slice", { viewport: { width: 390, height: 844 } }, "&slice=1"],
        ["coarse-390-slice", PHONE, "&slice=1"],
        ["fine-1280", { viewport: { width: 1280, height: 800 } }, ""],
        ["coarse-1024", { ...PHONE, viewport: { width: 1024, height: 768 } }, ""],
    ];
    for (const [name, opts, qs] of cases) {
        const ctx = await browser.newContext(opts);
        try {
            await route(ctx, b);
            const page = await ctx.newPage();
            await load(page, b, `c=tabs${qs}`);
            res[name] = await page.evaluate(() => window.__m.read());
        } finally {
            await ctx.close();
        }
    }
    return res;
}

const CELLS = { dock: cellDock, escape: cellEscape, escape2: cellEscape2, slider: cellSlider, tabs: cellTabs };
const out = { engine, at: new Date().toISOString(), branches: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    out.version = browser.version();
    for (const b of branchArg.split(",")) {
        out.branches[b] = {};
        for (const c of cellArg.split(",")) {
            const t0 = Date.now();
            try {
                out.branches[b][c] = await CELLS[c](browser, b);
            } catch (e) {
                out.branches[b][c] = { error: String(e).slice(0, 400) };
            }
            console.log(`${b} ${c} ${Date.now() - t0}ms`);
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log("wrote", outPath);
