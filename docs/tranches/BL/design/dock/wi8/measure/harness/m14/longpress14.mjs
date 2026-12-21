// longpress14.mjs: MEASURE-14 part H.4 (RU-388 as amended M13-9). m12/w1121b/longpress.mjs with one addition: each case
// prints which arm called fireLongPress (the long press's timer or the `contextmenu` arm), read from the build's d14-lparm
// diag log (window.__h12, m14/plant14.py); a build without the diag prints "unlogged". Nothing else changed.
// MEASURE-12 part H.2/H.3, the resume (RU-262, RU-313): a copy of the 11.2.1 lane probe named below, its tree path
// taken from W12_TREE (the current build's tree .m10-tip, each page built there per state by m12/w1121b.sh) and WebKit
// launched as 2287. Nothing else changed.
// Copied for the 11.2.1 landing's third part from the part-two critic's round-3 probe; the
// trees are this seat's scratch tree's page builds (cpage-<tree>-dist): base (63f2dc716) and head.
// longpress.mjs <chromium|webkit> <out.json>: the critic's round-3 touch read. A touch
// pointer has no hover, so a coarse dock opens by a tap on its face (a press) or by a long
// press on a persistent seat (`gear`, pend=1), which pins it open with no click. The long
// press is held 600 ms on `gear` (Chromium: CDP touches; WebKit: dispatched touch pointer
// events, which is what the dock's long press reads), then lifted; `d` ms after the root
// first carries `.expanded`, a real tap lands on a seat where it is drawn then: `theme` (a
// capsule seat) or `card2` (a run seat). Reads at the tap the root's race mark and morph,
// what is under the point and the capsule's opacity; after, the capsule's and the run's
// click counts. Trees r2 and head. One browser per run, a new context per cell, each closed
// in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
const T = process.env.W12_TREE;
const TREES = (process.env.TREES ?? "base,head").split(",");
const CTXS = (process.env.CTXS ?? "light-390-hover,dark-390-press,dark-1440-hover,light-1440-press").split(",");
const SEATS = (process.env.SEATS ?? "theme,card2").split(",");
const DS = (process.env.DS ?? "120,200,280").split(",").map(Number);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function cell(browser, tree, ctxName, seat, d) {
    const [scheme, width, expand] = ctxName.split("-");
    const dist = join(T, `cpage-${tree}-dist`);
    const ctx = await browser.newContext({
        viewport: width === "390" ? { width: 390, height: 844 } : { width: 1440, height: 900 },
        colorScheme: scheme,
        hasTouch: true,
        isMobile: engine === "chromium",
    });
    try {
        await ctx.route("http://page.local/**", async (route) => {
            const u = new URL(route.request().url());
            let p = u.pathname.replace(/^\/page\//, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(dist, p);
            if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
        });
        const page = await ctx.newPage();
        await page.addInitScript(() => { window.__h12 = []; });
        await page.goto(`http://page.local/page/?cell=site&pend=1&expand=${expand}&scheme=${scheme}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await page.evaluate(() => {
            window.__flipAt = null;
            window.__settleAt = null;
            const d = document.querySelector('[data-testid="dock"]');
            new MutationObserver(() => {
                if (window.__flipAt === null && d.classList.contains("expanded")) window.__flipAt = performance.now();
                if (window.__flipAt !== null && window.__settleAt === null && !d.hasAttribute("data-morphing") && d.classList.contains("expanded")) window.__settleAt = performance.now();
            }).observe(d, { attributes: true, attributeFilter: ["class", "data-morphing"] });
        });
        const g = await page.locator('[data-testid="gear"]').boundingBox();
        const gx = Math.round(g.x + g.width / 2);
        const gy = Math.round(g.y + g.height / 2);
        let cdp = null;
        if (engine === "chromium") {
            cdp = await ctx.newCDPSession(page);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: gx, y: gy, id: 1 }] });
            await sleep(600);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        } else {
            await page.evaluate(([x, y]) => {
                const el = document.elementFromPoint(x, y);
                const o = { pointerType: "touch", pointerId: 41, isPrimary: true, clientX: x, clientY: y, screenX: x, screenY: y, bubbles: true, composed: true, cancelable: true, button: 0, buttons: 1 };
                el.dispatchEvent(new PointerEvent("pointerdown", o));
                window.__lpEl = el;
            }, [gx, gy]);
            await sleep(600);
            await page.evaluate(([x, y]) => {
                const o = { pointerType: "touch", pointerId: 41, isPrimary: true, clientX: x, clientY: y, screenX: x, screenY: y, bubbles: true, composed: true, cancelable: true, button: 0, buttons: 0 };
                window.__lpEl.dispatchEvent(new PointerEvent("pointerup", o));
            }, [gx, gy]);
        }
        const flipped = await page.waitForFunction(() => window.__flipAt !== null, null, { timeout: 3000, polling: "raf" }).then(() => true, () => false);
        if (!flipped) return { tree, ctx: ctxName, seat, d, error: "no flip after the long press" };
        const since = await page.evaluate(() => performance.now() - window.__flipAt);
        if (d > since) await sleep(d - since);
        const s = await page.locator(`[data-testid="${seat}"]`).boundingBox();
        const px = Math.round(s.x + s.width / 2);
        const py = Math.round(s.y + s.height / 2);
        const atTap = await page.evaluate(([x, y]) => {
            const dk = document.querySelector('[data-testid="dock"]');
            const cap = dk.querySelector(".dock-capsule:not([data-copy])");
            const under = document.elementFromPoint(x, y);
            return {
                sinceFlip: Math.round(performance.now() - window.__flipAt),
                posture: dk.hasAttribute("data-morphing") ? "m" : dk.classList.contains("collapsed") ? "c" : "e",
                race: dk.hasAttribute("data-press-race"),
                under: under ? (under.closest("[data-testid]")?.getAttribute("data-testid") ?? String(under.className).slice(0, 40)) : null,
                capsuleOpacity: cap ? getComputedStyle(cap).opacity : null,
                capsulePE: cap ? getComputedStyle(cap).pointerEvents : null,
            };
        }, [px, py]);
        await page.touchscreen.tap(px, py);
        await sleep(700);
        const res = await page.evaluate(() => ({
            capsuleClicks: window.__presses(),
            runClicks: window.__runPresses(),
            expanded: !document.querySelector('[data-testid="dock"]').classList.contains("collapsed"),
            morphMs: window.__settleAt && window.__flipAt ? Math.round(window.__settleAt - window.__flipAt) : null,
            errors: window.__errors,
            arms: (window.__h12 || []).filter((x) => x.k === "longpress").map((x) => x.arm),
        }));
        if (cdp) await cdp.detach().catch(() => {});
        return { tree, ctx: ctxName, seat, d, point: [px, py], atTap, ...res };
    } finally {
        await ctx.close();
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
const results = { engine, version: browser.version(), cells: [] };
try {
    for (const c of CTXS)
        for (const tree of TREES)
            for (const seat of SEATS)
                for (const d of DS) {
                    const tag = `${engine} ${c} ${tree} ${seat} +${d}`;
                    try {
                        const r = await Promise.race([cell(browser, tree, c, seat, d), new Promise((_, rej) => setTimeout(() => rej(new Error("cell over 45 s")), 45000))]);
                        results.cells.push(r);
                        if (r.error) { console.log(`${tag}: ${r.error}`); continue; }
                        const a = r.atTap;
                        console.log(`${tag}: at tap +${a.sinceFlip} ${a.posture} race ${a.race} under ${a.under} op ${a.capsuleOpacity} pe ${a.capsulePE} | capsule clicks ${r.capsuleClicks} run clicks ${r.runClicks} expanded ${r.expanded} morph ${r.morphMs} | the long press's arm ${r.arms?.length ? r.arms.join("+") : "unlogged"}`);
                    } catch (e) {
                        results.cells.push({ tree, ctx: c, seat, d, error: String(e).slice(0, 300) });
                        console.log(`${tag}: ERROR ${String(e).slice(0, 160)}`);
                    }
                }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
