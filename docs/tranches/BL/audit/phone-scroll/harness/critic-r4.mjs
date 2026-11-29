// critic-r4.mjs: the round-4 critic's reads of the cure (VERIFY.md, "Round 4 of the cure").
//
//   node critic-r4.mjs <chromium|webkit> <port> <out.json> <lane>
//
// lane "inset": the side sheet at 1440 as atlas mounts it from 768 px (FilterPanel.vue:560-574,
// the same on u/lv-atlas and u/n30-atlas): a non-detented right SheetContent inset by
// --space-family from the top and the inline end, 26rem wide, auto height, rounded, with
// atlas's own `--sheet-travel: calc(100% + var(--space-family))`. The rule is atlas's,
// unlayered, put on the harness's `drawer` cell before the open. Shape "glass" is the same
// cell with no rule (glass's own right sheet). Each cell: open by the trigger, rest 1.2 s,
// close by Escape, by its close button or (at 1440) by its trigger; every animation frame
// read for the plate's box, its effective opacity and its area on screen. Read: the first
// painted frame of the open, the largest rise of what is seen between two frames on the
// open, the last frame before the unmount, the largest fall on the close, and the painted
// exit frames. "Seen" is opacity times the area on screen, as a share of the rest.
// Cells at 1440x900 with a mouse and at 844x390 by touch.
//
// lane "rtl": the root lock's width in a right-to-left page. 1280x800 with a mouse, the
// root's bar styled (`?rootbar=styled`), `dir="rtl"` on the root before the open, a modal
// Dialog opened and closed by Escape; a 200 px block centred in the page read before, while
// open and after, with the root's box, clientWidth and padding.
//
// The inset lane also reads the sheet's frost layer (`glass-graded-halo`, anchored to the
// plate) on the last frame, and adds glass's own detented right sheet at 1440
// (`s=xdet&side=right&modal=0`, shape "detented"). The rtl lane starts Chromium without its
// default `--hide-scrollbars`, so the root's styled bar is drawn.
//
// One browser per run, a new context per cell, both closed in finally.
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, lane] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = devices["iPhone 13"].userAgent;
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const LAND = {
    viewport: { width: 844, height: 390 },
    deviceScaleFactor: 3,
    isMobile: engine === "chromium",
    hasTouch: true,
    userAgent: UA,
};

// atlas's rule at 768 px and up, verbatim but for the selector (its marker class is atlas's).
const ATLAS = `@media (min-width: 768px) {
  [data-slot="sheet-content"][data-side="right"] {
    --sheet-travel: calc(100% + var(--space-family));
    inset-block-start: var(--space-family);
    inset-block-end: auto;
    inset-inline-end: var(--space-family);
    inline-size: 26rem;
    max-inline-size: calc(100dvw - 2 * var(--space-family));
    block-size: auto;
    max-block-size: calc(100dvh - 2 * var(--space-family));
    border-radius: var(--radius-3xl);
    display: flex;
    flex-direction: column;
  }
}`;

function samplerInit() {
    window.__frames = [];
    window.__mark = (label) => window.__frames.push({ mark: label, t: performance.now() });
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
        const f = { t };
        if (plate) {
            const r = plate.getBoundingClientRect();
            const w = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
            const h = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
            f.op = eff(plate);
            f.area = w * h;
            f.w = w;
            f.box = [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)];
        }
        const halo = document.querySelector('[data-slot="glass-graded-halo"]');
        if (halo) {
            const r = halo.getBoundingClientRect();
            const w = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
            const h = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
            f.hop = eff(halo);
            f.harea = w * h;
            f.hw = w;
            f.hbox = [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)];
        }
        window.__frames.push(f);
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

const r4 = (v) => Math.round(v * 10000) / 10000;

function analyse(frames) {
    const iClose = frames.findIndex((f) => f.mark === "close");
    if (iClose < 0) return { error: "no close mark" };
    const tClose = frames[iClose].t;
    const seq = frames.filter((f) => f.mark === undefined);
    const before = seq.filter((f) => f.t < tClose);
    const after = seq.filter((f) => f.t >= tClose);
    const rest = [...before].reverse().find((f) => f.op !== undefined);
    if (!rest) return { error: "never opened" };
    const seen = (f) => (f.op === undefined ? 0 : (f.op * f.area) / rest.area);
    const iFirst = before.findIndex((f) => f.op !== undefined);
    const first = before[iFirst];
    let rise = { by: 0 };
    for (let i = Math.max(1, iFirst); i < before.length; i++) {
        const d = seen(before[i]) - seen(before[i - 1]);
        if (d > rise.by) rise = { by: r4(d), from: r4(seen(before[i - 1])), dt: Math.round(before[i].t - before[i - 1].t) };
    }
    const res = {
        rest: { box: rest.box, op: rest.op },
        firstFrame: { box: first.box, onScreenW: Math.round(first.w), op: r4(first.op), seen: r4(seen(first)), framesBefore: iFirst },
        largestRise: rise,
    };
    let unmount = -1;
    for (let i = 0; i < after.length; i++) {
        if (after[i].op === undefined && after.slice(i).every((f) => f.op === undefined)) {
            unmount = i;
            break;
        }
    }
    res.closed = unmount >= 0;
    if (res.closed) {
        const exit = [rest, ...after.slice(0, unmount)];
        const last = exit[exit.length - 1];
        let fall = { by: 0 };
        for (let i = 1; i < exit.length; i++) {
            const d = seen(exit[i - 1]) - seen(exit[i]);
            if (d > fall.by) fall = { by: r4(d), from: r4(seen(exit[i - 1])), dt: Math.round(exit[i].t - exit[i - 1].t) };
        }
        res.lastFrame = { at: Math.round(last.t - tClose), seen: r4(seen(last)), op: r4(last.op), onScreenW: Math.round(last.w), box: last.box };
        if (last.hbox) res.lastFrame.halo = { onScreenW: Math.round(last.hw), op: r4(last.hop), seen: r4((last.hop * last.harea) / rest.area), box: last.hbox };
        if (rest.hbox) res.rest.halo = { box: rest.hbox, op: rest.hop };
        res.largestFall = fall;
        res.exitFrames = exit.length - 1;
    }
    return res;
}

async function centreOf(page, q) {
    return page.evaluate((q) => {
        const el = [...document.querySelectorAll(q)].find((e) => e.getBoundingClientRect().height > 0);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const x = Math.round(r.left + r.width / 2);
        const y = Math.round(r.top + r.height / 2);
        const top = document.elementFromPoint(x, y);
        return { p: [x, y], reachable: !!top && (el === top || el.contains(top)) };
    }, q);
}

// The frames lane keeps every frame: [ms from the close mark, plate left, plate width on
// screen, seen], seen as a share of the last frame before the close.
function rawRows(frames) {
    const iClose = frames.findIndex((f) => f.mark === "close");
    const tClose = frames[iClose].t;
    const seq = frames.filter((f) => f.mark === undefined);
    const rest = [...seq].reverse().find((f) => f.t < tClose && f.op !== undefined);
    return seq.map((f) => [
        Math.round(f.t - tClose),
        f.box ? f.box[0] : null,
        f.w === undefined ? null : Math.round(f.w),
        f.op === undefined ? 0 : Math.round(((f.op * f.area) / rest.area) * 1000) / 1000,
    ]);
}

async function insetCell(browser, dev, shape, route, query = "s=drawer&n=10", keep = false) {
    const ctx = await browser.newContext(dev === "desk" ? DESK : LAND);
    const page = await ctx.newPage();
    const res = { lane: "inset", dev, shape, route, query };
    try {
        await page.goto(`http://127.0.0.1:${port}/?ps=1&${query}`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
        if (shape === "atlas") await page.addStyleTag({ content: ATLAS });
        await page.evaluate(() => {
            const st = document.querySelector('[data-testid="stage"]');
            window.scrollTo(0, st.getBoundingClientRect().top + window.scrollY - 150);
        });
        await sleep(300);
        await page.evaluate(samplerInit);
        const press = async (p) => (dev === "desk" ? page.mouse.click(p[0], p[1]) : page.touchscreen.tap(p[0], p[1]));
        const trig = await centreOf(page, '[data-testid="trigger"]');
        await press(trig.p);
        await sleep(1200);
        res.spaceFamily = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--space-family").trim());
        res.travelVar = await page.evaluate(() => {
            const el = document.querySelector('[data-slot="sheet-content"]');
            return el ? getComputedStyle(el).getPropertyValue("--sheet-travel").trim() : null;
        });
        await page.evaluate(() => window.__mark("close"));
        if (route === "escape") await page.keyboard.press("Escape");
        else if (route === "close") await press((await centreOf(page, '[data-slot="dialog-close"]')).p);
        else {
            const t = await centreOf(page, '[data-testid="trigger"]');
            res.triggerReachable = t.reachable;
            await press(t.p);
        }
        await sleep(1600);
        const frames = await page.evaluate(() => window.__frames);
        Object.assign(res, analyse(frames));
        if (keep) res.raw = rawRows(frames);
    } catch (e) {
        res.error = String(e).slice(0, 300);
    } finally {
        await ctx.close();
    }
    return res;
}

function rtlRead() {
    const html = document.documentElement;
    let probe = document.getElementById("rtl-probe");
    if (!probe) {
        probe = document.createElement("div");
        probe.id = "rtl-probe";
        probe.style.cssText = "width:200px;height:4px;margin:0 auto;";
        document.body.prepend(probe);
    }
    const p = probe.getBoundingClientRect();
    const round = (v) => Math.round(v * 10) / 10;
    return {
        dir: html.dir,
        rootBox: round(html.getBoundingClientRect().width),
        clientWidth: html.clientWidth,
        clientLeft: html.clientLeft,
        centre: round(p.left + p.width / 2),
        padStart: getComputedStyle(html).paddingInlineStart,
        padEnd: getComputedStyle(html).paddingInlineEnd,
        padLeft: getComputedStyle(html).paddingLeft,
        padRight: getComputedStyle(html).paddingRight,
        open: !!document.querySelector('[data-slot="dialog-content"][data-state="open"]'),
    };
}

async function rtlCell(browser, dir) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const res = { lane: "rtl", dir };
    try {
        await page.goto(`http://127.0.0.1:${port}/?ps=1&s=dialog&n=40&rootbar=styled`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
        await page.evaluate((dir) => {
            document.documentElement.dir = dir;
            window.scrollTo(0, 1000);
        }, dir);
        await sleep(500);
        res.before = await page.evaluate(rtlRead);
        const t = await centreOf(page, '[data-testid="trigger"]');
        await page.mouse.click(...t.p);
        await sleep(1200);
        res.open = await page.evaluate(rtlRead);
        await page.keyboard.press("Escape");
        await sleep(1200);
        res.after = await page.evaluate(rtlRead);
    } catch (e) {
        res.error = String(e).slice(0, 300);
    } finally {
        await ctx.close();
    }
    return res;
}

// Chromium's headless default hides every scroll bar; the rtl lane needs the root's bar drawn.
const browser = await (engine === "webkit"
    ? webkit.launch()
    : chromium.launch(lane === "rtl" ? { ignoreDefaultArgs: ["--hide-scrollbars"] } : {}));
const results = [];
try {
    if (lane === "inset") {
        for (const shape of ["glass", "atlas"]) {
            for (const route of ["escape", "close", "trigger"]) results.push(await insetCell(browser, "desk", shape, route));
            for (const route of ["escape", "close"]) results.push(await insetCell(browser, "land", shape, route));
        }
        for (const route of ["escape", "close"]) results.push(await insetCell(browser, "desk", "detented", route, "s=xdet&side=right&modal=0&n=4"));
    } else if (lane === "frames") {
        for (const q of ["s=xdet&side=right&modal=0&n=4", "s=xdet&side=right&n=4"])
            for (let i = 0; i < 3; i++) results.push(await insetCell(browser, "desk", "detented", "escape", q, true));
    } else if (lane === "rtl") {
        for (const dir of ["ltr", "rtl"]) results.push(await rtlCell(browser, dir));
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, port, lane, results }, null, 1));
for (const r of results) console.log(JSON.stringify(r));
