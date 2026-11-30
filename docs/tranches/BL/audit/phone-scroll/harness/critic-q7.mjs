// critic-q7.mjs — the round-7 critic's lanes on cure.patch, read on every animation frame.
//
//   node critic-q7.mjs <chromium|webkit> <port> <out.json> <lane>
//
// lane "edge": the side detented sheet's first and last frames, the plate against its frost
//   sampler. cure.patch slides a side detented plate past its edge on the way in and out by
//   a stylesheet `translate` (`data-past-edge`), where 11.1.1 has none; the sampler takes
//   the plate's box by anchor positioning. The record's page (?ps=1, s=xdet): the right
//   sheet modal and not, and the left one, at 1440x900 by a mouse, opened by the trigger
//   and closed by Escape, three runs each; and the same with the context's reduced motion.
//   Read: on the open's first painted frame and the close's last, the plate's px on screen
//   and the sampler's (its box intersected with the viewport) along the axis; the largest
//   gap between the two leading edges on any frame; the largest step of the plate's px
//   between two frames; the scrim's cuts (from under 0.02 to 0.1 or more in one frame, or
//   back).
//
// lane "strip": a side detented sheet let go inside its 42 px floor to a host that closes
//   it (this critic's page, ?q7=1&c=strip): at 844x390 by a mouse in both engines and by
//   a finger in Chromium, non-modal and modal. The header is dragged toward the edge
//   until the box's scalar shows about 20 px, held 250 ms, moved 1 px and let go, so the
//   release has no speed. Read from the release to the unmount: the plate's and the
//   sampler's px on screen per frame, the largest step, and the scrim per frame.
//
// lane "lands": Home Assistant's held sheet whose act lands 600 ms after the request
//   (?q7=1&c=lands): the header dragged 300 px down by a mouse and let go; read the plate's
//   px and the scrim per frame from the release until 1.2 s after the close, and the last
//   scrim value before it goes.
//
// lane "refit": a modal detented sheet whose host lowers its first rung while it rises
//   (?q7=1&c=refit): at 390x844 by a mouse, the trigger, and the host's write `late` frames
//   later, to 0.3 at frames 6 and 12 and to 0.45 at frame 12, two runs each. Read: the
//   scrim and the plate's px on every frame of the open, the largest change of the scrim
//   between two frames, and the frames around the write.
//
// One browser per run, a new context per cell, each closed in finally.
// Under the guard: guarded [--exclusive webkit] --timeout 30 -- node critic-q7.mjs ...
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, lane] = process.argv.slice(2);
const chrome = engine === "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = devices["iPhone 13"].userAgent;
const DEV = {
    desk: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
    "desk-rm": { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" },
    "phone-mouse": { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 },
    land: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: chrome, hasTouch: true, userAgent: UA },
    "land-mouse": { viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 },
};

function sampler() {
    window.__f = [];
    window.__mark = (m) => window.__f.push({ mark: m, t: performance.now() });
    const eff = (el) => {
        let o = 1;
        for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
            const c = getComputedStyle(n);
            if (c.display === "none" || c.visibility === "hidden") return 0;
            o *= Number(c.opacity);
        }
        return o;
    };
    const box = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [r.left, r.top, r.right, r.bottom].map((v) => Math.round(v * 10) / 10);
    };
    const tick = (t) => {
        const plate = document.querySelector('[data-slot="sheet-content"]');
        const halo = document.querySelector('[data-slot="glass-graded-halo"]');
        const scrim = document.querySelector(".bg-overlay-scrim");
        window.__f.push({
            t,
            p: box(plate),
            op: plate ? Math.round(eff(plate) * 1000) / 1000 : undefined,
            h: box(halo),
            hop: halo ? Math.round(eff(halo) * 1000) / 1000 : undefined,
            s: scrim ? Math.round(eff(scrim) * 1000) / 1000 : null,
            pe: plate ? plate.hasAttribute("data-past-edge") : undefined,
            dt: plate ? plate.style.getPropertyValue("--detent-t") : undefined,
            cw: document.documentElement.clientWidth,
            ch: document.documentElement.clientHeight,
        });
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

const frames = (page) => page.evaluate(() => window.__f);
const at = (fs, m) => fs.findIndex((f) => f.mark === m);
const span1 = (a0, a1, b0, b1) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
const on = (b, f, axis) => (b ? Math.round(axis === "x" ? span1(b[0], b[2], 0, f.cw) : span1(b[1], b[3], 0, f.ch)) : null);

async function load(page, query, stage) {
    await page.goto(`http://127.0.0.1:${port}/?${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
    if (stage)
        await page.evaluate(() => {
            const st = document.querySelector('[data-testid="stage"]');
            if (st) window.scrollTo(0, st.getBoundingClientRect().top + window.scrollY - 150);
        });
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

async function withCell(browser, dev, fn) {
    const t0 = Date.now();
    const context = await browser.newContext(DEV[dev]);
    try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
        const res = await fn(page, context);
        return { ...res, pageErrors: errors, cellMs: Date.now() - t0 };
    } catch (e) {
        return { error: String(e).slice(0, 300), cellMs: Date.now() - t0 };
    } finally {
        await context.close();
    }
}

/** The frames that show the plate, from index `from`, as [t, plate px, sampler px, scrim]. */
function track(fs, from, axis) {
    return fs
        .slice(Math.max(0, from))
        .filter((f) => f.mark === undefined)
        .map((f) => ({ t: f.t, p: on(f.p, f, axis), h: on(f.h, f, axis), s: f.s, op: f.op, pe: f.pe, dt: f.dt, pl: f.p, hl: f.h }));
}
function steps(seq) {
    let big = 0;
    for (let i = 1; i < seq.length; i++) if (seq[i].p !== null && seq[i - 1].p !== null) big = Math.max(big, Math.abs(seq[i].p - seq[i - 1].p));
    return big;
}
function scrimCuts(seq) {
    const cuts = [];
    const v = (f) => f.s ?? 0;
    for (let i = 1; i < seq.length; i++) {
        if (v(seq[i - 1]) < 0.02 && v(seq[i]) >= 0.1) cuts.push(`appears ${v(seq[i])}`);
        if (v(seq[i - 1]) >= 0.1 && v(seq[i]) < 0.02) cuts.push(`vanishes ${v(seq[i - 1])}`);
    }
    return cuts;
}

async function edgeCell(browser, dev, query, side) {
    return withCell(browser, dev, async (page) => {
        await load(page, query, true);
        const trig = await centre(page, '[data-testid="trigger"]');
        await page.evaluate(sampler);
        await sleep(100);
        await page.evaluate(() => window.__mark("open"));
        await page.mouse.click(trig[0], trig[1]);
        await sleep(1200);
        await page.evaluate(() => window.__mark("close"));
        await page.keyboard.press("Escape");
        await sleep(1400);
        const fs = await frames(page);
        const iOpen = at(fs, "open");
        const iClose = at(fs, "close");
        const openSeq = track(fs.slice(0, iClose), iOpen, "x").filter((f) => f.p !== null);
        const closeSeq = track(fs, iClose, "x");
        const unmount = closeSeq.findIndex((f, i) => f.p === null && closeSeq.slice(i).every((g) => g.p === null));
        const shown = unmount > 0 ? closeSeq.slice(0, unmount) : closeSeq;
        const lead = (b) => (side === "right" ? b[0] : b[2]);
        let gap = 0;
        for (const f of [...openSeq, ...shown]) if (f.pl && f.hl) gap = Math.max(gap, Math.abs(lead(f.hl) - lead(f.pl)));
        const first = openSeq[0];
        const last = shown[shown.length - 1];
        return {
            first: first ? { plate: first.p, halo: first.h, op: first.op, pastEdge: first.pe } : null,
            last: last ? { plate: last.p, halo: last.h, op: last.op, pastEdge: last.pe, t: last.dt } : null,
            closed: unmount >= 0,
            exitFrames: shown.length,
            largestGap: Math.round(gap * 10) / 10,
            largestStepOpen: steps(openSeq),
            largestStepClose: steps(shown),
            scrimCuts: scrimCuts([...track(fs, iOpen, "x")]),
            openPx: openSeq.slice(0, 6).map((f) => [f.p, f.h]),
            closePx: shown.slice(-6).map((f) => [f.p, f.h]),
        };
    });
}

async function stripCell(browser, dev, query) {
    return withCell(browser, dev, async (page, context) => {
        await load(page, query, false);
        const trig = await centre(page, '[data-testid="trigger"]');
        await page.mouse.click(trig[0], trig[1]);
        await sleep(1200);
        const head = await centre(page, '[data-slot="sheet-content"] [data-slot="dialog-header"]');
        const plate = await page.evaluate(() => document.querySelector('[data-slot="sheet-content"]').getBoundingClientRect().left);
        const vw = await page.evaluate(() => window.innerWidth);
        // Drag so the scalar shows about 20 px: the plate's left edge moves from `plate` to vw - 20.
        const dx = vw - 20 - plate;
        await page.evaluate(sampler);
        await sleep(50);
        const [x, y] = head;
        const n = 16;
        if (dev === "land") {
            const cdp = await context.newCDPSession(page);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
            for (let i = 1; i <= n; i++) {
                await sleep(16);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + (dx * i) / n, y }] });
            }
            await sleep(250);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + dx + 1, y }] });
            await page.evaluate(() => window.__mark("release"));
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        } else {
            await page.mouse.move(x, y);
            await page.mouse.down();
            for (let i = 1; i <= n; i++) {
                await sleep(16);
                await page.mouse.move(x + (dx * i) / n, y);
            }
            await sleep(250);
            await page.mouse.move(x + dx + 1, y);
            await page.evaluate(() => window.__mark("release"));
            await page.mouse.up();
        }
        await sleep(1500);
        const fs = await frames(page);
        const iRel = at(fs, "release");
        const before = track(fs.slice(0, iRel), 0, "x");
        const after = track(fs, iRel, "x");
        const unmount = after.findIndex((f, i) => f.p === null && after.slice(i).every((g) => g.p === null));
        const shown = unmount > 0 ? after.slice(0, unmount) : after;
        const asks = await page.evaluate(() => window.__q7Asks);
        return {
            asks,
            atRelease: before.length ? { plate: before[before.length - 1].p, halo: before[before.length - 1].h, t: before[before.length - 1].dt, scrim: before[before.length - 1].s } : null,
            closed: unmount >= 0,
            exitFrames: shown.length,
            px: shown.map((f) => f.p),
            haloPx: shown.map((f) => f.h),
            scrim: shown.map((f) => f.s),
            pastEdge: shown.map((f) => (f.pe ? 1 : 0)).join(""),
            largestStep: steps([...before.slice(-1), ...shown]),
            lastPx: shown.length ? shown[shown.length - 1].p : null,
            lastScrim: shown.length ? shown[shown.length - 1].s : null,
        };
    });
}

async function landsCell(browser, dev, query) {
    return withCell(browser, dev, async (page) => {
        await load(page, query, false);
        await sleep(900);
        const head = await centre(page, '[data-slot="sheet-content"] [data-slot="dialog-header"]');
        await page.evaluate(sampler);
        await sleep(50);
        const [x, y] = head;
        await page.mouse.move(x, y);
        await page.mouse.down();
        for (let i = 1; i <= 5; i++) {
            await sleep(16);
            await page.mouse.move(x, y + (300 * i) / 5);
        }
        await page.evaluate(() => window.__mark("release"));
        await page.mouse.up();
        await sleep(2000);
        const fs = await frames(page);
        const iRel = at(fs, "release");
        const closedAt = await page.evaluate(() => window.__q7ClosedAt ?? null);
        const after = track(fs, iRel, "y");
        const iClose = closedAt === null ? -1 : after.findIndex((f) => f.t >= closedAt);
        const around = iClose < 0 ? [] : after.slice(Math.max(0, iClose - 3), iClose + 6);
        const lastWith = [...after].reverse().find((f) => f.s !== null);
        return {
            asks: await page.evaluate(() => window.__q7Asks),
            beforeClose: iClose > 0 ? { plate: after[iClose - 1].p, scrim: after[iClose - 1].s } : null,
            aroundClose: around.map((f) => [f.p, f.s]),
            lastScrimBeforeGone: lastWith ? lastWith.s : null,
            scrimGone: after.length ? after[after.length - 1].s === null : null,
            cuts: scrimCuts(after),
        };
    });
}

async function refitCell(browser, dev, query) {
    return withCell(browser, dev, async (page) => {
        await load(page, query, false);
        const trig = await centre(page, '[data-testid="trigger"]');
        await page.evaluate(sampler);
        await sleep(50);
        await page.evaluate(() => window.__mark("open"));
        await page.mouse.click(trig[0], trig[1]);
        await sleep(1300);
        const fs = await frames(page);
        const aimed = await page.evaluate(() => window.__q7Aimed ?? null);
        const seq = track(fs, at(fs, "open"), "y").filter((f) => f.p !== null);
        let big = 0;
        let bigAt = -1;
        for (let i = 1; i < seq.length; i++) {
            const d = Math.abs((seq[i].s ?? 0) - (seq[i - 1].s ?? 0));
            if (d > big) {
                big = d;
                bigAt = i;
            }
        }
        const iAim = aimed === null ? -1 : seq.findIndex((f) => f.t >= aimed);
        const around = iAim < 0 ? [] : seq.slice(Math.max(0, iAim - 3), iAim + 4).map((f) => [f.p, f.s]);
        return {
            frames: seq.length,
            firstScrim: seq.length ? seq[0].s : null,
            largestScrimStep: Math.round(big * 1000) / 1000,
            largestStepAt: bigAt,
            aimAt: iAim,
            stepAroundWrite: around.length > 1 ? Math.round(Math.max(...around.slice(1).map((f, i) => Math.abs((f[1] ?? 0) - (around[i][1] ?? 0)))) * 1000) / 1000 : null,
            aroundWrite: around,
            restScrim: seq.length ? seq[seq.length - 1].s : null,
        };
    });
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, port, lane, browser: browser.version(), at: new Date().toISOString(), cells: {} };
const put = (id, r) => {
    result.cells[id] = r;
    console.log(engine, id, JSON.stringify(r));
};
try {
    if (lane === "edge") {
        for (let run = 1; run <= 3; run += 1) {
            put(`right-det#${run}`, await edgeCell(browser, "desk", "ps=1&s=xdet&side=right&n=4", "right"));
            put(`right-det-free#${run}`, await edgeCell(browser, "desk", "ps=1&s=xdet&side=right&modal=0&n=4", "right"));
            put(`left-det#${run}`, await edgeCell(browser, "desk", "ps=1&s=xdet&side=left&n=4", "left"));
        }
        put("right-det-rm", await edgeCell(browser, "desk-rm", "ps=1&s=xdet&side=right&n=4", "right"));
        put("right-det-free-rm", await edgeCell(browser, "desk-rm", "ps=1&s=xdet&side=right&modal=0&n=4", "right"));
    } else if (lane === "strip") {
        for (const modal of ["0", "1"]) {
            put(`strip-mouse-modal${modal}`, await stripCell(browser, "land-mouse", `q7=1&c=strip&modal=${modal}`));
            if (chrome) put(`strip-touch-modal${modal}`, await stripCell(browser, "land", `q7=1&c=strip&modal=${modal}`));
        }
    } else if (lane === "refit") {
        for (let run = 1; run <= 2; run += 1)
            for (const [to, late] of [["0.3", 6], ["0.3", 12], ["0.45", 12]])
                put(`to-${to}-at-${late}#${run}`, await refitCell(browser, "phone-mouse", `q7=1&c=refit&to=${to}&late=${late}`));
    } else if (lane === "lands") {
        put("lands", await landsCell(browser, "phone-mouse", "q7=1&c=lands&land=600"));
    } else throw new Error(`no lane ${lane}`);
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
