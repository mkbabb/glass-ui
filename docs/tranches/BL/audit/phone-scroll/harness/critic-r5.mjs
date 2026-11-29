// critic-r5.mjs — the round-5 critic's reads of the phone-overlay cure (VERIFY.md,
// "Round 5 of the cure: the critic").
//
//   node critic-r5.mjs <chromium|webkit> <port> <out.json> <lane>
//
// lane "zoom" (Chromium only): the page pinch-zoomed to 2x about the foot of the screen
//   (CDP Input.synthesizePinchGesture, a touch pinch), so the visual viewport shows the
//   lower half of the layout viewport. Then the detented sheet opens (a script click on
//   its trigger) and closes by Escape. Every frame reads the plate's box, the visual
//   viewport (offset and size, in layout px) and innerWidth/innerHeight. Read: the plate's
//   px inside the visual viewport and inside the layout viewport on the open's first
//   painted frame and on the frame before it unmounts. Cells: atlas's phone drawer and the
//   tall detented sheet (modal), at 390x844 by touch.
//
// lane "halo": the frost sampler's box against the plate's through the open and the close.
//   The right detented sheet at 1440 by mouse, and the tall bottom one at 390 (touch in
//   Chromium, a mouse in WebKit). Read: the largest gap between the sampler's leading edge
//   and the plate's along the anchored axis on any frame of either leg.
//
// lane "reverse": the non-modal right detented sheet at 1440 by mouse. (a) Escape 160 ms
//   after the trigger's click; (b) rest, Escape, and the trigger clicked again 160 ms into
//   the close. Read: the plate's px on screen per frame, its largest step between two
//   frames, and the frames mid-travel that stand where the frame before stood.
//
// lane "grab": the tall bottom detented sheet at 390x844 by a mouse in both engines: 150 ms
//   after the trigger's click the header is pressed and held 200 ms, then dragged down
//   120 px and let go. Read: the plate's top edge on the frames around the press.
//
// lane "rail": the critic's page (?k5=1&c=rail): keyframes.js's short-landscape rail at
//   844x390 by a mouse, at its peek. Its header is dragged 260 px toward the right edge and
//   let go. Read 1.5 s later: the plate's box and px on screen, its inline `--detent-t`,
//   its running animations, and how often the sheet asked the host to close. Then, where any
//   of the grip is left on screen, it is pressed and dragged 250 px back in, and read again.
//
// lane "held": the critic's page (?k5=1&c=held): Home Assistant's phone sheet while an act
//   is in flight, a modal bottom sheet the host keeps open, at 390x844 by a mouse. Its
//   header is dragged 300 px down and let go. Read 1.5 s later: the plate's px on screen,
//   the scrim's effective opacity and pointer events, and what a click on the page's button
//   lands on (and whether the button acts).
//
// lane "reaim": the critic's page (?k5=1&c=reaim): atlas's entity sheet whose host lowers
//   its rung three frames after the open (to 0.42), and one that raises it (to 1), at
//   390x844 (touch in Chromium, a mouse in WebKit). Read: the plate's px on screen per
//   frame of the open, the largest step, the frames that stand still mid-travel, and any
//   frame where the edge moves back.
//
// lane "turn": atlas's drawer rule from 768 px (exits.mjs's INSET) on the harness's right
//   drawer. It opens by a click at 390x844, where the rule does not apply and the sheet sits
//   flush with its edge; the viewport then turns to 844x390, where the rule sets it in by
//   the family space, and Escape closes it. Read: the plate's px on screen and its seen
//   share on the frame before it unmounts. The record's limit 17.
//
// One browser per run, a new context per cell, each closed in finally.
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, lane] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = devices["iPhone 13"].userAgent;
const chrome = engine === "chromium";
const DEV = {
    desk: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
    phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: chrome, hasTouch: true, userAgent: UA },
    "phone-mouse": { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 },
    "land-mouse": { viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 },
};

async function load(page, query, stage = true) {
    await page.goto(`http://127.0.0.1:${port}/?${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
    if (stage)
        await page.evaluate(() => {
            const st = document.querySelector('[data-testid="stage"]');
            if (st) window.scrollTo(0, st.getBoundingClientRect().top + window.scrollY - 150);
        });
    await sleep(300);
}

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
        const vv = window.visualViewport;
        window.__f.push({
            t,
            p: box(plate),
            op: plate ? eff(plate) : undefined,
            h: box(document.querySelector('[data-slot="glass-graded-halo"]')),
            vv: vv ? [vv.offsetLeft, vv.offsetTop, vv.width, vv.height, vv.scale].map((v) => Math.round(v * 10) / 10) : null,
            iw: innerWidth,
            ih: innerHeight,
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

/** The plate's px on screen along `axis` ("x" or "y"), inside the layout viewport. */
function onLayout(f, axis) {
    if (!f.p) return 0;
    const [l, t, r, b] = f.p;
    return Math.round(axis === "x" ? span1(l, r, 0, f.cw) : span1(t, b, 0, f.ch));
}
/** The same inside the visual viewport. */
function onVisual(f, axis) {
    if (!f.p || !f.vv) return 0;
    const [l, t, r, b] = f.p;
    const [ox, oy, w, h] = f.vv;
    return Math.round(axis === "x" ? span1(l, r, ox, ox + w) * (span1(t, b, oy, oy + h) > 0 ? 1 : 0) : span1(t, b, oy, oy + h) * (span1(l, r, ox, ox + w) > 0 ? 1 : 0));
}

async function withCell(browser, dev, fn) {
    const context = await browser.newContext(DEV[dev]);
    try {
        const page = await context.newPage();
        return await fn(page, context);
    } catch (e) {
        return { error: String(e).slice(0, 300) };
    } finally {
        await context.close();
    }
}

async function openBy(page, dev) {
    const sel = '[data-testid="trigger"]';
    if (dev === "phone") await page.tap(sel);
    else await page.click(sel);
}

// ── turn ─────────────────────────────────────────────────────────────────────
const INSET = `@media (min-width: 768px) {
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
async function turnCell(browser) {
    return withCell(browser, "phone-mouse", async (page) => {
        await load(page, "ps=1&s=drawer&n=10");
        await page.addStyleTag({ content: INSET });
        await page.click('[data-testid="trigger"]');
        await sleep(1200);
        await page.setViewportSize({ width: 844, height: 390 });
        await sleep(600);
        const rest = await page.evaluate(() => {
            const r = document.querySelector('[data-slot="sheet-content"]').getBoundingClientRect();
            return [r.left, r.top, r.right, r.bottom].map(Math.round);
        });
        await page.evaluate(sampler);
        await sleep(100);
        await page.evaluate(() => window.__mark("close"));
        await page.keyboard.press("Escape");
        await sleep(1400);
        const fs = await frames(page);
        const seq = fs.slice(at(fs, "close")).filter((f) => f.mark === undefined);
        const i = seq.findLastIndex((f) => f.p);
        const last = seq[i];
        const restArea = (rest[2] - rest[0]) * (rest[3] - rest[1]);
        const area = last ? span1(last.p[0], last.p[2], 0, last.cw) * span1(last.p[1], last.p[3], 0, last.ch) : 0;
        return { restBox: rest, lastBox: last?.p, lastPx: last ? onLayout(last, "x") : null, lastSeenPct: last ? Math.round(((last.op * area) / restArea) * 10000) / 100 : null, unmounted: !!seq[i + 1] && !seq[i + 1].p };
    });
}

// ── zoom ─────────────────────────────────────────────────────────────────────
async function zoomCell(browser, query) {
    return withCell(browser, "phone", async (page, context) => {
        await load(page, query);
        const cdp = await context.newCDPSession(page);
        await cdp.send("Input.synthesizePinchGesture", { x: 195, y: 830, scaleFactor: 2, relativeSpeed: 400, gestureSourceType: "touch" });
        await sleep(800);
        const zoomed = await page.evaluate(() => ({ scale: visualViewport.scale, oy: visualViewport.offsetTop, vh: visualViewport.height, ih: innerHeight, ch: document.documentElement.clientHeight }));
        await page.evaluate(sampler);
        await sleep(100);
        await page.evaluate(() => {
            window.__mark("open");
            document.querySelector('[data-testid="trigger"]').click();
        });
        await sleep(1200);
        await page.evaluate(() => window.__mark("close"));
        await page.keyboard.press("Escape");
        await sleep(1600);
        const fs = await frames(page);
        const iOpen = at(fs, "open");
        const iClose = at(fs, "close");
        const seq = fs.map((f, i) => ({ ...f, i })).filter((f) => f.mark === undefined);
        const opening = seq.filter((f) => f.i > iOpen && f.i < iClose && f.p);
        const closing = seq.filter((f) => f.i > iClose);
        const lastI = closing.findLastIndex((f) => f.p);
        const first = opening[0];
        const last = closing[lastI];
        const rest = opening.at(-1);
        return {
            zoomed,
            rest: rest && { box: rest.p, vv: rest.vv, ih: rest.ih },
            firstFrame: first && { box: first.p, op: first.op, layoutPx: onLayout(first, "y"), visualPx: onVisual(first, "y") },
            lastFrame: last && { box: last.p, op: last.op, layoutPx: onLayout(last, "y"), visualPx: onVisual(last, "y"), vv: last.vv, ih: last.ih },
            unmounted: !!closing[lastI + 1] && !closing[lastI + 1].p,
            closeMs: last && Math.round(last.t - fs[iClose].t),
        };
    });
}

// ── halo ─────────────────────────────────────────────────────────────────────
async function haloCell(browser, dev, query, side) {
    return withCell(browser, dev, async (page) => {
        await load(page, query);
        await page.evaluate(sampler);
        await sleep(100);
        await page.evaluate(() => window.__mark("open"));
        await openBy(page, dev);
        await sleep(1200);
        await page.evaluate(() => window.__mark("close"));
        await page.keyboard.press("Escape");
        await sleep(1400);
        const fs = await frames(page);
        const iClose = at(fs, "close");
        const lead = (b) => (side === "right" ? b[0] : b[1]);
        let openGap = 0;
        let closeGap = 0;
        let frames2 = 0;
        let withHalo = 0;
        fs.forEach((f, i) => {
            if (f.mark !== undefined || !f.p) return;
            frames2 += 1;
            if (!f.h) return;
            withHalo += 1;
            const gap = Math.abs(lead(f.h) - lead(f.p));
            if (i < iClose) openGap = Math.max(openGap, gap);
            else closeGap = Math.max(closeGap, gap);
        });
        return { frames: frames2, withHalo, openGap: Math.round(openGap * 10) / 10, closeGap: Math.round(closeGap * 10) / 10 };
    });
}

// ── reverse ──────────────────────────────────────────────────────────────────
function series(fs, from, axis) {
    return fs.slice(from).filter((f) => f.mark === undefined).map((f) => ({ t: f.t, on: f.p ? onLayout(f, axis) : null }));
}
function steps(sq, restPx) {
    let big = 0;
    let stand = 0;
    let back = 0;
    let dir = 0;
    for (let i = 1; i < sq.length; i += 1) {
        const a = sq[i - 1].on;
        const b = sq[i].on;
        if (a === null || b === null) continue;
        big = Math.max(big, Math.abs(b - a));
        const mid = a > 2 && a < restPx - 2;
        if (mid && b === a) stand += 1;
        const d = Math.sign(b - a);
        if (d !== 0) {
            if (dir !== 0 && d !== dir) back += 1;
            dir = d;
        }
    }
    return { largestStep: big, standsMidTravel: stand, turns: back };
}
async function reverseCell(browser, mode) {
    return withCell(browser, "desk", async (page) => {
        await load(page, "ps=1&s=xdet&side=right&modal=0&n=4");
        await page.evaluate(sampler);
        await sleep(100);
        await page.evaluate(() => window.__mark("open"));
        await page.click('[data-testid="trigger"]');
        if (mode === "escape-mid-open") {
            await sleep(160);
            await page.evaluate(() => window.__mark("turn"));
            await page.keyboard.press("Escape");
            await sleep(1400);
        } else {
            await sleep(1200);
            await page.evaluate(() => window.__mark("close"));
            await page.keyboard.press("Escape");
            await sleep(160);
            await page.evaluate(() => window.__mark("turn"));
            await page.click('[data-testid="trigger"]', { force: true });
            await sleep(1400);
        }
        const fs = await frames(page);
        const restPx = Math.max(...fs.filter((f) => f.p).map((f) => onLayout(f, "x")));
        const iTurn = at(fs, "turn");
        const sq = series(fs, at(fs, "open"), "x");
        const around = series(fs, Math.max(0, iTurn - 4), "x").slice(0, 10).map((s) => s.on);
        return { restPx, ...steps(sq, restPx), aroundTurn: around, endOpen: sq.at(-1)?.on };
    });
}

// ── grab ─────────────────────────────────────────────────────────────────────
async function grabCell(browser) {
    return withCell(browser, "phone-mouse", async (page) => {
        await load(page, "ps=1&s=xdet&side=bottom&tall=1&n=4");
        await page.evaluate(sampler);
        await sleep(100);
        await page.evaluate(() => window.__mark("open"));
        await page.click('[data-testid="trigger"]');
        await sleep(150);
        const head = await page.evaluate(() => {
            const h = document.querySelector('[data-slot="sheet-content"] [data-slot="dialog-header"]');
            const r = h.getBoundingClientRect();
            return [r.left + r.width / 2, Math.min(r.top + r.height / 2, innerHeight - 4)];
        });
        await page.mouse.move(head[0], head[1]);
        await page.evaluate(() => window.__mark("press"));
        await page.mouse.down();
        await sleep(200);
        await page.evaluate(() => window.__mark("drag"));
        for (let k = 1; k <= 6; k += 1) {
            await page.mouse.move(head[0], head[1] + 20 * k);
            await sleep(16);
        }
        await page.mouse.up();
        await sleep(1200);
        const fs = await frames(page);
        const iPress = at(fs, "press");
        const iDrag = at(fs, "drag");
        const tops = (a, b) => fs.slice(a, b).filter((f) => f.mark === undefined).map((f) => (f.p ? Math.round(f.p[1]) : null));
        const before = tops(Math.max(0, iPress - 4), iPress);
        const hold = tops(iPress, iDrag);
        const holdSteps = hold.slice(1).map((v, i) => (v === null || hold[i] === null ? null : v - hold[i]));
        const lastBefore = before.at(-1);
        return {
            pressedAt: head.map(Math.round),
            topsBefore: before,
            topsHold: hold,
            jumpAtPress: lastBefore == null || hold[0] == null ? null : hold[0] - lastBefore,
            largestHoldStep: Math.max(0, ...holdSteps.filter((v) => v !== null).map(Math.abs)),
            endTop: tops(fs.length - 3, fs.length).at(-1),
        };
    });
}

// ── rail ─────────────────────────────────────────────────────────────────────
async function railCell(browser) {
    return withCell(browser, "land-mouse", async (page) => {
        await load(page, "k5=1&c=rail", false);
        await sleep(1200);
        const read = () =>
            page.evaluate(() => {
                const p = document.querySelector('[data-slot="sheet-content"]');
                if (!p) return { mounted: false, asks: window.__k5Asks };
                const r = p.getBoundingClientRect();
                return {
                    mounted: true,
                    box: [r.left, r.top, r.right, r.bottom].map(Math.round),
                    onScreenPx: Math.round(Math.max(0, Math.min(r.right, document.documentElement.clientWidth) - Math.max(r.left, 0))),
                    detentT: p.style.getPropertyValue("--detent-t"),
                    size: p.style.getPropertyValue("--_detent-size"),
                    animations: p.getAnimations().map((a) => `${a.playState}:${getComputedStyle(p).transform}`),
                    grip: (() => {
                        const g = p.querySelector('[data-slot="sheet-detent-handle"]');
                        if (!g) return null;
                        const q = g.getBoundingClientRect();
                        return [q.left, q.top, q.right, q.bottom].map(Math.round);
                    })(),
                    asks: window.__k5Asks,
                };
            });
        const rest = await read();
        const head = await page.evaluate(() => {
            const h = document.querySelector('[data-slot="sheet-content"] [data-slot="dialog-header"]');
            const r = h.getBoundingClientRect();
            return [r.left + 24, r.top + r.height / 2];
        });
        await page.mouse.move(head[0], head[1]);
        await page.mouse.down();
        for (let k = 1; k <= 4; k += 1) {
            await page.mouse.move(head[0] + 65 * k, head[1]);
            await sleep(16);
        }
        await page.mouse.up();
        await sleep(1500);
        const after = await read();
        await sleep(2000);
        const later = await read();
        // The way back: press what is left of the grip on screen, if anything, and drag it in.
        let back = null;
        const g = later.grip;
        const vw = 844;
        if (g && g[0] < vw - 2) {
            const x = (g[0] + Math.min(g[2], vw)) / 2;
            const y = (g[1] + g[3]) / 2;
            await page.mouse.move(x, y);
            await page.mouse.down();
            for (let k = 1; k <= 5; k += 1) {
                await page.mouse.move(x - 50 * k, y);
                await sleep(16);
            }
            await page.mouse.up();
            await sleep(1500);
            back = await read();
        }
        return { rest, after, later, back };
    });
}

// ── held ─────────────────────────────────────────────────────────────────────
async function heldCell(browser) {
    return withCell(browser, "phone-mouse", async (page) => {
        await load(page, "k5=1&c=held", false);
        await sleep(1200);
        const read = () =>
            page.evaluate(() => {
                const p = document.querySelector('[data-slot="sheet-content"]');
                const s = document.querySelector('[data-slot="modal-scrim"]') ?? document.querySelector(".bg-overlay-scrim");
                const eff = (el) => {
                    let o = 1;
                    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
                        const c = getComputedStyle(n);
                        if (c.display === "none" || c.visibility === "hidden") return 0;
                        o *= Number(c.opacity);
                    }
                    return o;
                };
                const r = p?.getBoundingClientRect();
                const b = document.querySelector('[data-testid="press"]').getBoundingClientRect();
                const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
                return {
                    onScreenPx: r ? Math.round(Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0))) : null,
                    scrim: s ? { opacity: Math.round(eff(s) * 1000) / 1000, pointerEvents: getComputedStyle(s).pointerEvents } : null,
                    pressLandsOn: hit ? (hit === s ? "scrim" : (hit.getAttribute("data-slot") ?? hit.getAttribute("data-testid") ?? hit.tagName)) : null,
                    rootOverflow: document.documentElement.style.overflow,
                    asks: window.__k5Asks,
                };
            });
        const rest = await read();
        const head = await page.evaluate(() => {
            const h = document.querySelector('[data-slot="sheet-content"] [data-slot="dialog-header"]');
            const r = h.getBoundingClientRect();
            return [r.left + r.width / 2, r.top + r.height / 2];
        });
        await page.mouse.move(head[0], head[1]);
        await page.mouse.down();
        for (let k = 1; k <= 5; k += 1) {
            await page.mouse.move(head[0], head[1] + 60 * k);
            await sleep(16);
        }
        await page.mouse.up();
        await sleep(1500);
        const after = await read();
        await page.mouse.click(40, 40);
        await sleep(300);
        const pressed = await page.evaluate(() => window.__k5Pressed);
        return { rest, after, pageButtonActed: pressed > 0, asksAfterClick: await page.evaluate(() => window.__k5Asks) };
    });
}

// ── reaim ────────────────────────────────────────────────────────────────────
async function reaimCell(browser, to) {
    const dev = chrome ? "phone" : "phone-mouse";
    return withCell(browser, dev, async (page) => {
        await load(page, `k5=1&c=reaim&to=${to}`, false);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.evaluate(sampler);
        await sleep(100);
        await page.evaluate(() => window.__mark("open"));
        await openBy(page, dev);
        await sleep(1300);
        const fs = await frames(page);
        const aimed = await page.evaluate(() => window.__k5Aimed);
        const iOpen = at(fs, "open");
        const sq = series(fs, iOpen, "y");
        const restPx = sq.at(-1)?.on ?? 0;
        const tOpen = fs[iOpen].t;
        const iAim = sq.findIndex((s) => s.t >= aimed);
        const around = sq.slice(Math.max(0, iAim - 3), iAim + 5).map((s) => s.on);
        return { restPx, aimedMs: Math.round(aimed - tOpen), ...steps(sq, restPx), aroundAim: around, framesInOpen: sq.filter((s) => s.on !== null && s.on > 0 && s.on < restPx).length };
    });
}

const browser = await (engine === "webkit" ? webkit : chromium).launch(
    chrome ? { args: ["--hide-scrollbars"] } : {},
);
const result = { engine, port, lane, at: new Date().toISOString(), cells: {} };
try {
    if (lane === "zoom" && chrome) {
        for (const [id, q] of [
            ["pdrawer", "ps=1&s=pdrawer&free=1&n=40"],
            ["det-tall", "ps=1&s=xdet&side=bottom&tall=1&n=4"],
        ])
            result.cells[id] = await zoomCell(browser, q);
    } else if (lane === "halo") {
        result.cells["right-det"] = await haloCell(browser, "desk", "ps=1&s=xdet&side=right&n=4", "right");
        result.cells["det-tall"] = await haloCell(browser, chrome ? "phone" : "phone-mouse", "ps=1&s=xdet&side=bottom&tall=1&n=4", "bottom");
    } else if (lane === "reverse") {
        for (const m of ["escape-mid-open", "reopen-mid-close"]) result.cells[m] = await reverseCell(browser, m);
    } else if (lane === "grab") {
        result.cells["det-tall"] = await grabCell(browser);
    } else if (lane === "rail") {
        result.cells.rail = await railCell(browser);
    } else if (lane === "held") {
        result.cells.held = await heldCell(browser);
    } else if (lane === "turn") {
        result.cells["inset-turned"] = await turnCell(browser);
    } else if (lane === "reaim") {
        for (const to of ["0.42", "1"]) result.cells[`to-${to}`] = await reaimCell(browser, to);
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 1));
console.log(JSON.stringify(result.cells, null, 1));
