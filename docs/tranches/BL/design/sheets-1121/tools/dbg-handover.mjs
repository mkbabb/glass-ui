// dbg-handover.mjs <port> <label>: one Chromium page, the detented sheet raised to its top rung
// by a body swipe, then a second body swipe: whether its touchmoves were cancelled, the rung
// scalar before it, and where the list and the box went. One browser, closed in a finally.
import { chromium } from "playwright";
const [port, label, extra = ""] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let browser;
try {
    browser = await chromium.launch({ headless: true });
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const page = await ctx.newPage();
    await page.goto(`http://127.0.0.1:${port}/${label}/?c=1&s=bot&open=1${extra}`);
    await page.waitForFunction(() => window.__cReady === true);
    await sleep(900);
    const cdp = await ctx.newCDPSession(page);
    const at = await page.evaluate(() => { const r = document.querySelector('[data-c="row-8"]').getBoundingClientRect(); return { x: r.left + 40, y: r.top + r.height / 2 }; });
    const swipe = async (dy) => {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: at.x, y: at.y }] });
        for (let i = 1; i <= 12; i += 1) { await sleep(16); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: at.x, y: at.y + (dy * i) / 12 }] }); }
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    };
    const state = () => page.evaluate(() => {
        const plate = document.querySelector('[data-slot="sheet-content"]');
        const body = document.querySelector('[data-c="body"]');
        let scroller = null;
        for (let n = document.elementFromPoint(200, 500); n; n = n.parentElement) { const s = getComputedStyle(n); if (/(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight) { scroller = (n.dataset.slot || n.dataset.c || n.tagName) + " " + n.scrollTop + "/" + (n.scrollHeight - n.clientHeight); break; } }
        const ta = []; for (let n = document.elementFromPoint(200, 500); n; n = n.parentElement) ta.push(`${n.dataset?.slot || n.dataset?.c || n.tagName}:${getComputedStyle(n).touchAction}:${getComputedStyle(n).overflowY}:${getComputedStyle(n).pointerEvents}`);
        return { ta: ta.join(" > "), t: plate?.style.getPropertyValue("--detent-t"), top: Math.round(plate?.getBoundingClientRect().top), list: body.scrollTop, bodyScroll: body.scrollHeight + "/" + body.clientHeight + " " + getComputedStyle(body).overflowY, scroller, detent: window.__c.detent?.value };
    });
    await page.evaluate(() => { window.__sc = {}; document.addEventListener("scroll", (e) => { const n = e.target; const k = n === document ? "document" : (n.dataset?.slot || n.dataset?.c || n.tagName); window.__sc[k] = (window.__sc[k] ?? 0) + 1; }, { capture: true, passive: true }); window.__vv = []; visualViewport.addEventListener("scroll", () => window.__vv.push(Math.round(visualViewport.offsetTop))); });
    await page.evaluate(() => { window.__tm = []; window.addEventListener("touchmove", (e) => window.__tm.push(`${e.cancelable ? "c" : "u"}${e.defaultPrevented ? "P" : "-"}`), { passive: true }); });
    const out = { before: await state() };
    await swipe(-220); await sleep(900);
    out.afterUp1 = await state(); out.tm1 = await page.evaluate(() => window.__tm.splice(0).join(" "));
    if (process.env.SYN) {
        const p2 = await page.evaluate(() => { const r = document.querySelector('[data-c="row-12"]').getBoundingClientRect(); return { x: Math.round(r.left + 40), y: Math.round(r.top + r.height / 2) }; });
        out.synAt = p2;
        await cdp.send("Input.synthesizeScrollGesture", { x: p2.x, y: p2.y, yDistance: -220, speed: 600, gestureSourceType: "touch", preventFling: true });
    } else await swipe(-220);
    await sleep(900);
    out.afterUp2 = await state(); out.tm2 = await page.evaluate(() => window.__tm.splice(0).join(" ")); out.scrolls = await page.evaluate(() => ({ sc: window.__sc, vv: window.__vv.slice(-3), scale: visualViewport.scale }));
    console.log(label, JSON.stringify(out, null, 1));
    await ctx.close();
} finally {
    if (browser) await browser.close().catch(() => {});
}
