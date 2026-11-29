// witness-r5.mjs — two Sheet rows of the fifth round (round 3 of the cure).
//
//   node witness-r5.mjs <chromium|webkit> <port> <out.json>
//
// g4    A detented bottom Sheet at 390x844 whose body holds a block 10 px wider than the
//       body and a button 12 px down its inline-start edge. Read: the body's computed
//       overflow-x, its scrollWidth and clientWidth; a sideways scroll attempt (a wheel
//       of 200 px across, in a 390x844 context with touch and no mobile flag, since
//       mobile WebKit refuses the wheel; in Chromium also a 200 px CDP touch swipe to the
//       left in the phone context), and the body's scrollLeft after it; and the focus
//       ring of the edge button: the button focused from the keyboard (Tab, or Alt+Tab
//       in WebKit), its computed outline width and offset, and whether the ring's
//       inline-start edge lies inside the body's clip.
// gl11  A bottom Sheet with `scroll` at 1280x800 with a mouse, `modal={false}` and modal,
//       the page parked at 1000 with a classic 15 px scrollbar (the root's scrollbar
//       styled, in both engines). Read: with 40 rows, eight wheel turns of 300 px over
//       the sheet's body (its end is reached by the fourth), the page's scroll after
//       them; the x of a page element and the root's clientWidth before and while open;
//       and with 8 rows, the page's scroll after a close by Escape, by the close button
//       and (modal) by the scrim.
//
// One browser per run, a new context per cell, closed in finally.
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out] = process.argv.slice(2);
const UA = devices["iPhone 13"].userAgent;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];

async function load(page, query, park) {
    await page.goto(`http://127.0.0.1:${port}/?ps=1&${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
    await page.evaluate((park) => {
        if (park === "stage") {
            const st = document.querySelector('[data-testid="stage"]');
            window.scrollTo(0, st.getBoundingClientRect().top + window.scrollY - 150);
        } else window.scrollTo(0, park);
    }, park);
    await sleep(300);
}

async function centre(page, q) {
    return page.evaluate((q) => {
        const el = document.querySelector(q);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
    }, q);
}

function bodyFn() {
    const b = document.querySelector('[data-testid="body"]');
    if (!b) return null;
    const c = getComputedStyle(b);
    return {
        overflowX: c.overflowX,
        overflowY: c.overflowY,
        scrollWidth: b.scrollWidth,
        clientWidth: b.clientWidth,
        scrollLeft: b.scrollLeft,
        paddingInline: [c.paddingLeft, c.paddingRight],
        marginInline: [c.marginLeft, c.marginRight],
    };
}

function ringFn() {
    const b = document.querySelector('[data-testid="body"]');
    const e = document.querySelector('[data-testid="edge"]');
    const focused = document.activeElement === e;
    const visible = focused && e.matches(":focus-visible");
    const c = getComputedStyle(e);
    const w = visible ? parseFloat(c.outlineWidth) : 2;
    const off = visible ? parseFloat(c.outlineOffset) : 2;
    const br = b.getBoundingClientRect();
    const er = e.getBoundingClientRect();
    const clipLeft = br.left + b.clientLeft;
    const ringLeft = er.left - off - w;
    return {
        focused,
        focusVisible: visible,
        outline: [c.outlineStyle, w, off],
        clipLeft: Math.round(clipLeft * 10) / 10,
        ringLeft: Math.round(ringLeft * 10) / 10,
        whole: ringLeft >= clipLeft - 0.5,
        buttonLeft: Math.round(er.left * 10) / 10,
    };
}

async function g4(browser) {
    const res = { cell: "g4" };
    // The phone context: the open, the ring, and in Chromium the touch swipe.
    let ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: UA });
    try {
        const page = await ctx.newPage();
        await load(page, "s=g4&n=12", "stage");
        const t = await centre(page, '[data-testid="trigger"]');
        await page.touchscreen.tap(t[0], t[1]);
        await sleep(1200);
        res.body = await page.evaluate(bodyFn);
        if (engine === "chromium") {
            const w = await centre(page, '[data-testid="wide"]');
            const cdp = await ctx.newCDPSession(page);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: w[0] + 80, y: w[1] }] });
            for (let i = 1; i <= 14; i++) {
                await sleep(16);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: w[0] + 80 - (200 * i) / 14, y: w[1] }] });
            }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(800);
            res.afterSwipe = await page.evaluate(bodyFn);
        }
        // Keyboard focus to the edge button.
        const key = engine === "webkit" ? "Alt+Tab" : "Tab";
        for (let i = 0; i < 14; i++) {
            const on = await page.evaluate(() => document.activeElement?.getAttribute("data-testid"));
            if (on === "edge") break;
            await page.keyboard.press(key);
            await sleep(60);
        }
        await sleep(200);
        res.ring = await page.evaluate(ringFn);
    } catch (e) {
        res.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    // The wheel context.
    ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: false, hasTouch: true });
    try {
        const page = await ctx.newPage();
        await load(page, "s=g4&n=12", "stage");
        const t = await centre(page, '[data-testid="trigger"]');
        await page.touchscreen.tap(t[0], t[1]);
        await sleep(1200);
        const w = await centre(page, '[data-testid="wide"]');
        await page.mouse.move(w[0], w[1]);
        for (let i = 0; i < 5; i++) {
            await page.mouse.wheel(40, 0);
            await sleep(30);
        }
        await sleep(600);
        res.afterWheel = await page.evaluate(bodyFn);
    } catch (e) {
        res.errorWheel = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return res;
}

async function desk(browser) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    // The root's classic 15 px scrollbar, styled once the page has loaded (`withBar`).

    return { ctx, page };
}

function pageFn() {
    const st = document.querySelector('[data-testid="stage"]');
    const region = document.querySelector('[data-slot="sheet-content-region"]');
    return {
        scrollY: Math.round(window.scrollY),
        stageX: st ? Math.round(st.getBoundingClientRect().left * 10) / 10 : null,
        rootClientWidth: document.documentElement.clientWidth,
        rootOverflow: getComputedStyle(document.documentElement).overflowY,
        regionScrollTop: region ? Math.round(region.scrollTop) : null,
        regionOverscroll: region ? getComputedStyle(region).overscrollBehaviorY : null,
        open: !!document.querySelector('[data-slot="sheet-content"][data-state="open"]'),
    };
}

async function withBar(page) {
    await page.addStyleTag({ content: "html::-webkit-scrollbar{width:15px}html::-webkit-scrollbar-thumb{background:#888}" });
    await sleep(200);
}

async function gl11Wheel(browser, modal) {
    const res = { cell: "gl11-wheel", modal };
    const { ctx, page } = await desk(browser);
    try {
        await load(page, `s=gl11&modal=${modal ? 1 : 0}&n=40`, 1000);
        await withBar(page);
        res.before = await page.evaluate(pageFn);
        const t = await centre(page, '[data-testid="trigger"]');
        await page.mouse.click(t[0], t[1]);
        await sleep(1200);
        res.open = await page.evaluate(pageFn);
        const r = await centre(page, '[data-slot="sheet-content-region"]');
        await page.mouse.move(r[0], r[1]);
        for (let i = 0; i < 8; i++) {
            await page.mouse.wheel(0, 300);
            await sleep(250);
        }
        await sleep(600);
        res.afterWheel = await page.evaluate(pageFn);
    } catch (e) {
        res.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return res;
}

async function gl11Close(browser, modal, route) {
    const res = { cell: "gl11-close", modal, route };
    const { ctx, page } = await desk(browser);
    try {
        await load(page, `s=gl11&modal=${modal ? 1 : 0}&n=8`, 1000);
        await withBar(page);
        res.before = await page.evaluate(pageFn);
        const t = await centre(page, '[data-testid="trigger"]');
        await page.mouse.click(t[0], t[1]);
        await sleep(1200);
        res.open = await page.evaluate(pageFn);
        if (route === "escape") await page.keyboard.press("Escape");
        else if (route === "close") {
            const c = await centre(page, '[data-slot="dialog-close"]');
            await page.mouse.click(c[0], c[1]);
        } else if (route === "scrim") await page.mouse.click(40, 40);
        await sleep(1200);
        res.after = await page.evaluate(pageFn);
    } catch (e) {
        res.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return res;
}

const browser =
    engine === "webkit"
        ? await webkit.launch({ headless: true })
        : await chromium.launch({ headless: true, ignoreDefaultArgs: ["--hide-scrollbars"] });
results.push({ meta: { engine, browser: browser.version(), date: new Date().toISOString() } });
try {
    const r = await g4(browser);
    results.push(r);
    console.log(`${engine} g4 body=${JSON.stringify(r.body)} swipe=${r.afterSwipe?.scrollLeft} wheel=${r.afterWheel?.scrollLeft} ring=${JSON.stringify(r.ring)}${r.error ? " ERROR " + r.error : ""}${r.errorWheel ? " ERRORW " + r.errorWheel : ""}`);
    for (const modal of [false, true]) {
        const w = await gl11Wheel(browser, modal);
        results.push(w);
        console.log(`${engine} gl11 modal=${modal} before=${w.before?.scrollY} open=${w.open?.scrollY} root=${w.open?.rootOverflow} wheel->page ${w.afterWheel?.scrollY} region ${w.afterWheel?.regionScrollTop} os=${w.open?.regionOverscroll} stageX ${w.before?.stageX}->${w.open?.stageX} cw ${w.before?.rootClientWidth}->${w.open?.rootClientWidth}${w.error ? " ERROR " + w.error : ""}`);
        for (const route of modal ? ["escape", "close", "scrim"] : ["escape", "close"]) {
            const c = await gl11Close(browser, modal, route);
            results.push(c);
            console.log(`${engine} gl11 modal=${modal} close=${route} scrollY ${c.before?.scrollY} -> ${c.open?.scrollY} -> ${c.after?.scrollY} closed=${!c.after?.open}${c.error ? " ERROR " + c.error : ""}`);
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
