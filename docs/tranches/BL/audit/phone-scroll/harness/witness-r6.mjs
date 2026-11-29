// witness-r6.mjs — the sixth pass's readings (round 4 of the cure).
//
//   node witness-r6.mjs <chromium|webkit> <port> <out.json> <lane>
//
// Lanes (one browser per run, a new context per cell, both closed in finally):
//
// sheet   390x844 by touch.
//   g4       The detented body with a block 10 px wider than it and a button at its
//            inline-start edge (s=g4), in four arms: the region scrolling or not
//            (`scroll=1`), and the body padded by the site or not (an unlayered
//            `padding-inline: 16px` on it, as keyframes.js pads its sheet's first row).
//            Read: the region's and the body's overflow-x, scrollWidth, clientWidth and
//            the scrollLeft a script reaches when it sets 20; the x of the edge button,
//            the header and the plate; after a 200 px sideways touch swipe (Chromium) and
//            five sideways wheel turns (a touch context without the mobile flag), the
//            region's and the body's scrollLeft; and the edge button's focus ring against
//            the body's clip, the button focused from the keyboard.
//   g4atlas  atlas's phone drawer (s=pdrawer) with its body styled as atlas styles it
//            (FilterPanel.vue:663-673 at the live line: it reaches into the sheet's
//            inline-end padding and pads itself by as much), with and without atlas's
//            `overflow: visible` on the region's child. Read: the child's overflow-x,
//            scrollWidth, clientWidth, the scrollLeft a script reaches when it sets 40,
//            and how far the body's inline end runs past the child's clip.
//   strip    atlas's phone drawer at 0.9, opened by a tap, with reka's own outside press
//            (free=1) and with atlas's `@interact-outside.prevent`: whether a scrim is in
//            the page, what lies at a point of the strip above the drawer, whether the
//            strip's pixels change (a screenshot of a band of it before and while open),
//            then a tap on the press target in the strip: whether it is pressed and
//            whether the drawer closes.
//   chord    atlas's entity sheet (s=chord): open by a tap, then a tap on the figure above
//            it (its outside press keeps the sheet open there); then the same tap with a
//            clear layer put under the sheet by this script, as glass lays one under a
//            Select: whether the sheet stays and whether the figure's tap ran.
//
// gutter  1280x800 with a mouse. The root's bar as the engine draws it here (overlay bars
//         on this Mac, so none takes room) and styled by the page (`?rootbar=styled`, a
//         15 px `::-webkit-scrollbar`, which takes room). Under a modal Sheet with
//         `scroll` and a modal Dialog with `scroll`, the page parked at 1000: the root's
//         clientWidth, the centre of a block centred in the page, the left of a block at
//         the page's start, the right of a fixed box at the inline end, the root's
//         padding-inline-end and the page's scroll, before the open, while open and after
//         a close by Escape. Then GL-11's Sheet cells with the styled bar: eight wheel
//         turns of 300 over a `scroll` sheet's body, modal and not, and the page after a
//         close by Escape, the close button and the scrim.
// gutter-legacy  The same gutter cells with the browser started through bin/legacy-bars.sh
//         (Cocoa's `-AppleShowScrollBars Always`: classic bars, as on a Mac set to always
//         show them, and as Windows and Linux draw them): the engine's own bar, `?rootbar=
//         thin` and `?rootbar=styled`.
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, lane] = process.argv.slice(2);
const UA = devices["iPhone 13"].userAgent;
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: UA };
const WHEEL = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: false, hasTouch: true };
const DESK = { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 };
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
        const el = [...document.querySelectorAll(q)].find((e) => e.getBoundingClientRect().height > 0);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
    }, q);
}

const r1 = (v) => Math.round(v * 10) / 10;

// ── sheet lane ─────────────────────────────────────────────────────────────────────────

const PAD = ".ps-g4-body { padding-inline: 16px; }";

function g4Read() {
    const r1 = (v) => Math.round(v * 10) / 10;
    const q = (s) => document.querySelector(s);
    const region = q('[data-slot="sheet-content-region"]');
    const body = q('[data-testid="body"]');
    const one = (el, set) => {
        const c = getComputedStyle(el);
        el.scrollLeft = set;
        const reached = el.scrollLeft;
        el.scrollLeft = 0;
        return {
            overflowX: c.overflowX,
            scrollWidth: el.scrollWidth,
            clientWidth: el.clientWidth,
            reached,
            padding: [c.paddingLeft, c.paddingRight],
            margin: [c.marginLeft, c.marginRight],
        };
    };
    const x = (s) => {
        const el = q(s);
        return el ? r1(el.getBoundingClientRect().left) : null;
    };
    return {
        scroll: q('[data-slot="sheet-content"]').hasAttribute("data-scroll"),
        region: one(region, 20),
        body: one(body, 20),
        edgeX: x('[data-testid="edge"]'),
        headerX: x('[data-slot="dialog-header"]'),
        plateX: x('[data-slot="sheet-content"]'),
        regionX: [x('[data-slot="sheet-content-region"]'), r1(region.getBoundingClientRect().right)],
        bodyX: [x('[data-testid="body"]'), r1(body.getBoundingClientRect().right)],
    };
}

function scrolls() {
    const region = document.querySelector('[data-slot="sheet-content-region"]');
    const body = document.querySelector('[data-testid="body"]');
    return { region: region.scrollLeft, body: body.scrollLeft, page: Math.round(window.scrollY) };
}

function ringRead() {
    const r1 = (v) => Math.round(v * 10) / 10;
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
    return { focused, focusVisible: visible, clipLeft: r1(clipLeft), ringLeft: r1(ringLeft), whole: ringLeft >= clipLeft - 0.5 };
}

async function g4(browser, scroll, pad) {
    const res = { cell: "g4", scroll, pad };
    const query = `s=g4&n=12${scroll ? "&scroll=1" : ""}`;
    let ctx = await browser.newContext(PHONE);
    try {
        const page = await ctx.newPage();
        await load(page, query, "stage");
        if (pad) await page.addStyleTag({ content: PAD });
        await page.touchscreen.tap(...(await centre(page, '[data-testid="trigger"]')));
        await sleep(1300);
        res.read = await page.evaluate(g4Read);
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
            res.afterSwipe = await page.evaluate(scrolls);
        }
        const key = engine === "webkit" ? "Alt+Tab" : "Tab";
        for (let i = 0; i < 14; i++) {
            const on = await page.evaluate(() => document.activeElement?.getAttribute("data-testid"));
            if (on === "edge") break;
            await page.keyboard.press(key);
            await sleep(60);
        }
        await sleep(200);
        res.ring = await page.evaluate(ringRead);
        res.afterFocus = await page.evaluate(scrolls);
    } catch (e) {
        res.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    ctx = await browser.newContext(WHEEL);
    try {
        const page = await ctx.newPage();
        await load(page, query, "stage");
        if (pad) await page.addStyleTag({ content: PAD });
        await page.touchscreen.tap(...(await centre(page, '[data-testid="trigger"]')));
        await sleep(1300);
        const w = await centre(page, '[data-testid="wide"]');
        await page.mouse.move(w[0], w[1]);
        for (let i = 0; i < 5; i++) {
            await page.mouse.wheel(40, 0);
            await sleep(30);
        }
        await sleep(600);
        res.afterWheel = await page.evaluate(scrolls);
    } catch (e) {
        res.errorWheel = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return res;
}

const ATLAS_BODY = ".ps-pdrawer-body { margin-inline-end: calc(-1 * var(--space-family)); padding-inline-end: var(--space-family); scrollbar-gutter: stable; }";
const DD3 = '[data-slot="sheet-content"].ps-pdrawer > [data-slot="sheet-content-region"] > .ps-pdrawer-sheet { overflow: visible; }';

async function g4atlas(browser, dd3) {
    const res = { cell: "g4atlas", dd3 };
    const ctx = await browser.newContext(PHONE);
    try {
        const page = await ctx.newPage();
        await load(page, "s=pdrawer&n=40", "stage");
        await page.addStyleTag({ content: ATLAS_BODY + (dd3 ? DD3 : "") });
        await page.touchscreen.tap(...(await centre(page, '[data-testid="trigger"]')));
        await sleep(1300);
        res.read = await page.evaluate((dd3) => {
            const q = (s) => document.querySelector(s);
            const child = q(".ps-pdrawer-sheet");
            const body = q(".ps-pdrawer-body");
            const region = q('[data-slot="sheet-content-region"]');
            const plate = q('[data-slot="sheet-content"]');
            const c = getComputedStyle(child);
            child.scrollLeft = 40;
            const reached = child.scrollLeft;
            child.scrollLeft = 0;
            const cr = child.getBoundingClientRect();
            const br = body.getBoundingClientRect();
            const pr = plate.getBoundingClientRect();
            const rr = region.getBoundingClientRect();
            const round = (v) => Math.round(v * 10) / 10;
            return {
                child: { overflowX: c.overflowX, scrollWidth: child.scrollWidth, clientWidth: child.clientWidth, reached, x: [round(cr.left), round(cr.right)] },
                region: { scrollWidth: region.scrollWidth, clientWidth: region.clientWidth, x: [round(rr.left), round(rr.right)] },
                plate: [round(pr.left), round(pr.right)],
                body: [round(br.left), round(br.right)],
                bodyPastClip: dd3 ? null : round(br.right - (cr.left + child.clientLeft + child.clientWidth)),
                headX: round(q(".ps-pdrawer-head").getBoundingClientRect().left),
                rowX: round(q(".ps-pdrawer-body .ps-row").getBoundingClientRect().left),
            };
        }, dd3);
    } catch (e) {
        res.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return res;
}

async function strip(browser, free) {
    const res = { cell: "strip", free };
    const ctx = await browser.newContext(PHONE);
    try {
        const page = await ctx.newPage();
        await load(page, `s=pdrawer&n=40${free ? "&free=1" : ""}`, "stage");
        const band = { x: 0, y: 12, width: 290, height: 48 };
        const before = await page.screenshot({ clip: band });
        await page.touchscreen.tap(...(await centre(page, '[data-testid="trigger"]')));
        await sleep(1300);
        const during = await page.screenshot({ clip: band });
        res.open = await page.evaluate(() => {
            const plate = document.querySelector('[data-slot="sheet-content"]');
            const at = document.elementFromPoint(150, 40);
            return {
                open: plate?.getAttribute("data-state") === "open",
                plateTop: plate ? Math.round(plate.getBoundingClientRect().top) : null,
                scrims: document.querySelectorAll('.bg-overlay-scrim, [data-slot="dialog-overlay"]').length,
                layers: document.querySelectorAll('[data-slot="overlay-outside"]').length,
                atStrip: at ? `${at.tagName.toLowerCase()}.${[...at.classList].join(".")}` : null,
                rootOverflow: getComputedStyle(document.documentElement).overflowY,
            };
        });
        res.stripPixelsSame = Buffer.compare(before, during) === 0;
        res.stripBytes = [before.length, during.length];
        await page.touchscreen.tap(...(await centre(page, '[data-testid="press"]')));
        await sleep(1200);
        res.afterTap = await page.evaluate(() => ({
            pressed: window.__psPressed,
            open: document.querySelector('[data-slot="sheet-content"]')?.getAttribute("data-state") === "open",
        }));
    } catch (e) {
        res.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return res;
}

async function chord(browser) {
    const res = { cell: "chord" };
    const ctx = await browser.newContext(PHONE);
    const state = () => ({
        open: document.querySelector('[data-slot="sheet-content"]')?.getAttribute("data-state") === "open",
        viz: window.__psViz,
        rootOverflow: getComputedStyle(document.documentElement).overflowY,
    });
    try {
        const page = await ctx.newPage();
        await load(page, "s=chord&n=12", "stage");
        await page.touchscreen.tap(...(await centre(page, '[data-testid="trigger"]')));
        await sleep(1300);
        res.opened = await page.evaluate(state);
        await page.touchscreen.tap(...(await centre(page, '[data-testid="viz"]')));
        await sleep(900);
        res.afterFigureTap = await page.evaluate(state);
        await page.evaluate(() => {
            const plate = document.querySelector('[data-slot="sheet-content"]');
            const layer = document.createElement("div");
            layer.setAttribute("data-dismissable-layer", "");
            layer.setAttribute("data-testid", "simulated-layer");
            layer.style.cssText = `position:fixed;inset:0;z-index:${getComputedStyle(plate).zIndex}`;
            plate.parentNode.insertBefore(layer, plate);
        });
        await sleep(100);
        await page.touchscreen.tap(...(await centre(page, '[data-testid="viz"]')));
        await sleep(1200);
        res.withLayer = await page.evaluate(state);
    } catch (e) {
        res.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return res;
}

// ── gutter lanes ───────────────────────────────────────────────────────────────────────

function pageRead() {
    const html = document.documentElement;
    let probe = document.getElementById("gutter-probe");
    if (!probe) {
        probe = document.createElement("div");
        probe.id = "gutter-probe";
        probe.style.cssText = "width:200px;height:4px;margin:0 auto;";
        document.body.prepend(probe);
    }
    const p = probe.getBoundingClientRect();
    const st = document.querySelector('[data-testid="stage"]');
    const press = document.querySelector('[data-testid="press"]');
    const region = document.querySelector('[data-slot="sheet-content-region"]');
    const round = (v) => Math.round(v * 10) / 10;
    return {
        clientWidth: html.clientWidth,
        rootWidth: round(html.getBoundingClientRect().width),
        bar: innerWidth - html.clientWidth,
        centre: round(p.left + p.width / 2),
        stageX: st ? round(st.getBoundingClientRect().left) : null,
        fixedRight: press ? round(press.getBoundingClientRect().right) : null,
        rootPadEnd: getComputedStyle(html).paddingInlineEnd,
        rootOverflow: getComputedStyle(html).overflowY,
        scrollY: Math.round(window.scrollY),
        regionScrollTop: region ? Math.round(region.scrollTop) : null,
        regionOverscroll: region ? getComputedStyle(region).overscrollBehaviorY : null,
        open: !!document.querySelector('[data-slot="sheet-content"][data-state="open"], [data-slot="dialog-content"][data-state="open"]'),
    };
}

async function gutterCell(browser, bar, surface) {
    const res = { cell: "gutter", bar, surface };
    const ctx = await browser.newContext(DESK);
    try {
        const page = await ctx.newPage();
        const query = surface === "sheet" ? "s=gl11&modal=1&n=40" : "s=dialog&n=40";
        await load(page, `${query}${bar === "native" ? "" : `&rootbar=${bar}`}`, 1000);
        res.before = await page.evaluate(pageRead);
        await page.mouse.click(...(await centre(page, '[data-testid="trigger"]')));
        await sleep(1200);
        res.open = await page.evaluate(pageRead);
        await page.keyboard.press("Escape");
        await sleep(1200);
        res.after = await page.evaluate(pageRead);
    } catch (e) {
        res.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return res;
}

async function gl11Wheel(browser, modal) {
    const res = { cell: "gl11-wheel", modal };
    const ctx = await browser.newContext(DESK);
    try {
        const page = await ctx.newPage();
        await load(page, `s=gl11&modal=${modal ? 1 : 0}&n=40&rootbar=styled`, 1000);
        res.before = await page.evaluate(pageRead);
        await page.mouse.click(...(await centre(page, '[data-testid="trigger"]')));
        await sleep(1200);
        res.open = await page.evaluate(pageRead);
        await page.mouse.move(...(await centre(page, '[data-slot="sheet-content-region"]')));
        for (let i = 0; i < 8; i++) {
            await page.mouse.wheel(0, 300);
            await sleep(250);
        }
        await sleep(600);
        res.afterWheel = await page.evaluate(pageRead);
    } catch (e) {
        res.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return res;
}

async function gl11Close(browser, modal, route) {
    const res = { cell: "gl11-close", modal, route };
    const ctx = await browser.newContext(DESK);
    try {
        const page = await ctx.newPage();
        await load(page, `s=gl11&modal=${modal ? 1 : 0}&n=8&rootbar=styled`, 1000);
        res.before = await page.evaluate(pageRead);
        await page.mouse.click(...(await centre(page, '[data-testid="trigger"]')));
        await sleep(1200);
        res.open = await page.evaluate(pageRead);
        if (route === "escape") await page.keyboard.press("Escape");
        else if (route === "close") await page.mouse.click(...(await centre(page, '[data-slot="dialog-close"]')));
        else if (route === "scrim") await page.mouse.click(40, 40);
        await sleep(1200);
        res.after = await page.evaluate(pageRead);
    } catch (e) {
        res.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return res;
}

// ── run ────────────────────────────────────────────────────────────────────────────────

const HERE = new URL(".", import.meta.url).pathname;
const SHELL = `${process.env.HOME}/Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const legacy = lane === "gutter-legacy";
if (legacy) process.env.LEGACY_BARS_EXE = engine === "webkit" ? webkit.executablePath() : SHELL;
const exe = legacy ? { executablePath: `${HERE}bin/legacy-bars.sh` } : {};
const browser =
    engine === "webkit"
        ? await webkit.launch({ headless: true, ...exe })
        : await chromium.launch({ headless: true, ignoreDefaultArgs: ["--hide-scrollbars"], ...exe });
results.push({ meta: { engine, lane, browser: browser.version(), date: new Date().toISOString() } });
const log = (r) => {
    results.push(r);
    console.log(engine, JSON.stringify(r));
};
try {
    if (lane === "sheet") {
        for (const scroll of [false, true]) for (const pad of [false, true]) log(await g4(browser, scroll, pad));
        for (const dd3 of [false, true]) log(await g4atlas(browser, dd3));
        for (const free of [true, false]) log(await strip(browser, free));
        log(await chord(browser));
    } else if (lane === "gutter" || lane === "gutter-legacy") {
        const bars = legacy ? ["native", "thin", "styled"] : ["native", "styled"];
        for (const bar of bars) for (const surface of ["sheet", "dialog"]) log(await gutterCell(browser, bar, surface));
        if (!legacy) {
            for (const modal of [false, true]) {
                log(await gl11Wheel(browser, modal));
                for (const route of modal ? ["escape", "close", "scrim"] : ["escape", "close"]) log(await gl11Close(browser, modal, route));
            }
        }
    } else throw new Error(`no lane ${lane}`);
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
