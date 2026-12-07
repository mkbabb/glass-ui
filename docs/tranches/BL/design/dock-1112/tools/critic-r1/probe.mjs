// probe.mjs <chromium|webkit> <out.json> [cell,...]: the critic's round-1 cells, each read on
// the stack's page (trees/c1/cpage-dist-stack, RED) and the cure's (cpage-dist, GREEN).
// Served through page.route; no server runs. One browser per run; a new context per cell
// and tree, each closed in a finally, and the browser closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only, schemeArg] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/c1";
const DISTS = { stack: join(TREE, "cpage-dist-stack"), cure: join(TREE, "cpage-dist") };
const FONT = readFileSync("/System/Library/Fonts/Supplemental/Courier New.ttf");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const wanted = only ? only.split(",") : null;
const scheme = schemeArg ?? "light";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(browser, dist, cell, opts = {}, early = false) {
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, colorScheme: scheme, ...opts });
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        if (u.pathname === "/late.ttf") {
            await sleep(1500);
            return route.fulfill({ status: 200, contentType: "font/ttf", body: FONT });
        }
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=${cell}&scheme=${scheme}`, early ? { waitUntil: "commit" } : {});
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    return { ctx, page };
}

const cells = {
    async layers3(browser, dist) {
        const res = {};
        for (const how of ["click", "tap"]) {
            const { ctx, page } = await open(browser, dist, "layers3", how === "tap" ? { hasTouch: true } : {});
            try {
                await sleep(500);
                const tab = page.locator(".dock-layer-tab").nth(2);
                const b = await tab.boundingBox();
                if (how === "click") await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
                else await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
                await sleep(700);
                res[how] = { active: await page.locator("[data-testid=active]").textContent(), errors: await page.evaluate(() => window.__errors) };
            } finally { await ctx.close(); }
        }
        return res;
    },

    async facering(browser, dist) {
        const { ctx, page } = await open(browser, dist, "facering");
        try {
            await sleep(500);
            // A point on the active face that hits no control: a press between seats.
            const pt = await page.evaluate(() => {
                const face = document.querySelector(".dock-face.is-active");
                const r = face.getBoundingClientRect();
                for (let y = r.top + 2; y < r.bottom - 1; y += 2) {
                    for (let x = r.left + 1; x < r.right - 1; x += 1) {
                        const el = document.elementFromPoint(x, y);
                        if (el && face.contains(el) && !el.closest("button, [role=tab], a, input")) return { x, y, hit: el.className };
                    }
                }
                return null;
            });
            if (!pt) return { error: "no point between seats" };
            await page.mouse.click(pt.x, pt.y);
            await sleep(150);
            const afterPress = await page.evaluate(() => document.activeElement?.className ?? null);
            await page.keyboard.press("a");
            await sleep(150);
            const r = await page.evaluate(() => {
                const a = document.activeElement;
                const cs = getComputedStyle(a);
                return { active: a.className, focusVisible: a.matches(":focus-visible"), outline: `${cs.outlineStyle} ${cs.outlineWidth}` };
            });
            return { pt, afterPress, ...r };
        } finally { await ctx.close(); }
    },

    async fallback(browser, dist) {
        const { ctx, page } = await open(browser, dist, "fallback");
        try {
            await sleep(400);
            await page.focus("[data-testid=before]");
            await page.keyboard.press("Tab");
            await sleep(150);
            const onSummary = await page.evaluate(() => document.activeElement?.className ?? null);
            await page.keyboard.press("Enter");
            await sleep(900);
            const r = await page.evaluate(() => {
                const a = document.activeElement;
                const cs = getComputedStyle(a);
                const dock = document.querySelector(".glass-dock");
                return { dock: dock.className, active: a.className, focusVisible: a.matches(":focus-visible"), outline: `${cs.outlineStyle} ${cs.outlineWidth}` };
            });
            return { onSummary, ...r };
        } finally { await ctx.close(); }
    },

    async font(browser, dist) {
        const { ctx, page } = await open(browser, dist, "font", {}, true);
        try {
            const read = () => page.evaluate(() => {
                const one = (id) => {
                    const dock = document.querySelector(`[data-testid=${id}]`);
                    const run = dock.querySelector(".dock-layer--full");
                    const plate = dock.querySelector(":scope > .dock-plate").getBoundingClientRect();
                    const seats = [...run.querySelectorAll("button")].map((b) => b.getBoundingClientRect());
                    const lastRight = Math.max(...seats.map((s) => s.right));
                    return {
                        cls: dock.className.includes("expanded") ? "expanded" : "collapsed",
                        expandedPx: dock.style.getPropertyValue("--dock-expanded-px"),
                        collapsedPx: dock.style.getPropertyValue("--dock-collapsed-px"),
                        rootW: +dock.getBoundingClientRect().width.toFixed(1),
                        plateW: +plate.width.toFixed(1),
                        seatW: seats.map((s) => +s.width.toFixed(1)),
                        overPlate: +(lastRight - plate.right).toFixed(1),
                        runScroll: run.scrollWidth - run.clientWidth,
                    };
                };
                return { faces: [...document.fonts].filter((f) => f.family.includes("LateFont")).map((f) => f.status).join(","), open: one("open"), folded: one("folded") };
            });
            const before = await read();
            await sleep(3000);
            const after = await read();
            // Open the folded dock by hover and read its settled box.
            const f = await page.locator("[data-testid=folded]").boundingBox();
            await page.mouse.click(f.x + f.width / 2, f.y + f.height / 2);
            await sleep(1600);
            const opened = await read();
            return { before, after, opened: opened.folded, errors: await page.evaluate(() => window.__errors) };
        } finally { await ctx.close(); }
    },

    async frametap(browser, dist) {
        const { ctx, page } = await open(browser, dist, "frametap", { hasTouch: true });
        try {
            await sleep(500);
            const seat = await page.locator("[data-testid=seat]").boundingBox();
            await page.touchscreen.tap(seat.x + seat.width / 2, seat.y + seat.height / 2);
            await sleep(250);
            const afterTap = await page.evaluate(() => document.activeElement?.tagName + "." + (document.activeElement?.className ?? ""));
            const fr = await page.locator("[data-testid=outer]").boundingBox();
            await page.mouse.click(fr.x + 40, fr.y + 40);
            let posture = "";
            for (let i = 0; i < 15; i++) {
                await sleep(100);
                posture += await page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "e" : "c"));
            }
            const active = await page.evaluate(() => document.activeElement?.tagName);
            return { afterTap, posture, active };
        } finally { await ctx.close(); }
    },

    // Chromium only: a finger held still on a seat for 7.5 s over CDP, then lifted.
    async fingerhold(browser, dist) {
        const { ctx, page } = await open(browser, dist, "frametap", { hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } });
        try {
            await sleep(300);
            const seat = await page.locator("[data-testid=seat]").boundingBox();
            const cdp = await ctx.newCDPSession(page);
            const pt = { x: seat.x + seat.width / 2, y: seat.y + seat.height / 2 };
            const post = () => page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "e" : "c"));
            const media = await page.evaluate(() => ({ hover: matchMedia("(hover: hover)").matches, coarse: matchMedia("(pointer: coarse)").matches }));
            await page.evaluate(() => { window.__ev = []; for (const t of ["pointerdown", "pointerup", "pointercancel", "click", "contextmenu", "mousedown", "focusin"]) window.addEventListener(t, (e) => window.__ev.push(t + ":" + (e.pointerType ?? "") + ":" + Math.round(performance.now())), true); });
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [pt] });
            let held = "";
            for (let i = 0; i < 15; i++) { await sleep(500); held += await post(); }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            let lifted = "";
            for (let i = 0; i < 20; i++) { await sleep(500); lifted += await post(); }
            const active = await page.evaluate(() => document.activeElement?.tagName + "." + document.activeElement?.className);
            const dock = await page.evaluate(() => document.querySelector(".glass-dock").className);
            const ev = await page.evaluate(() => window.__ev);
            return { media, held, lifted, active, dock, ev };
            return { held, lifted };
        } finally { await ctx.close(); }
    },

    async shadow(browser, dist) {
        const { ctx, page } = await open(browser, dist, "shadow");
        try {
            await sleep(600);
            const inner = await page.locator("[data-testid=host]").boundingBox();
            await page.mouse.click(inner.x + 40, inner.y + 40);
            await sleep(200);
            const a = await page.evaluate(() => ({ active: document.activeElement?.tagName, deep: document.activeElement?.shadowRoot?.activeElement?.tagName ?? null }));
            const outer = await page.locator("[data-testid=outer]").boundingBox();
            await page.mouse.click(outer.x + 40, outer.y + 40);
            await sleep(200);
            const b = await page.evaluate(() => ({ active: document.activeElement?.tagName }));
            return { innerFrameClick: a, outerFrameClick: b };
        } finally { await ctx.close(); }
    },

    async cappill(browser, dist) {
        return cells.caprnd(browser, dist, "cappill");
    },
    async caprnd(browser, dist, cell = "caprnd") {
        const { ctx, page } = await open(browser, dist, cell, process.env.REDUCE ? { reducedMotion: "reduce" } : {});
        try {
            await sleep(600);
            await page.evaluate(() => {
                const dock = document.querySelector(".glass-dock");
                const plate = dock.querySelector(":scope > .dock-plate");
                const px = (v) => parseFloat(v);
                const h = (v) => px(v.split(" ")[0]);
                const v = (v) => px(v.split(" ").at(-1));
                window.__frames = [];
                const sample = () => {
                    const cs = getComputedStyle(plate);
                    const r = plate.getBoundingClientRect();
                    const c = { ss: cs.borderStartStartRadius, se: cs.borderStartEndRadius, es: cs.borderEndStartRadius, ee: cs.borderEndEndRadius };
                    const ow = plate.offsetWidth, oh = plate.offsetHeight;
                    const f = Math.min(1, ow / (h(c.ss) + h(c.se)), ow / (h(c.es) + h(c.ee)), oh / (v(c.ss) + v(c.es)), oh / (v(c.se) + v(c.ee)));
                    window.__frames.push({
                        t: Math.round(performance.now()), morph: dock.hasAttribute("data-morphing"), exp: dock.classList.contains("expanded"),
                        lead: c.ss, seam: c.se, factor: +f.toFixed(4), seamPaint: +(v(c.se) * f).toFixed(2), w: +r.width.toFixed(1),
                    });
                    if (window.__frames.length < 45) requestAnimationFrame(sample);
                };
                requestAnimationFrame(sample);
            });
            await sleep(120);
            await page.click("[data-testid=away]");
            await sleep(1200);
            const frames = await page.evaluate(() => window.__frames);
            // The largest one-frame change of the seam's painted corner.
            let step = 0, at = -1;
            for (let i = 1; i < frames.length; i++) { const d = Math.abs(frames[i].seamPaint - frames[i - 1].seamPaint); if (d > step) { step = d; at = i; } }
            return { rest: frames[0], step: +step.toFixed(2), stepAt: at >= 0 ? [frames[at - 1], frames[at]] : null, frames: frames.map((f) => `${f.morph ? "m" : f.exp ? "e" : "c"}:${f.seamPaint}`).join(" ") };
        } finally { await ctx.close(); }
    },
};

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const res = { engine, version: browser.version(), scheme, reduce: !!process.env.REDUCE, cells: {} };
try {
    for (const [name, fn] of Object.entries(cells)) {
        if (wanted && !wanted.includes(name)) continue;
        res.cells[name] = {};
        for (const tree of ["stack", "cure"]) {
            try { res.cells[name][tree] = await fn(browser, DISTS[tree]); }
            catch (e) { res.cells[name][tree] = { error: String(e).split("\n")[0] }; }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(res, null, 2));
console.log(JSON.stringify(res, null, 1).slice(0, 6000));
