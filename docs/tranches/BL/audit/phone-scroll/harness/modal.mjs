// modal.mjs — a modal Popover, DropdownMenu and ContextMenu closed by a tap beside them.
//
//   node modal.mjs <chromium|webkit> <port> <out.json>
//
// reka's modal popover and menu turn `body`'s pointer events off, so a tap beside the
// plate lands on `html`. Each cell, at 390x844 and at 844x390 (isMobile, hasTouch, an
// iPhone user agent): the surface opens (a tap on the trigger; the ContextMenu by a
// tap on the page and then a `contextmenu` event on its region, since Playwright WebKit
// cannot hold a finger down), then
//   (a) one tap on a plain block of the page beside it, read 1 s later;
//   (b) opened again, one tap on the press target (a button at the top right), read 1 s
//       later with the button's click count.
// Each read records whether the plate is open, the root's and body's overflow, body's
// pointer events, and how many outside layers are laid.
//
// One browser per run, a new context per cell, closed in finally.
// Under the guard: guarded [--exclusive webkit] --timeout 20 -- node modal.mjs ...
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out] = process.argv.slice(2);
const UA = devices["iPhone 13"].userAgent;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PLATE = { mpop: '[data-slot="popover-content"]', mdropdown: '[data-slot="menu-content"]', mcontext: '[data-slot="menu-content"]' };

function stateFn(plateSel) {
    const plate = document.querySelector(plateSel);
    return {
        open: !!plate && plate.getAttribute("data-state") === "open",
        present: !!plate,
        rootOverflow: getComputedStyle(document.documentElement).overflowY,
        bodyOverflow: getComputedStyle(document.body).overflowY,
        bodyPointer: document.body.style.pointerEvents || "",
        layer: document.querySelectorAll('[data-slot="overlay-outside"]').length,
        coarse: window.matchMedia("(pointer: coarse)").matches,
        pressed: window.__psPressed ?? 0,
        scrollY: Math.round(window.scrollY),
    };
}

async function centre(page, q) {
    return page.evaluate((q) => {
        const el = document.querySelector(q);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
    }, q);
}

async function open(page, s) {
    const t = await centre(page, '[data-testid="trigger"]');
    if (s === "mcontext") {
        // A tap on the page first, so the last press is a touch; then the region's menu.
        await page.touchscreen.tap(30, 30);
        await sleep(300);
        await page.evaluate(([x, y]) => {
            const el = document.querySelector('[data-testid="trigger"]');
            el.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 2 }));
        }, t);
    } else {
        await page.touchscreen.tap(t[0], t[1]);
    }
    await sleep(900);
}

// A plain block beside the plate: the first `.ps-block` point that no plate covers.
async function besidePoint(page, plateSel) {
    return page.evaluate((plateSel) => {
        const plate = document.querySelector(plateSel)?.getBoundingClientRect();
        for (const [x, y] of [[30, 30], [30, innerHeight - 30], [innerWidth - 30, innerHeight - 30], [innerWidth / 2, 30]]) {
            if (plate && x >= plate.left && x <= plate.right && y >= plate.top && y <= plate.bottom) continue;
            const hit = document.elementFromPoint(x, y);
            if (hit && hit.closest(".ps-press")) continue;
            return [Math.round(x), Math.round(y)];
        }
        return [30, 30];
    }, plateSel);
}

async function cell(browser, s, [w, h]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: UA });
    const page = await ctx.newPage();
    const res = { s, viewport: [w, h] };
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    try {
        await page.goto(`http://127.0.0.1:${port}/?ps=1&s=${s}&n=4`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
        await page.evaluate(() => {
            const st = document.querySelector('[data-testid="stage"]');
            window.scrollTo(0, st.getBoundingClientRect().top + window.scrollY - Math.min(300, Math.round(innerHeight / 3)));
        });
        await sleep(300);
        await open(page, s);
        res.opened = await page.evaluate(stateFn, PLATE[s]);
        const p = await besidePoint(page, PLATE[s]);
        res.besideAt = p;
        res.besideHit = await page.evaluate(([x, y]) => {
            const el = document.elementFromPoint(x, y);
            return el ? `${el.tagName.toLowerCase()}${el.getAttribute("data-slot") ? `[${el.getAttribute("data-slot")}]` : ""}${el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : ""}` : null;
        }, p);
        await page.touchscreen.tap(p[0], p[1]);
        await sleep(1000);
        res.afterBeside = await page.evaluate(stateFn, PLATE[s]);
        if (res.afterBeside.open) {
            // Escape, so the press-target arm starts from a closed surface.
            await page.keyboard.press("Escape");
            await sleep(800);
        }
        await open(page, s);
        res.reopened = await page.evaluate(stateFn, PLATE[s]);
        const q = await centre(page, ".ps-press");
        await page.touchscreen.tap(q[0], q[1]);
        await sleep(1000);
        res.afterPress = await page.evaluate(stateFn, PLATE[s]);
    } catch (e) {
        res.error = String(e && e.stack ? e.stack : e).slice(0, 500);
    } finally {
        res.pageErrors = errors;
        await ctx.close();
    }
    return res;
}

const browser = engine === "webkit" ? await webkit.launch({ headless: true }) : await chromium.launch({ headless: true });
const results = [{ meta: { engine, browser: browser.version(), date: new Date().toISOString() } }];
try {
    for (const size of [[390, 844], [844, 390]])
        for (const s of ["mpop", "mdropdown", "mcontext"]) {
            const r = await cell(browser, s, size);
            results.push(r);
            console.log(
                `${engine} ${s} ${size.join("x")} open=${r.opened?.open} layer=${r.opened?.layer} body=${r.opened?.bodyOverflow}/${r.opened?.bodyPointer} beside@${r.besideAt}(${r.besideHit}) -> open=${r.afterBeside?.open} | press -> open=${r.afterPress?.open} pressed=${r.afterPress?.pressed}${r.error ? " ERROR " + r.error.slice(0, 160) : ""}`,
            );
        }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
