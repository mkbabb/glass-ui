// probe.mjs <chromium|webkit> <out.json> <cell,...> [light|dark]: round 2's cells, each
// read on the stack's page (trees/d1/page2-dist-stack, RED) and the cure's (page2-dist,
// GREEN). Served through page.route; no server runs. One browser per run; a new context
// per cell and tree, each closed in a finally, and the browser closed in a finally.
// REDUCE=1 sets Reduce Motion on every context.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only, schemeArg] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1";
const DISTS = { stack: join(TREE, "page2-dist-stack"), cure: join(TREE, "page2-dist") };
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const wanted = only.split(",");
const scheme = schemeArg ?? "light";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(browser, dist, cell, opts = {}) {
    const ctx = await browser.newContext({
        viewport: { width: 1000, height: 800 }, colorScheme: scheme,
        ...(process.env.REDUCE ? { reducedMotion: "reduce" } : {}), ...opts,
    });
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=${cell}&scheme=${scheme}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    return { ctx, page };
}

// Samples the capsule dock's painted corners on every frame for `n` frames.
const SAMPLER = (n) => {
    const dock = document.querySelector(".glass-dock");
    const plate = dock.querySelector(":scope > .dock-plate");
    const capP = dock.querySelector(".dock-capsule-plate");
    const vertical = dock.classList.contains("vertical");
    const two = (s) => { const [a, b] = s.split(" ").map(parseFloat); return [a, b ?? a]; };
    const paint = (el) => {
        const cs = getComputedStyle(el);
        const c = { ss: two(cs.borderStartStartRadius), se: two(cs.borderStartEndRadius), es: two(cs.borderEndStartRadius), ee: two(cs.borderEndEndRadius) };
        const W = el.offsetWidth, H = el.offsetHeight, r = el.getBoundingClientRect();
        const f = Math.min(1, W / (c.ss[0] + c.se[0]), W / (c.es[0] + c.ee[0]), H / (c.ss[1] + c.es[1]), H / (c.se[1] + c.ee[1]));
        const sx = W ? r.width / W : 1, sy = H ? r.height / H : 1;
        const p = {};
        for (const k of ["ss", "se", "es", "ee"]) p[k] = [+(c[k][0] * f * sx).toFixed(2), +(c[k][1] * f * sy).toFixed(2)];
        return { p, hidden: getComputedStyle(el).visibility === "hidden" || +getComputedStyle(el).opacity === 0 };
    };
    window.__frames = [];
    const sample = () => {
        const a = paint(plate), b = capP ? paint(capP) : null;
        const seamK = vertical ? "ee" : "se";
        const capOn = b && !b.hidden;
        window.__frames.push({
            t: Math.round(performance.now()), m: dock.hasAttribute("data-morphing") ? "m" : dock.classList.contains("expanded") ? "e" : "c",
            lead: a.p.ss, seam: a.p[seamK], trail: capOn ? b.p[vertical ? "ee" : "se"] : a.p[seamK], cap: !!capOn,
        });
        if (window.__frames.length < n) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
};
const steps = (frames) => {
    const out = {};
    for (const k of ["lead", "seam", "trail"]) {
        let step = 0, at = -1;
        for (let i = 1; i < frames.length; i++) {
            const d = Math.max(Math.abs(frames[i][k][0] - frames[i - 1][k][0]), Math.abs(frames[i][k][1] - frames[i - 1][k][1]));
            if (d > step) { step = d; at = i; }
        }
        out[k] = { step: +step.toFixed(2), at: at >= 0 ? [frames[at - 1].m + JSON.stringify(frames[at - 1][k]), frames[at].m + JSON.stringify(frames[at][k])] : null };
    }
    return out;
};
const strip = (frames, k) => frames.map((f) => `${f.m}${Math.min(...f[k]).toFixed(1)}`).join(" ");

async function pointBetweenSeats(page, sel) {
    return page.evaluate((sel) => {
        const box = document.querySelector(sel);
        const r = box.getBoundingClientRect();
        for (let y = r.top + 2; y < r.bottom - 1; y += 2) {
            for (let x = r.left + 1; x < r.right - 1; x += 1) {
                const el = document.elementFromPoint(x, y);
                if (el && box.contains(el) && !el.closest("button, [role=tab], a, input")) return { x, y, hit: el.className };
            }
        }
        return null;
    }, sel);
}
async function pressThenKey(page, sel) {
    const pt = await pointBetweenSeats(page, sel);
    if (!pt) return { error: "no point between seats" };
    await page.mouse.click(pt.x, pt.y);
    await sleep(150);
    const afterPress = await page.evaluate(() => document.activeElement?.tagName + "." + (document.activeElement?.className ?? ""));
    await page.keyboard.press("a");
    await sleep(150);
    const r = await page.evaluate(() => {
        const a = document.activeElement, cs = getComputedStyle(a);
        return { active: a.tagName + "." + a.className, focusVisible: a.matches(":focus-visible"), outline: `${cs.outlineStyle} ${cs.outlineWidth}` };
    });
    return { hit: pt.hit, afterPress, ...r };
}

const cells = {
    async cap(browser, dist, cell) {
        const { ctx, page } = await open(browser, dist, cell);
        try {
            await sleep(700);
            await page.evaluate(SAMPLER, 70);
            await sleep(80);
            await page.click("[data-testid=away]");
            await sleep(1500);
            const fold = await page.evaluate(() => window.__frames);
            await page.evaluate(SAMPLER, 70);
            await sleep(80);
            // The summary opens it; the folded dock's centre can be the capsule's seat.
            const b = await page.locator(".dock-layer--summary").boundingBox();
            await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
            await sleep(1500);
            const openF = await page.evaluate(() => window.__frames);
            return {
                rest: fold[0], folded: fold.at(-1), opened: openF.at(-1),
                fold: steps(fold), open: steps(openF),
                foldLead: strip(fold, "lead"), foldSeam: strip(fold, "seam"), foldTrail: strip(fold, "trail"),
                openLead: strip(openF, "lead"), openTrail: strip(openF, "trail"),
                errors: await page.evaluate(() => window.__errors),
            };
        } finally { await ctx.close(); }
    },
    async ring(browser, dist) {
        const { ctx, page } = await open(browser, dist, "ring");
        try { await sleep(500); return await pressThenKey(page, ".dock-layer--full"); } finally { await ctx.close(); }
    },
    async facering(browser, dist) {
        const { ctx, page } = await open(browser, dist, "facering");
        try { await sleep(500); return await pressThenKey(page, ".dock-face.is-active"); } finally { await ctx.close(); }
    },
    async fallback(browser, dist) {
        const { ctx, page } = await open(browser, dist, "fallback");
        try {
            await sleep(400);
            await page.focus("[data-testid=before]");
            await page.keyboard.press("Tab");
            await sleep(150);
            await page.keyboard.press("Enter");
            await sleep(900);
            return await page.evaluate(() => {
                const a = document.activeElement, cs = getComputedStyle(a);
                return { dock: document.querySelector(".glass-dock").className, active: a.className, focusVisible: a.matches(":focus-visible"), outline: `${cs.outlineStyle} ${cs.outlineWidth}` };
            });
        } finally { await ctx.close(); }
    },
    async frametap(browser, dist, cell = "frametap", how = "tap") {
        const { ctx, page } = await open(browser, dist, cell, how === "tap" ? { hasTouch: true } : {});
        try {
            await sleep(500);
            const seat = await page.locator("[data-testid=seat]").boundingBox();
            if (how === "tap") await page.touchscreen.tap(seat.x + seat.width / 2, seat.y + seat.height / 2);
            else await page.mouse.click(seat.x + seat.width / 2, seat.y + seat.height / 2);
            await sleep(250);
            const fr = await page.locator(cell === "shadow" ? "[data-testid=host]" : "[data-testid=outer]").boundingBox();
            await page.mouse.click(fr.x + 40, fr.y + 40);
            let posture = "";
            for (let i = 0; i < 15; i++) {
                await sleep(100);
                posture += await page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "e" : "c"));
            }
            const active = await page.evaluate(() => {
                let a = document.activeElement; const path = [a?.tagName];
                while (a?.shadowRoot?.activeElement) { a = a.shadowRoot.activeElement; path.push(a.tagName); }
                return path.join(">");
            });
            return { posture, active };
        } finally { await ctx.close(); }
    },
    async presstap(browser, dist) { return cells.frametap(browser, dist, "presstap", "mouse"); },
    async shadow(browser, dist) { return cells.frametap(browser, dist, "shadow", "tap"); },
    // Chromium only: a finger held still on a seat for 7.5 s over CDP, then lifted.
    async fingerhold(browser, dist) {
        const { ctx, page } = await open(browser, dist, "frametap", { hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } });
        try {
            await sleep(300);
            const seat = await page.locator("[data-testid=seat]").boundingBox();
            const cdp = await ctx.newCDPSession(page);
            const pt = { x: seat.x + seat.width / 2, y: seat.y + seat.height / 2 };
            const post = () => page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "e" : "c"));
            await page.evaluate(() => { window.__ev = []; for (const t of ["pointerdown", "pointerup", "pointercancel", "mouseover", "mousedown", "focusin", "mouseup", "click"]) window.addEventListener(t, (e) => window.__ev.push(t), true); });
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [pt] });
            let held = "";
            for (let i = 0; i < 15; i++) { await sleep(500); held += await post(); }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            let lifted = "";
            for (let i = 0; i < 12; i++) { await sleep(500); lifted += await post(); }
            const active = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
            const away = { x: 20, y: 760 };
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [away] });
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            let elsewhere = "";
            for (let i = 0; i < 6; i++) { await sleep(250); elsewhere += await post(); }
            return { held, lifted, active, elsewhere, ev: [...new Set(await page.evaluate(() => window.__ev))].join(",") };
        } finally { await ctx.close(); }
    },
    async phone(browser, dist) {
        const res = {};
        for (const width of [360, 390, 430]) {
            const opts = { hasTouch: true, viewport: { width, height: 800 }, ...(engine === "chromium" ? { isMobile: true } : {}) };
            const { ctx, page } = await open(browser, dist, "phone", opts);
            try {
                await sleep(700);
                res[width] = await page.evaluate(() => {
                    const vw = innerWidth;
                    const one = (id) => {
                        const dock = document.querySelector(`[data-testid=${id}]`);
                        const plate = dock.querySelector(":scope > .dock-plate").getBoundingClientRect();
                        const cap = dock.querySelector(".dock-capsule-plate")?.getBoundingClientRect();
                        const run = dock.querySelector(".dock-layer--full");
                        const ctl = [...dock.querySelectorAll("button, [role=tab]")].filter((b) => b.offsetParent && !b.closest("[inert]"));
                        const clipped = ctl.filter((b) => {
                            const r = b.getBoundingClientRect();
                            const inPlate = r.left >= plate.left - 0.5 && r.right <= plate.right + 0.5;
                            const inCap = cap && r.left >= cap.left - 0.5 && r.right <= cap.right + 0.5;
                            return !(inPlate || inCap) || r.left < -0.5 || r.right > vw + 0.5;
                        }).map((b) => (b.getAttribute("aria-label") ?? b.textContent.trim()) + "@" + Math.round(b.getBoundingClientRect().left) + "-" + Math.round(b.getBoundingClientRect().right));
                        return {
                            w: Math.round(dock.getBoundingClientRect().width), h: Math.round(dock.getBoundingClientRect().height),
                            heights: [...new Set(ctl.map((b) => Math.round(b.getBoundingClientRect().height)))].join("/"),
                            runScroll: run.scrollWidth - run.clientWidth, clipped,
                        };
                    };
                    return { coarse: matchMedia("(pointer: coarse)").matches, tabs: one("tabs"), layers: one("layers") };
                });
            } finally { await ctx.close(); }
        }
        return res;
    },
};

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const res = { engine, version: browser.version(), scheme, reduce: !!process.env.REDUCE, cells: {} };
try {
    for (const name of wanted) {
        const fn = name.startsWith("cap-") ? cells.cap : cells[name];
        res.cells[name] = {};
        for (const tree of ["stack", "cure"]) {
            try { res.cells[name][tree] = await fn(browser, DISTS[tree], name); }
            catch (e) { res.cells[name][tree] = { error: String(e).split("\n")[0] }; }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(res, null, 2));
console.log(`wrote ${out}`);
