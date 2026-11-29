// critic-r3.mjs — the round-3 critic's own reads (VERIFY.md, "Round 3 of the cure: the critic").
//
//   node critic-r3.mjs <chromium|webkit> <mode> <port> <out.json>
//
// Modes:
//   g4atlas  390x844 by touch. The phone drawer cell (pdrawer) with its body styled as
//            atlas's `.cp-drawer__body` (it reaches into the sheet's inline-end padding by
//            `--space-family` and pads itself by as much, `scrollbar-gutter: stable`), with
//            and without atlas's `overflow: visible` on the region's child. Reads the
//            clip, the scroll widths and whether the region's child scrolls sideways.
//   g4scroll 390x844 by touch. The g4 cell (a detented body with a wide block) with
//            `data-scroll` on the plate, as `scroll` renders it, with and without a
//            consumer's own padding on the body: the region's sideways range and where
//            the body's content sits against the header.
//   fine     390x844, a desktop context, mouse only: select:4, popover:2, dropdown:4,
//            pdrawer:3, opened by a click, the wheel beside, Escape. The fine-pointer
//            control the record could not read in WebKit. Every step has a time bound.
//   fineselect  the same context and the Select alone, pressed by a bounded mouse down
//            and up (a mouse click on its trigger does not return in Playwright WebKit).
//   reveal   390x844 by touch: the phone drawer opened by a tap, then a script scroll of
//            the page (`window.scrollBy`, as atlas's detail sheet does after it opens).
//   detopen  1440x900, mouse: a right detented sheet (0.4, 0.7, 1) opened five times;
//            every animation frame of each open: the plate's width on screen and the
//            scrim's effective opacity; the largest one-frame step of each, and its dt.
//
// One browser per run, a new context per cell, both closed in finally.
// Under the guard: guarded [--exclusive webkit] --timeout 30 -- node critic-r3.mjs ...
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, mode, port, out] = process.argv.slice(2);
const UA = devices["iPhone 13"].userAgent;
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: UA };
const FINE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 };
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const bound = (p, ms, what) =>
    Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error(`timeout ${ms} ms: ${what}`)), ms))]);

async function load(page, query, park = 300) {
    await bound(page.goto(`http://127.0.0.1:${port}/?ps=1&${query}`, { waitUntil: "load" }), 30000, "goto");
    await bound(page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 }), 25000, "ready");
    await page.evaluate((at) => {
        const st = document.querySelector('[data-testid="stage"]');
        window.scrollTo(0, st.getBoundingClientRect().top + window.scrollY - at);
    }, park);
    await sleep(400);
}

async function centre(page, q) {
    return page.evaluate((q) => {
        const el = [...document.querySelectorAll(q)].find((e) => e.getBoundingClientRect().height > 0);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
    }, q);
}

const state = () => ({
    scrollY: Math.round(window.scrollY),
    rootOverflow: getComputedStyle(document.documentElement).overflowY,
    coarse: matchMedia("(pointer: coarse)").matches,
    layer: document.querySelectorAll('[data-slot="overlay-outside"]').length,
});

const ATLAS_BODY = `.ps-pdrawer-body { margin-inline-end: calc(-1 * var(--space-family)); padding-inline-end: var(--space-family); scrollbar-gutter: stable; }`;
const DD3 = `[data-slot="sheet-content"].ps-pdrawer > [data-slot="sheet-content-region"] > .ps-pdrawer-sheet { overflow: visible; }`;

async function g4atlas(browser) {
    const cells = [];
    for (const variant of ["atlas-body", "atlas-body+dd3"]) {
        const ctx = await browser.newContext(PHONE);
        const page = await ctx.newPage();
        const res = { variant };
        try {
            await load(page, "s=pdrawer&n=40");
            await page.addStyleTag({ content: ATLAS_BODY + (variant.endsWith("dd3") ? DD3 : "") });
            await page.touchscreen.tap(...(await centre(page, '[data-testid="trigger"]')));
            await sleep(1300);
            res.read = await page.evaluate(() => {
                const q = (s) => document.querySelector(s);
                const sheet = q(".ps-pdrawer-sheet");
                const body = q(".ps-pdrawer-body");
                const region = q('[data-slot="sheet-content-region"]');
                const plate = q('[data-slot="sheet-content"]');
                const cs = getComputedStyle(sheet);
                const sr = sheet.getBoundingClientRect();
                const br = body.getBoundingClientRect();
                const pr = plate.getBoundingClientRect();
                sheet.scrollLeft = 40;
                const scrollLeftAfterSet = sheet.scrollLeft;
                sheet.scrollLeft = 0;
                // A focus at the body's inline-end edge: does it scroll the child sideways?
                const probe = document.createElement("button");
                probe.textContent = "edge";
                probe.style.cssText = "display:block;margin-inline-start:auto;inline-size:60px";
                body.prepend(probe);
                probe.focus();
                const scrollLeftAfterFocus = sheet.scrollLeft;
                probe.remove();
                return {
                    spaceFamily: getComputedStyle(plate).getPropertyValue("--space-family").trim(),
                    sheet: {
                        overflowX: cs.overflowX,
                        overflowY: cs.overflowY,
                        padding: [cs.paddingLeft, cs.paddingRight],
                        margin: [cs.marginLeft, cs.marginRight],
                        scrollWidth: sheet.scrollWidth,
                        clientWidth: sheet.clientWidth,
                        left: Math.round(sr.left * 10) / 10,
                        right: Math.round(sr.right * 10) / 10,
                    },
                    body: {
                        left: Math.round(br.left * 10) / 10,
                        right: Math.round(br.right * 10) / 10,
                        offsetWidth: body.offsetWidth,
                        clientWidth: body.clientWidth,
                        scrollbar: body.offsetWidth - body.clientWidth,
                    },
                    plate: { left: Math.round(pr.left), right: Math.round(pr.right), scrollWidth: plate.scrollWidth, clientWidth: plate.clientWidth },
                    region: { scrollWidth: region.scrollWidth, clientWidth: region.clientWidth, overflowX: getComputedStyle(region).overflowX },
                    bodyPastSheetClip: Math.round((br.right - sr.right) * 10) / 10,
                    scrollLeftAfterSet,
                    scrollLeftAfterFocus,
                };
            });
        } catch (e) {
            res.error = String(e).slice(0, 300);
        } finally {
            await ctx.close();
        }
        cells.push(res);
        console.log(engine, "g4atlas", JSON.stringify(res));
    }
    return cells;
}

async function fine(browser) {
    const cells = [];
    for (const [s, n] of [["select", 4], ["popover", 2], ["dropdown", 4], ["pdrawer", 3]]) {
        const ctx = await browser.newContext(FINE);
        const page = await ctx.newPage();
        const res = { cell: `${s}:${n}`, steps: [] };
        try {
            await load(page, `s=${s}&n=${n}`);
            res.before = await page.evaluate(state);
            const t = await centre(page, '[data-testid="trigger"]');
            res.trigger = t;
            await bound(page.mouse.click(t[0], t[1]), 10000, "click");
            res.steps.push("click");
            await sleep(1100);
            res.afterOpen = await page.evaluate(state);
            res.open = await page.evaluate(
                () => !!document.querySelector('[data-slot="select-content"][data-state="open"], [data-slot="popover-content"][data-state="open"], [data-slot="menu-content"][data-state="open"], [data-slot="sheet-content"][data-state="open"]'),
            );
            await bound(page.mouse.move(40, 20), 10000, "move");
            res.steps.push("move");
            for (let i = 0; i < 5; i++) {
                await bound(page.mouse.wheel(0, 44), 10000, `wheel ${i}`);
                await sleep(30);
            }
            res.steps.push("wheel");
            await sleep(600);
            res.afterWheel = await page.evaluate(state);
            await bound(page.keyboard.press("Escape"), 10000, "escape");
            await sleep(900);
            res.afterClose = await page.evaluate(state);
        } catch (e) {
            res.error = String(e).slice(0, 300);
        } finally {
            await ctx.close();
        }
        cells.push(res);
        console.log(engine, "fine", res.cell, `open=${res.open} coarse=${res.afterOpen?.coarse} layer=${res.afterOpen?.layer} root=${res.afterOpen?.rootOverflow} wheel=${res.afterWheel ? res.afterWheel.scrollY - res.afterOpen.scrollY : "-"} close=${res.afterClose?.rootOverflow}${res.error ? " ERROR " + res.error : ""}`);
    }
    return cells;
}

// A detented Sheet that also takes `scroll` (keyframes' controls sheet): the region is the
// scroller, so its own overflow-x computes to auto. The g4 cell, `data-scroll` set on the
// plate as the prop renders it, with and without a consumer's own inline padding on the
// body (keyframes pads its head row from an unlayered scoped rule).
async function g4scroll(browser) {
    const cells = [];
    for (const variant of ["scroll", "scroll+consumer-padding"]) {
        const ctx = await browser.newContext(PHONE);
        const page = await ctx.newPage();
        const res = { variant };
        try {
            await load(page, "s=g4&n=8");
            if (variant.endsWith("padding")) await page.addStyleTag({ content: ".ps-g4-body { padding-inline: 16px; }" });
            await page.touchscreen.tap(...(await centre(page, '[data-testid="trigger"]')));
            await sleep(1300);
            res.read = await page.evaluate(async () => {
                const plate = document.querySelector('[data-slot="sheet-content"]');
                plate.setAttribute("data-scroll", "");
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                const region = plate.querySelector('[data-slot="sheet-content-region"]');
                const body = plate.querySelector('[data-testid="body"]');
                const head = plate.querySelector('[data-slot="dialog-header"]');
                const edge = plate.querySelector('[data-testid="edge"]');
                const rc = getComputedStyle(region);
                region.scrollLeft = 20;
                const regionScrollLeft = region.scrollLeft;
                region.scrollLeft = 0;
                const r = (el) => el.getBoundingClientRect();
                return {
                    region: { overflowX: rc.overflowX, overflowY: rc.overflowY, scrollWidth: region.scrollWidth, clientWidth: region.clientWidth, left: r(region).left, right: r(region).right },
                    regionScrollLeft,
                    body: { left: r(body).left, right: r(body).right, padding: [getComputedStyle(body).paddingLeft, getComputedStyle(body).paddingRight], margin: [getComputedStyle(body).marginLeft, getComputedStyle(body).marginRight] },
                    headLeft: r(head).left,
                    edgeLeft: r(edge).left,
                };
            });
        } catch (e) {
            res.error = String(e).slice(0, 300);
        } finally {
            await ctx.close();
        }
        cells.push(res);
        console.log(engine, "g4scroll", JSON.stringify(res));
    }
    return cells;
}

// The Select alone on a fine pointer, by its parts: a mouse click on its trigger does not
// return in Playwright WebKit (both trees), so the press is a bounded down, then up.
async function fineselect(browser) {
    const ctx = await browser.newContext(FINE);
    const page = await ctx.newPage();
    const res = { cell: "select:4", steps: [] };
    const open = () => page.evaluate(() => !!document.querySelector('[data-slot="select-content"][data-state="open"]'));
    try {
        await load(page, "s=select&n=4");
        res.before = await page.evaluate(state);
        const t = await centre(page, '[data-testid="trigger"]');
        await bound(page.mouse.move(t[0], t[1]), 5000, "move");
        try {
            await bound(page.mouse.down(), 5000, "down");
            res.steps.push("down");
        } catch (e) {
            res.steps.push(String(e));
        }
        await sleep(600);
        res.afterDown = { ...(await page.evaluate(state)), open: await open() };
        try {
            await bound(page.mouse.up(), 5000, "up");
            res.steps.push("up");
        } catch (e) {
            res.steps.push(String(e));
        }
        await sleep(600);
        res.afterUp = { ...(await page.evaluate(state)), open: await open() };
        await bound(page.mouse.move(40, 20), 5000, "move beside");
        for (let i = 0; i < 5; i++) {
            await bound(page.mouse.wheel(0, 44), 5000, `wheel ${i}`);
            await sleep(30);
        }
        await sleep(600);
        res.afterWheel = await page.evaluate(state);
        await bound(page.keyboard.press("Escape"), 5000, "escape");
        await sleep(900);
        res.afterClose = { ...(await page.evaluate(state)), open: await open() };
    } catch (e) {
        res.error = String(e).slice(0, 300);
    } finally {
        await ctx.close();
    }
    console.log(engine, "fineselect", JSON.stringify(res));
    return [res];
}

async function reveal(browser) {
    const ctx = await browser.newContext(PHONE);
    const page = await ctx.newPage();
    const res = {};
    try {
        await load(page, "s=pdrawer&free=1&n=3");
        await page.touchscreen.tap(...(await centre(page, '[data-testid="trigger"]')));
        await sleep(1100);
        res.afterOpen = await page.evaluate(state);
        res.afterScroll = await page.evaluate(
            () =>
                new Promise((ok) => {
                    const y0 = window.scrollY;
                    window.scrollBy({ top: 120, behavior: "instant" });
                    requestAnimationFrame(() =>
                        requestAnimationFrame(() => ok({ moved: Math.round(window.scrollY - y0), root: getComputedStyle(document.documentElement).overflowY })),
                    );
                }),
        );
    } catch (e) {
        res.error = String(e).slice(0, 300);
    } finally {
        await ctx.close();
    }
    console.log(engine, "reveal", JSON.stringify(res));
    return [res];
}

async function detopen(browser) {
    const cells = [];
    for (let k = 0; k < 5; k++) {
        const ctx = await browser.newContext(DESK);
        const page = await ctx.newPage();
        const res = { open: k + 1 };
        try {
            await load(page, "s=xdet&side=right&n=4", 150);
            await page.evaluate(() => {
                window.__f = [];
                const eff = (el) => {
                    let o = 1;
                    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
                        const c = getComputedStyle(n);
                        if (c.display === "none" || c.visibility === "hidden") return 0;
                        o *= Number(c.opacity);
                    }
                    return o;
                };
                const tick = (t) => {
                    const plate = document.querySelector('[data-slot="sheet-content"]');
                    const scrim = document.querySelector(".bg-overlay-scrim");
                    const f = { t };
                    if (plate) {
                        const r = plate.getBoundingClientRect();
                        f.w = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
                        f.op = eff(plate);
                    }
                    if (scrim) f.scrim = eff(scrim);
                    window.__f.push(f);
                    if (window.__f.length < 400) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
            const t = await centre(page, '[data-testid="trigger"]');
            await page.mouse.click(t[0], t[1]);
            await sleep(1300);
            const fr = await page.evaluate(() => window.__f);
            const restW = [...fr].reverse().find((f) => f.w !== undefined)?.w ?? 1;
            let scrimStep = { d: 0 };
            let plateStep = { d: 0 };
            let firstPlate = null;
            for (let i = 1; i < fr.length; i++) {
                const a = fr[i - 1];
                const b = fr[i];
                const ds = (b.scrim ?? 0) - (a.scrim ?? 0);
                if (ds > scrimStep.d) scrimStep = { d: Math.round(ds * 1000) / 1000, from: Math.round((a.scrim ?? 0) * 1000) / 1000, dt: Math.round(b.t - a.t) };
                const dw = ((b.w ?? 0) * (b.op ?? 0) - (a.w ?? 0) * (a.op ?? 0)) / restW;
                if (dw > plateStep.d) plateStep = { d: Math.round(dw * 1000) / 1000, from: Math.round((a.w ?? 0)), to: Math.round(b.w ?? 0), dt: Math.round(b.t - a.t) };
                if (!firstPlate && b.w !== undefined && b.w > 0) firstPlate = { w: Math.round(b.w), op: Math.round((b.op ?? 0) * 1000) / 1000, scrim: Math.round((b.scrim ?? 0) * 1000) / 1000 };
            }
            const gaps = fr.slice(1).filter((f, i) => f.t - fr[i].t > 40).length;
            Object.assign(res, { restW: Math.round(restW), restScrim: Math.round(([...fr].reverse().find((f) => f.scrim !== undefined)?.scrim ?? 0) * 1000) / 1000, firstPlate, scrimStep, plateStep, gaps, frames: fr.length });
        } catch (e) {
            res.error = String(e).slice(0, 300);
        } finally {
            await ctx.close();
        }
        cells.push(res);
        console.log(engine, "detopen", JSON.stringify(res));
    }
    return cells;
}

const browser = engine === "webkit" ? await webkit.launch({ headless: true }) : await chromium.launch({ headless: true });
const results = [{ meta: { engine, mode, port, browser: browser.version(), date: new Date().toISOString() } }];
try {
    const run = { g4atlas, g4scroll, fine, fineselect, reveal, detopen }[mode];
    if (!run) throw new Error(`unknown mode ${mode}`);
    results.push(...(await run(browser)));
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
