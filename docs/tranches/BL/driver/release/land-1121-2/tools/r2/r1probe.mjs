// [landing copy] Pages: trees/stack/ref-<tree>/r1page-dist (TREES, default base,head).
// probe.mjs <chromium|webkit> <out.json> [cell,...]: the round-1 witness cells, each read
// on the cure's page (trees/d1/page-dist) and the stack's (page-dist-stack). The pages are
// served through page.route, so no server runs. One browser per run; a new context per
// cell and tree, each closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { PNG } from "pngjs";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1";
const SHOTS = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/readings/r2/dock-shots";
const STACK = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack";
const DISTS = Object.fromEntries((process.env.TREES ?? "base,head").split(",").map((t) => [t, join(STACK, `ref-${t}`, "r1page-dist")]));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const wanted = only ? only.split(",") : null;

async function serve(ctx, dist) {
    await ctx.route("http://page.local/**", (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
}

async function open(browser, dist, cell, opts = {}, scheme = "light") {
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, colorScheme: scheme, ...opts });
    await serve(ctx, dist);
    const page = await ctx.newPage();
    let crashed = false;
    page.on("crash", () => (crashed = true));
    await page.goto(`http://page.local/page/?cell=${cell}&scheme=${scheme}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    await page.waitForTimeout(400);
    return { ctx, page, crashed: () => crashed };
}

const cells = {
    // The capsule dock's own plate under a host's border-radius: 999px.
    async cap(browser, dist, tree, scheme, cell = "cap") {
        const { ctx, page } = await open(browser, dist, cell, {}, scheme);
        try {
            const r = await page.evaluate(() => {
                const dock = document.querySelector(".glass-dock");
                const plate = dock.querySelector(":scope > .dock-plate");
                const cs = getComputedStyle(plate);
                const rect = plate.getBoundingClientRect();
                const px = (v) => parseFloat(v);
                const c = {
                    ss: cs.borderStartStartRadius, se: cs.borderStartEndRadius,
                    es: cs.borderEndStartRadius, ee: cs.borderEndEndRadius,
                };
                // The engine's overlap factor: every corner scales by the least of each
                // side's length over the sum of the two radii on it (CSS backgrounds 3, 5.5).
                const h = (v) => px(v.split(" ")[0]);
                const v = (v) => px(v.split(" ").at(-1));
                const f = Math.min(1,
                    rect.width / (h(c.ss) + h(c.se)), rect.width / (h(c.es) + h(c.ee)),
                    rect.height / (v(c.ss) + v(c.es)), rect.height / (v(c.se) + v(c.ee)));
                // On a vertical dock the seam is on the block end: its corners' radii
                // read across (the first length) are the ones the overlap scales.
                const vertical = dock.classList.contains("vertical");
                return {
                    seamUsedV: vertical ? +(h(c.ee) * f).toFixed(2) : undefined,
                    classes: dock.className, capsule: dock.hasAttribute("data-capsule"),
                    rootRadius: getComputedStyle(dock).borderTopLeftRadius,
                    capRest: getComputedStyle(dock).getPropertyValue("--dock-cap-rest").trim(),
                    plate: c, w: rect.width, h: rect.height, factor: +f.toFixed(4),
                    seamUsed: +(v(c.se) * f).toFixed(2), leadUsed: +(v(c.ss) * f).toFixed(2),
                };
            });
            const box = await page.locator(".glass-dock").boundingBox();
            await page.screenshot({ path: join(SHOTS, `${cell}-${engine}-${scheme}-${tree}.png`), clip: { x: box.x - 8, y: box.y - 8, width: box.width + 16, height: box.height + 16 } });
            return r;
        } finally { await ctx.close(); }
    },
    async capv(browser, dist, tree, scheme) {
        return cells.cap(browser, dist, tree, scheme, "capv");
    },
    async sep(browser, dist, tree, scheme) {
        const { ctx, page } = await open(browser, dist, "sep", {}, scheme);
        try {
            return await page.evaluate(() => {
                const s = document.querySelector(".dock-separator");
                const cs = getComputedStyle(s);
                return { cls: s.className, w: s.getBoundingClientRect().width, h: s.getBoundingClientRect().height, radius: cs.borderTopLeftRadius, bg: cs.backgroundColor };
            });
        } finally { await ctx.close(); }
    },
    async tabgap(browser, dist) {
        const { ctx, page } = await open(browser, dist, "tabgap");
        try {
            return await page.evaluate(() => {
                const tab = document.querySelector("[data-testid=tab]");
                const icon = tab.querySelector("svg");
                const text = [...tab.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
                const range = document.createRange();
                range.selectNodeContents(text);
                const tr = range.getBoundingClientRect();
                return { cls: tab.className, gap: getComputedStyle(tab).columnGap, iconToWord: +(tr.left - icon.getBoundingClientRect().right).toFixed(2) };
            });
        } finally { await ctx.close(); }
    },
    async ring(browser, dist) {
        const { ctx, page } = await open(browser, dist, "ring");
        try {
            const a = await page.locator("[data-testid=a]").boundingBox();
            const b = await page.locator("[data-testid=b]").boundingBox();
            await page.mouse.click((a.x + a.width + b.x) / 2, a.y + a.height / 2);
            await page.waitForTimeout(100);
            const afterPress = await page.evaluate(() => document.activeElement?.className ?? null);
            await page.keyboard.press("a");
            await page.waitForTimeout(100);
            return {
                afterPress,
                ...(await page.evaluate(() => {
                    const el = document.activeElement;
                    const cs = getComputedStyle(el);
                    return { active: el.className, focusVisible: el.matches(":focus-visible"), outline: `${cs.outlineStyle} ${cs.outlineWidth}` };
                })),
            };
        } finally { await ctx.close(); }
    },
    async reserve(browser, dist) {
        const { ctx, page } = await open(browser, dist, "reserve");
        try {
            const b = await page.locator("[data-testid=press]").boundingBox();
            await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
            await page.waitForTimeout(100);
            return await page.evaluate(() => ({
                presses: window.__presses(),
                stagePE: getComputedStyle(document.querySelector("[data-testid=stage]")).pointerEvents,
            }));
        } finally { await ctx.close(); }
    },
    async coarse(browser, dist) {
        const { ctx, page } = await open(browser, dist, "coarse", { hasTouch: true, isMobile: engine === "chromium" });
        try {
            return await page.evaluate(() => {
                const hgt = (el) => (el ? +el.getBoundingClientRect().height.toFixed(2) : null);
                const wid = (el) => (el ? +el.getBoundingClientRect().width.toFixed(2) : null);
                const tabs = [...document.querySelectorAll(".dock-layer-tab")];
                const lone = document.querySelector("[data-testid=lonetab]");
                return {
                    coarse: matchMedia("(pointer: coarse)").matches,
                    tabSeat: hgt(document.querySelector("[data-testid=tab]")),
                    layerTabs: tabs.map((t) => [wid(t), hgt(t)]),
                    loneTab: [wid(lone), hgt(lone), getComputedStyle(lone).minHeight],
                    pen: hgt(document.querySelector("[data-testid=dock2] button[aria-label=Pen]")),
                    // Paint height, and the block extent a tap still lands on it (the
                    // hit-slop counts): probed every px from the centre outwards.
                    ...Object.fromEntries(["trigger", "toggle", "lonetoggle"].map((id) => {
                        const el = document.querySelector(`[data-testid=${id}]`);
                        if (!el) return [id, null];
                        const btn = el.matches("button") ? el : el.querySelector("button") ?? el;
                        const r = btn.getBoundingClientRect();
                        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
                        const on = (y) => { const hit = document.elementFromPoint(cx, y); return !!hit && (hit === btn || btn.contains(hit)); };
                        let up = 0, dn = 0;
                        while (up < 40 && on(cy - up - 1)) up++;
                        while (dn < 40 && on(cy + dn + 1)) dn++;
                        const svg = btn.querySelector("svg")?.getBoundingClientRect();
                        return [id, { paint: [+r.width.toFixed(2), +r.height.toFixed(2)], hitBlock: up + dn + 1, glyph: svg ? +svg.height.toFixed(2) : null }];
                    })),
                };
            });
        } finally { await ctx.close(); }
    },
    async frame(browser, dist, tree, scheme, ctrl = false) {
        const { ctx, page } = await open(browser, dist, "frame", { hasTouch: true });
        try {
            const dock = page.locator("[data-testid=dock]");
            const before = await dock.getAttribute("class");
            // `first`: the frame tap is the page's first touch (the dock's seat untouched).
            if (ctrl !== "first") {
                await page.locator("[data-testid=seat]").tap();
                await page.waitForTimeout(150);
            }
            const afterSeat = await dock.getAttribute("class");
            const pick = (c) => (c.match(/\b(expanded|collapsed)\b/) ?? [null])[0];
            // The dock's posture every 100 ms for 1.5 s after the frame tap (or, with
            // `ctrl`, after the seat tap alone): a fold the tap causes comes in the
            // first frames; the dwell fold's own wait comes later or not at all.
            if (ctrl !== true) {
                const fb = await page.locator("[data-testid=frame]").boundingBox();
                await page.touchscreen.tap(fb.x + fb.width / 2, fb.y + fb.height / 2);
            }
            const trace = [];
            for (let i = 0; i < 15; i++) {
                await page.waitForTimeout(100);
                trace.push(pick(await dock.getAttribute("class"))[0]);
            }
            const active = await page.evaluate(() => document.activeElement?.tagName);
            return { before: pick(before), afterSeat: pick(afterSeat), trace: trace.join(""), active };
        } finally { await ctx.close(); }
    },
    async framectrl(browser, dist, tree, scheme) {
        return cells.frame(browser, dist, tree, scheme, true);
    },
    async framefirst(browser, dist, tree, scheme) {
        return cells.frame(browser, dist, tree, scheme, "first");
    },
    async search(browser, dist) {
        const { ctx, page } = await open(browser, dist, "search");
        try {
            const dock = page.locator("[data-testid=dock]");
            const pick = (c) => (c.match(/\b(expanded|collapsed)\b/) ?? [null])[0];
            const before = pick(await dock.getAttribute("class"));
            const summary = page.getByRole("button", { name: "Find" });
            const named = await summary.count();
            await (named ? summary.first() : dock).click();
            const trace = [];
            for (let i = 0; i < 10; i++) {
                await page.waitForTimeout(80);
                trace.push(pick(await dock.getAttribute("class"))[0]);
            }
            const errors = await page.evaluate(() => window.__errors);
            return { before, named, trace: trace.join(""), field: await page.getByRole("textbox", { name: "Search" }).count(), errors };
        } finally { await ctx.close(); }
    },
};
// The bare rail's end dot: the columns of painted ink past the rail's own box on its
// outer end (the first rail's start, the last rail's end), read from a 2x capture.
cells.dots = async (browser, dist, tree, scheme) => {
    const { ctx, page } = await open(browser, dist, "dots", { deviceScaleFactor: 2 }, scheme);
    try {
        const out = {};
        for (const id of ["first", "last", "nfirst", "nlast"]) {
            const el = page.locator(`[data-testid=${id}]`);
            const box = await el.boundingBox();
            const pad = 12;
            const clip = { x: box.x - pad, y: box.y - pad, width: box.width + 2 * pad, height: box.height + 2 * pad };
            const buf = await page.screenshot({ clip });
            const png = PNG.sync.read(buf);
            const ink = (x) => {
                for (let y = 0; y < png.height; y++) {
                    const i = (y * png.width + x) * 4;
                    const [r, g, b] = [png.data[i], png.data[i + 1], png.data[i + 2]];
                    if (255 * 3 - (r + g + b) > 60) return true;
                }
                return false;
            };
            const cols = [...Array(png.width).keys()].filter(ink);
            const s = 2, edgeL = pad * s, edgeR = (pad + box.width) * s;
            out[id] = {
                rail: [+box.width.toFixed(2), +box.height.toFixed(2)],
                pastStartPx: +(cols.filter((x) => x < edgeL).length / s).toFixed(1),
                pastEndPx: +(cols.filter((x) => x >= edgeR).length / s).toFixed(1),
                contain: await el.evaluate((n) => getComputedStyle(n.querySelector(".pager-worm-layer") ?? n).contain),
            };
            if (id === "nfirst") writeFileSync(join(SHOTS, `dots-${engine}-${scheme}-${tree}.png`), buf);
        }
        return out;
    } finally { await ctx.close(); }
};
// The switcher's third tab: a mouse click, then (a new context) a finger's tap.
cells.layers3 = async (browser, dist) => {
    const out = {};
    for (const how of ["click", "tap", "drag"]) {
        const { ctx, page } = await open(browser, dist, "layers3", how === "tap" ? { hasTouch: true } : {});
        try {
            const tabs = page.locator(".dock-layer-tab");
            out[how] = { tabs: await tabs.count() };
            if (how === "drag") {
                // A pull from the first tab to the second, in ten steps: the spring's snap.
                const a = await tabs.nth(0).boundingBox(), b = await tabs.nth(1).boundingBox();
                await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
                await page.mouse.down();
                await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 10 });
                await page.mouse.up();
                await page.waitForTimeout(700);
                out[how].active = await page.locator("[data-testid=active]").textContent();
                out[how].selected = await tabs.nth(1).getAttribute("aria-selected");
                continue;
            }
            await (how === "tap" ? tabs.nth(2).tap() : tabs.nth(2).click());
            await page.waitForTimeout(500);
            out[how].active = await page.locator("[data-testid=active]").textContent();
            out[how].selected = await tabs.nth(2).getAttribute("aria-selected");
        } catch (e) {
            out[how] = { ...out[how], error: String(e).split("\n")[0] };
        } finally { await ctx.close(); }
    }
    return out;
};
const SCHEMED = new Set(["cap", "capv", "sep"]);

const res = { engine, cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    res.version = browser.version();
    for (const [name, fn] of Object.entries(cells)) {
        if (wanted && !wanted.includes(name)) continue;
        for (const scheme of SCHEMED.has(name) ? ["light", "dark"] : ["light"]) {
            for (const [tree, dist] of Object.entries(DISTS)) {
                const key = SCHEMED.has(name) ? `${name}/${scheme}` : name;
                res.cells[key] ??= {};
                try {
                    res.cells[key][tree] = await fn(browser, dist, tree, scheme);
                } catch (e) {
                    res.cells[key][tree] = { error: String(e).split("\n")[0] };
                }
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 1));
