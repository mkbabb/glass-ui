// kf-site.mjs — keyframes.js's always-open landscape sheet under the cure's hold (the round-4
// critic's note 1). On a short landscape layout (max-width 1023px, max-height 500px) its
// controls sheet is a `modal={false}` right detented sheet that is always open, so on a
// touch phone held sideways the cure holds the root for the page's life.
//
//   node kf-site.mjs <chromium|webkit> <out.json> [url]
//
// The live site (keyframes.babb.dev, glass as keyframes pins it) at 844x390 and 932x430 by
// touch. Read: whether the sheet is open and on which side, the root's scroll range
// (scrollHeight against clientHeight, and the same sideways), the scroll range of `body`,
// and whether a swipe on the stage moves the root (Chromium, CDP touch). Then the cure's
// hold as the lock writes it (`overflow: hidden` on the root, and the width the root gains
// padded on the side that moved), and the same reads again: what changes for the reader
// is what differs. Where the sheet is there (a scene's route, such as `#/cube`; the home
// route has no controls), a swipe on the sheet's body too, with the scrollers' positions
// read after it. One browser per run, a new context per cell, both closed in finally.
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, out, url = "https://keyframes.babb.dev/"] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = devices["iPhone 13"].userAgent;

function read() {
    const html = document.documentElement;
    const body = document.body;
    const sheet = document.querySelector('[data-slot="sheet-content"]');
    const slots = {};
    for (const el of document.querySelectorAll("[data-slot]")) slots[el.dataset.slot] = (slots[el.dataset.slot] || 0) + 1;
    const scrollers = [...document.querySelectorAll("body *")]
        .filter((el) => {
            const cs = getComputedStyle(el);
            return /(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1;
        })
        .slice(0, 6)
        .map((el) => ({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 60), slot: el.dataset.slot || null, range: el.scrollHeight - el.clientHeight, top: Math.round(el.scrollTop) }));
    const r = sheet ? sheet.getBoundingClientRect() : null;
    const stage = document.querySelector("main, #app") || body;
    const s = stage.getBoundingClientRect();
    return {
        root: { scrollH: html.scrollHeight, clientH: html.clientHeight, scrollW: html.scrollWidth, clientW: html.clientWidth, scrollY: Math.round(scrollY), scrollX: Math.round(scrollX), overflow: getComputedStyle(html).overflowY, box: Math.round(html.getBoundingClientRect().width) },
        body: { scrollH: body.scrollHeight, clientH: body.clientHeight, overflow: getComputedStyle(body).overflowY, scrollTop: body.scrollTop },
        sheet: sheet ? { state: sheet.getAttribute("data-state"), side: sheet.getAttribute("data-side"), modal: sheet.getAttribute("data-modal"), box: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)] } : null,
        stage: [Math.round(s.left), Math.round(s.top), Math.round(s.width), Math.round(s.height)],
        slots,
        scrollers,
        title: document.title,
    };
}

function hold() {
    const root = document.documentElement;
    const before = root.getBoundingClientRect();
    root.style.overflow = "hidden";
    const after = root.getBoundingClientRect();
    const cs = getComputedStyle(root);
    if (after.right - before.right > 0.5) root.style.paddingRight = `calc(${cs.paddingRight} + ${after.right - before.right}px)`;
    if (before.left - after.left > 0.5) root.style.paddingLeft = `calc(${cs.paddingLeft} + ${before.left - after.left}px)`;
}

async function swipe(page, ctx, x, y0, y1) {
    if (engine !== "chromium") return null;
    const cdp = await ctx.newCDPSession(page);
    const before = await page.evaluate(() => [Math.round(scrollY), Math.round(scrollX)]);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: y0 }] });
    for (let i = 1; i <= 10; i++) {
        await sleep(16);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y0 + ((y1 - y0) * i) / 10 }] });
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await sleep(600);
    const after = await page.evaluate(() => [Math.round(scrollY), Math.round(scrollX)]);
    await cdp.detach();
    return { before, after };
}

async function cell(browser, w, h) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 3, isMobile: engine === "chromium", hasTouch: true, userAgent: UA });
    const page = await ctx.newPage();
    const res = { engine, viewport: [w, h] };
    try {
        await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
        await sleep(5000);
        res.coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
        res.short = await page.evaluate(() => matchMedia("(max-width: 1023px) and (max-height: 500px)").matches);
        res.glass = await page.evaluate(() => [...document.querySelectorAll("[data-glass-version], meta[name=generator]")].map((e) => e.outerHTML).slice(0, 2));
        res.free = await page.evaluate(read);
        res.freeSwipeUp = await swipe(page, ctx, Math.round(w * 0.3), Math.round(h * 0.7), Math.round(h * 0.2));
        await page.evaluate(hold);
        await sleep(300);
        res.held = await page.evaluate(read);
        res.heldSwipeUp = await swipe(page, ctx, Math.round(w * 0.3), Math.round(h * 0.7), Math.round(h * 0.2));
        if (res.held.sheet) {
            res.heldRailSwipeUp = await swipe(page, ctx, Math.round(w * 0.85), Math.round(h * 0.7), Math.round(h * 0.2));
            res.afterRail = await page.evaluate(read);
        }
    } catch (e) {
        res.error = String(e).slice(0, 300);
    } finally {
        await ctx.close();
    }
    return res;
}

const browser = engine === "webkit" ? await webkit.launch({ headless: true }) : await chromium.launch({ headless: true });
const results = [{ meta: { engine, url, browser: browser.version(), date: new Date().toISOString() } }];
try {
    for (const [w, h] of [[844, 390], [932, 430]]) {
        const r = await cell(browser, w, h);
        results.push(r);
        console.log(JSON.stringify(r));
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
