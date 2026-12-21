// The hints and strips lane's witness, copied for the 11.4.0 landing, part 2 (its serve and
// its readings are this folder's).
// witness.mjs --dist <trees/dist-label> --engine chromium|webkit --label <name>
//   [--cells <list>] [--schemes light,dark] [--pointers fine,coarse]
// The hint-strip-1140 lane's witness. It serves a built tree from this process
// (tools/serve.mjs, stopped in `finally`), opens one browser, and a context per cell, each
// closed in `finally`. Writes readings/<label>-<engine>.json. Every cell records what it
// read; judge.mjs rules on them. Cells (fine pointer unless named):
//   pass       a press where a plain hint lies lands on the mark under it; the hint stays
//              open while the pointer moves onto it, and closes once the pointer is on
//              neither its trigger nor its box
//   neighbour  moving from one trigger to the next shows the next hint at once
//   escape     Escape closes an open hint
//   toolbar    a hint over the row above: moving onto it keeps it and opens no other;
//              data-hoverable written once
//   column     a hint below, over the next row: the same
//   moving     an open hint on a thumb moved a few pixels a frame under a row of
//              triggers: data-hoverable present once it covers one, absent once it leaves
//   capped     at 1440 and at 390 with the trigger pinned at the foot: a capped hint takes
//              the pointer, and a wheel over it scrolls it
//   tap        coarse pointer: a tap on a trigger opens no hint
//   delay      the first hint's open time from the pointer's arrival; the pager dots' too
//   fade       the hint's opacity per frame, in and out (motion allowed)
//   type       the hint's font size at 1024, 1280 and 1440
//   gap        the gap between a trigger and its hint on each side
//   offsets    the strip at six box widths: each tab's offset from the track, the track's
//              scrollWidth, the overflow flag, the indicator against its tab; the
//              underline and the vertical strip too; the role holder
//   paint      the solid strip at its start, midway and at its end: the port's ends and
//              ramps, the track's and the port's mask-image, and by pixels, against the same
//              strip at --fade-scroll-width: 0, each end's feather band, the middle, and
//              the track's top and bottom trim bands at each end
//   prm        the paint cell's middle state under reduced motion
//   tween      an end's ramp per frame as it flips (motion allowed, and reduced)
//   follow     the indicator stays on its tab while the strip scrolls
//   drag       a strip that drags still drags, fitting and overflowing
//   rail       (where the ref exports useStripOverflow) the end buttons, the pan, the
//              keys, each end's flips; on Chromium, the scroller's listeners
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../serve.mjs"; // the landing's copy

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const ALL = "pass,neighbour,escape,toolbar,column,moving,capped,tap,delay,fade,type,gap,offsets,paint,prm,tween,follow,drag,rail";
const opt = { dist: "", engine: "chromium", label: "x", cells: ALL, schemes: "light,dark", pointers: "fine,coarse" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const CELLS = new Set(opt.cells.split(","));
const SCHEMES = opt.schemes.split(",");
const POINTERS = opt.pointers.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const out = { label: opt.label, engine: opt.engine, dist: opt.dist, at: new Date().toString(), cells: {} };
const put = (cell, key, value) => {
    out.cells[cell] ??= {};
    out.cells[cell][key] = value;
};

async function context(browser, { w = 1440, scheme = "light", pointer = "fine", motion = "reduce" } = {}) {
    const coarse = pointer === "coarse";
    return browser.newContext({
        viewport: { width: w, height: w <= 500 ? 844 : 900 },
        deviceScaleFactor: 2,
        colorScheme: scheme,
        reducedMotion: motion,
        hasTouch: coarse,
        isMobile: coarse && opt.engine !== "firefox",
    });
}

async function open(ctx, base, c, which, scheme) {
    const page = await ctx.newPage();
    await page.goto(`${base}/?c=${c}&which=${which}&scheme=${scheme}`);
    await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 30000 });
    await sleep(200);
    return page;
}

const center = async (page, sel) => {
    const r = await page.locator(sel).first().boundingBox();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, r };
};
const hintState = (page, id) =>
    page.evaluate((id) => {
        const el = document.querySelector(`[data-testid="${id}"]`);
        if (!el) return { present: false };
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
            present: true,
            state: el.getAttribute("data-state"),
            hoverable: el.hasAttribute("data-hoverable"),
            pe: cs.pointerEvents,
            wrapperPe: el.parentElement ? getComputedStyle(el.parentElement).pointerEvents : null,
            rect: { x: r.x, y: r.y, w: r.width, h: r.height },
            scrollTop: el.scrollTop,
            scrollH: el.scrollHeight,
            clientH: el.clientHeight,
            font: parseFloat(cs.fontSize),
        };
    }, id);
const isOpen = (s) => s.present && /open/.test(s.state ?? "");
async function waitOpen(page, id, ms = 2500) {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
        if (isOpen(await hintState(page, id))) return Date.now() - t0;
        await sleep(20);
    }
    return null;
}
async function moveSteps(page, from, to, steps) {
    // At least one move a pixel and a half, so no band the path crosses is skipped.
    steps = Math.max(steps, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 1.5));
    for (let i = 1; i <= steps; i++) {
        await page.mouse.move(from.x + ((to.x - from.x) * i) / steps, from.y + ((to.y - from.y) * i) / steps);
        await sleep(8);
    }
}
// Count data-hoverable writes on one hint from before it opens.
const watchAttr = (page, id) =>
    page.evaluate((id) => {
        window.__writes = 0;
        new MutationObserver((list) => {
            for (const m of list) if (m.target.getAttribute?.("data-testid") === id) window.__writes++;
        }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-hoverable"] });
    }, id);
const overlaps = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

// ── Hints ────────────────────────────────────────────────────────────────────────────
async function cellPass(page) {
    await page.mouse.move(5, 5);
    const a = await center(page, '[data-testid="a"]');
    await page.mouse.move(a.x, a.y);
    const opened = await waitOpen(page, "hint-a");
    const s0 = await hintState(page, "hint-a");
    const hc = { x: s0.rect.x + s0.rect.w / 2, y: s0.rect.y + s0.rect.h / 2 };
    await moveSteps(page, a, hc, 8);
    await sleep(400);
    const onHint = await hintState(page, "hint-a");
    await page.mouse.down();
    await page.mouse.up();
    await sleep(100);
    const under = await page.evaluate(() => window.__hint.state.under);
    await page.mouse.move(hc.x, hc.y);
    await moveSteps(page, hc, { x: 40, y: 860 }, 6);
    await sleep(500);
    const away = await hintState(page, "hint-a");
    return { opened, pe: s0.pe, wrapperPe: s0.wrapperPe, hoverable: s0.hoverable, keptOnHint: isOpen(onHint), pressLandsUnder: under === 1, under, closedAway: !isOpen(away) };
}

async function cellNeighbour(page) {
    await page.mouse.move(5, 5);
    const a = await center(page, '[data-testid="a"]');
    const b = await center(page, '[data-testid="b"]');
    await page.mouse.move(a.x, a.y);
    await waitOpen(page, "hint-a");
    await sleep(200);
    await moveSteps(page, a, b, 8);
    const t = await waitOpen(page, "hint-b", 1500);
    await sleep(150);
    return { bOpenAfterArrivalMs: t, aClosed: !isOpen(await hintState(page, "hint-a")) };
}

async function cellEscape(page) {
    await page.mouse.move(5, 5);
    const a = await center(page, '[data-testid="a"]');
    await page.mouse.move(a.x, a.y);
    await waitOpen(page, "hint-a");
    await page.keyboard.press("Escape");
    await sleep(300);
    return { closed: !isOpen(await hintState(page, "hint-a")) };
}

async function cellCover(page, trigger, others) {
    await watchAttr(page, `hint-${trigger}`);
    await page.mouse.move(5, 5);
    const t = await center(page, `[data-testid="${trigger}"]`);
    await page.mouse.move(t.x, t.y);
    const opened = await waitOpen(page, `hint-${trigger}`);
    await sleep(250);
    const s0 = await hintState(page, `hint-${trigger}`);
    const covered = [];
    for (const k of others) {
        const r = (await page.locator(`[data-testid="${k}"]`).boundingBox());
        if (overlaps(s0.rect, { x: r.x, y: r.y, w: r.width, h: r.height })) covered.push(k);
    }
    const hc = { x: s0.rect.x + s0.rect.w / 2, y: s0.rect.y + s0.rect.h / 2 };
    await moveSteps(page, t, hc, 8);
    await sleep(700);
    const kept = await hintState(page, `hint-${trigger}`);
    const opens = [];
    for (const k of others) if (isOpen(await hintState(page, `hint-${k}`))) opens.push(k);
    const writes = await page.evaluate(() => window.__writes);
    return { opened, covered, hoverable: s0.hoverable, pe: s0.pe, keptOnHint: isOpen(kept), otherOpened: opens, writes };
}

async function cellMoving(page) {
    await page.evaluate(() => window.__hint.openCaret());
    await waitOpen(page, "hint-caret");
    await sleep(300);
    const at0 = await hintState(page, "hint-caret");
    const tools = [];
    for (const k of ["u1", "u2", "u3", "u4"]) {
        const r = await page.locator(`[data-testid="${k}"]`).boundingBox();
        tools.push({ k, x: r.x, y: r.y, w: r.width, h: r.height });
    }
    await page.evaluate(() => window.__hint.moveThumb(440, 3));
    await sleep(150);
    const at1 = await hintState(page, "hint-caret");
    await page.evaluate(() => window.__hint.moveThumb(0, 3));
    await sleep(150);
    const at2 = await hintState(page, "hint-caret");
    const cov = (s) => tools.filter((t) => overlaps(s.rect, t)).map((t) => t.k);
    return {
        start: { covers: cov(at0), hoverable: at0.hoverable, hasAttr: at0.present },
        over: { covers: cov(at1), hoverable: at1.hoverable },
        back: { covers: cov(at2), hoverable: at2.hoverable },
    };
}

async function cellCapped(page) {
    await page.mouse.move(5, 5);
    const t = await center(page, '[data-testid="capped"]');
    await page.mouse.move(t.x, t.y);
    const opened = await waitOpen(page, "hint-capped");
    await sleep(300);
    const s0 = await hintState(page, "hint-capped");
    const hc = { x: s0.rect.x + s0.rect.w / 2, y: s0.rect.y + s0.rect.h / 2 };
    await moveSteps(page, t, hc, 10);
    await sleep(300);
    const s1 = await hintState(page, "hint-capped");
    await page.mouse.wheel(0, 240);
    await sleep(500);
    const s2 = await hintState(page, "hint-capped");
    return { opened, capped: s0.scrollH > s0.clientH + 1, hoverable: s0.hoverable, pe: s0.pe, keptOnHint: isOpen(s1), scrolledTo: s2.scrollTop, openAfterWheel: isOpen(s2), rect: s0.rect };
}

async function cellTap(page) {
    const coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
    await page.locator('[data-testid="a"]').tap();
    await sleep(1200);
    return { coarse, openAfterTap: isOpen(await hintState(page, "hint-a")) };
}

async function openTime(page, sel, id) {
    await page.mouse.move(5, 5);
    await sleep(100);
    const t = await center(page, sel);
    await page.mouse.move(t.x, t.y);
    return waitOpen(page, id, 2500);
}

// The plate's opacity per frame from the moment it exists, then from the pointer leaving.
async function cellFade(page) {
    await page.evaluate(() => {
        window.__fade = [];
        const t0 = performance.now();
        const tick = () => {
            const el = document.querySelector('[data-testid="hint-a"]');
            window.__fade.push([Math.round(performance.now() - t0), el ? +getComputedStyle(el).opacity : null, el?.getAttribute("data-state") ?? null]);
            if (performance.now() - t0 < 4000) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
    await page.mouse.move(5, 5);
    const a = await center(page, '[data-testid="a"]');
    await page.mouse.move(a.x, a.y);
    await waitOpen(page, "hint-a");
    await sleep(700);
    await page.mouse.move(a.x, a.y + 300);
    await sleep(900);
    const f = await page.evaluate(() => window.__fade);
    const first = f.find((s) => s[1] !== null);
    const full = f.find((s) => s[1] !== null && s[1] >= 0.99);
    const leave = f.findIndex((s, i) => i > 0 && s[2] === "closed" && f[i - 1][2] !== "closed");
    const gone = f.findIndex((s, i) => i > leave && leave >= 0 && (s[1] === null || s[1] <= 0.01));
    const inFrames = f.filter((s) => s[1] !== null && s[1] > 0.01 && s[1] < 0.99 && s[0] < (full?.[0] ?? 0));
    return {
        inMs: first && full ? full[0] - first[0] : null,
        outMs: leave >= 0 && gone >= 0 ? f[gone][0] - f[leave][0] : null,
        inSteps: inFrames.map((s) => s[1]),
        outSteps: leave >= 0 ? f.slice(leave, gone + 1).map((s) => s[1]) : [],
    };
}

async function cellGap(page) {
    const res = {};
    for (const side of ["top", "right", "bottom", "left"]) {
        await page.mouse.move(5, 5);
        await sleep(400);
        const t = await center(page, `[data-testid="side-${side}"]`);
        await page.mouse.move(t.x, t.y);
        await waitOpen(page, `hint-${side}`);
        await sleep(500);
        const s = await hintState(page, `hint-${side}`);
        const r = t.r;
        const gap =
            side === "top" ? r.y - (s.rect.y + s.rect.h)
            : side === "bottom" ? s.rect.y - (r.y + r.height)
            : side === "left" ? r.x - (s.rect.x + s.rect.w)
            : s.rect.x - (r.x + r.width);
        res[side] = Math.round(gap * 100) / 100;
        await page.keyboard.press("Escape");
    }
    return res;
}

// ── Strips ───────────────────────────────────────────────────────────────────────────
const readStrip = (page) =>
    page.evaluate(() => {
        const track = document.querySelector('[data-testid="box"] .segmented-tabs');
        const tr = track.getBoundingClientRect();
        const tabs = [...track.querySelectorAll(".segmented-tab")];
        const ind = track.querySelector(".segmented-indicator");
        const sel = track.querySelector(".segmented-tab[data-active]");
        const ir = ind.getBoundingClientRect();
        const sr = sel.getBoundingClientRect();
        const port = track.querySelector(".segmented-tabs__port");
        const role = document.querySelector('[role="tablist"], [role="group"]');
        return {
            overflow: track.hasAttribute("data-overflow"),
            trackW: tr.width,
            clientW: track.clientWidth,
            scrollW: track.scrollWidth,
            scrollLeft: track.scrollLeft,
            offsets: tabs.map((t) => {
                const r = t.getBoundingClientRect();
                return [Math.round((r.left - tr.left - track.clientLeft + track.scrollLeft) * 100) / 100, Math.round(r.width * 100) / 100, Math.round((r.top - tr.top) * 100) / 100];
            }),
            indicatorOnTab: Math.max(Math.abs(ir.left - sr.left), Math.abs(ir.width - sr.width), Math.abs(ir.top - sr.top)),
            siteScrollW: document.querySelector(".segmented-tabs.site-strip")?.scrollWidth ?? null,
            roleHolder: role ? { cls: role.className, tabs: role.querySelectorAll(".segmented-tab").length } : null,
            port: !!port,
            trackMask: getComputedStyle(track).maskImage ?? getComputedStyle(track).webkitMaskImage,
        };
    });
const setBox = async (page, w) => {
    await page.evaluate((w) => {
        document.querySelector('[data-testid="box"]').style.width = `${w}px`;
    }, w);
    await sleep(350);
};

async function cellOffsets(browser, base, scheme, pointer) {
    const res = {};
    for (const [which, widths] of [["flip", [900, 700, 560, 420, 320, 240]], ["underline", [900, 320]], ["vertical", [320]]]) {
        const ctx = await context(browser, { scheme, pointer });
        try {
            const page = await open(ctx, base, "strip", which, scheme);
            for (const w of widths) {
                await setBox(page, w);
                res[`${which}@${w}`] = await readStrip(page);
            }
        } finally {
            await ctx.close();
        }
    }
    return res;
}

// The solid strip's pixels at a scroll position, ramp on and at --fade-scroll-width: 0,
// compared in the page (decoded through a canvas).
async function paintAt(page, where) {
    const geo = await page.evaluate(async (where) => {
        const track = document.querySelector('[data-testid="box"] .segmented-tabs');
        track.style.scrollBehavior = "auto";
        const max = track.scrollWidth - track.clientWidth;
        track.scrollLeft = where === "start" ? 0 : where === "end" ? max : Math.round(max / 2);
        return { max };
    }, where);
    await sleep(450);
    const read = () =>
        page.evaluate(() => {
            const track = document.querySelector('[data-testid="box"] .segmented-tabs');
            const port = track.querySelector(".segmented-tabs__port");
            const tr = track.getBoundingClientRect();
            const cs = port ? getComputedStyle(port) : null;
            return {
                rect: { x: tr.x, y: tr.y, w: tr.width, h: tr.height },
                clientLeft: track.clientLeft,
                clientTop: track.clientTop,
                pad: parseFloat(getComputedStyle(track).paddingTop),
                scrollLeft: track.scrollLeft,
                ends: port ? { start: port.hasAttribute("data-fade-start"), end: port.hasAttribute("data-fade-end") } : null,
                ramps: cs ? { start: cs.getPropertyValue("--fade-start").trim(), end: cs.getPropertyValue("--fade-end").trim() } : null,
                portMask: cs ? cs.maskImage ?? cs.webkitMaskImage : null,
                trackMask: getComputedStyle(track).maskImage ?? getComputedStyle(track).webkitMaskImage,
            };
        });
    const g = await read();
    const clip = { x: g.rect.x, y: g.rect.y, width: g.rect.w, height: g.rect.h };
    const on = (await page.screenshot({ clip })).toString("base64");
    await page.evaluate(() => document.querySelector('[data-testid="box"] .segmented-tabs').style.setProperty("--fade-scroll-width", "0px"));
    await sleep(450);
    const off = (await page.screenshot({ clip })).toString("base64");
    await page.evaluate(() => document.querySelector('[data-testid="box"] .segmented-tabs').style.removeProperty("--fade-scroll-width"));
    await sleep(450);
    const px = await page.evaluate(
        async ([a, b, g]) => {
            const decode = async (b64) => {
                const img = new Image();
                img.src = `data:image/png;base64,${b64}`;
                await img.decode();
                const c = document.createElement("canvas");
                c.width = img.width;
                c.height = img.height;
                const x = c.getContext("2d");
                x.drawImage(img, 0, 0);
                return { w: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data };
            };
            const A = await decode(a);
            const B = await decode(b);
            const k = A.w / g.rect.w;
            // Max channel difference over a css box [x0, x1) x [y0, y1) of the track.
            const diff = (x0, x1, y0, y1) => {
                let m = 0;
                // Clamped to the capture: a fractional box height rounds past its last row.
                for (let y = Math.floor(y0 * k); y < Math.min(Math.ceil(y1 * k), A.h, B.h); y++)
                    for (let x = Math.floor(x0 * k); x < Math.min(Math.ceil(x1 * k), A.w, B.w); x++) {
                        const i = (y * A.w + x) * 4;
                        for (let c = 0; c < 3; c++) m = Math.max(m, Math.abs(A.d[i + c] - B.d[i + c]));
                    }
                return m;
            };
            const W = g.rect.w;
            const H = g.rect.h;
            const p = g.pad;
            const band = 16;
            return {
                startBand: diff(1, band, p + 2, H - p - 2),
                endBand: diff(W - band, W - 1, p + 2, H - p - 2),
                middle: diff(band + 6, W - band - 6, p + 2, H - p - 2),
                trackTopStart: diff(2, 24, 0.5, p - 0.5),
                trackTopEnd: diff(W - 24, W - 2, 0.5, p - 0.5),
                trackBottomStart: diff(2, 24, H - p + 0.5, H - 0.5),
                trackBottomEnd: diff(W - 24, W - 2, H - p + 0.5, H - 0.5),
            };
        },
        [on, off, g],
    );
    return { ...geo, ...g, px };
}

async function cellPaint(browser, base, scheme, pointer, motion = "reduce", states = ["start", "mid", "end"]) {
    const ctx = await context(browser, { scheme, pointer, motion });
    try {
        const page = await open(ctx, base, "strip", "paint", scheme);
        await setBox(page, 320);
        const res = {};
        for (const s of states) res[s] = await paintAt(page, s);
        return res;
    } finally {
        await ctx.close();
    }
}

async function cellTween(browser, base, scheme, motion) {
    const ctx = await context(browser, { scheme, motion });
    try {
        const page = await open(ctx, base, "strip", "paint", scheme);
        await setBox(page, 320);
        const has = await page.evaluate(() => !!document.querySelector(".segmented-tabs__port"));
        if (!has) return { port: false };
        await page.evaluate(() => {
            const t = document.querySelector('[data-testid="box"] .segmented-tabs');
            t.style.scrollBehavior = "auto";
            t.scrollLeft = t.scrollWidth;
        });
        await sleep(600);
        const f = await page.evaluate(
            () =>
                new Promise((done) => {
                    const t = document.querySelector('[data-testid="box"] .segmented-tabs');
                    const port = t.querySelector(".segmented-tabs__port");
                    const s = [];
                    const t0 = performance.now();
                    t.scrollLeft = 0;
                    const tick = () => {
                        const cs = getComputedStyle(port);
                        s.push([Math.round(performance.now() - t0), parseFloat(cs.getPropertyValue("--fade-start")), parseFloat(cs.getPropertyValue("--fade-end"))]);
                        if (performance.now() - t0 < 500) requestAnimationFrame(tick);
                        else done(s);
                    };
                    requestAnimationFrame(tick);
                }),
        );
        const full = parseFloat(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--fade-scroll-width"))) * 16;
        const between = (i) => f.filter((s) => s[i] > 0.05 && s[i] < full - 0.05).length;
        return { port: true, full, endRisingFrames: between(2), startFallingFrames: between(1), frames: f };
    } finally {
        await ctx.close();
    }
}

async function cellFollow(page) {
    await setBox(page, 320);
    const before = await readStrip(page);
    await page.evaluate(() => {
        const t = document.querySelector('[data-testid="box"] .segmented-tabs');
        t.style.scrollBehavior = "auto";
        t.scrollLeft += 60;
    });
    await sleep(200);
    const after = await readStrip(page);
    return { scrolledBy: after.scrollLeft - before.scrollLeft, before: before.indicatorOnTab, after: after.indicatorOnTab };
}

async function cellDrag(browser, base, scheme) {
    const res = {};
    for (const w of [900, 260]) {
        const ctx = await context(browser, { scheme, motion: "no-preference" });
        try {
            const page = await open(ctx, base, "strip", "drag", scheme);
            await setBox(page, w);
            const g = await page.evaluate(() => {
                const t = document.querySelector('[data-testid="box"] .segmented-tabs');
                const ind = t.querySelector(".segmented-indicator");
                const tabs = [...t.querySelectorAll(".segmented-tab")];
                const tr = t.getBoundingClientRect();
                const vis = tabs.map((b, i) => [i, b.getBoundingClientRect(), b.hasAttribute("data-active")]).filter(([, r, on]) => !on && r.left >= tr.left && r.right <= tr.right);
                const ir = ind.getBoundingClientRect();
                const target = vis[0];
                return { grabbable: ind.classList.contains("glass-drag-grabbable"), ind: [ir.x + ir.width / 2, ir.y + ir.height / 2], target: target ? [target[0], target[1].x + target[1].width / 2] : null, overflow: t.hasAttribute("data-overflow") };
            });
            if (!g.target) {
                res[w] = { ...g, moved: false };
                continue;
            }
            await page.mouse.move(g.ind[0], g.ind[1]);
            await page.mouse.down();
            for (let i = 1; i <= 8; i++) {
                await page.mouse.move(g.ind[0] + ((g.target[1] - g.ind[0]) * i) / 8, g.ind[1]);
                await sleep(30);
            }
            await page.mouse.up();
            await sleep(700);
            const model = await page.evaluate(() => document.querySelector('[data-testid="model"]').textContent);
            res[w] = { ...g, model: JSON.parse(model).drag, want: `t${g.target[0]}` };
        } finally {
            await ctx.close();
        }
    }
    return res;
}

async function cellRail(page, ctx) {
    const has = await page.evaluate(() => !!window.__rail);
    if (!has) return { rail: false };
    const read = () =>
        page.evaluate(() => {
            const r = document.querySelector('[data-testid="rail"]');
            const cards = [...r.querySelectorAll(".r-card")];
            return {
                ...window.__rail.read(),
                flips: { ...window.__rail.flips },
                overflow: r.hasAttribute("data-overflow"),
                scrollLeft: r.scrollLeft,
                max: r.scrollWidth - r.clientWidth,
                earlier: !!document.querySelector('[data-testid="earlier"]'),
                later: !!document.querySelector('[data-testid="later"]'),
                laterTab: document.querySelector('[data-testid="later"]')?.getAttribute("tabindex") ?? null,
                cardLeft: cards.map((c) => c.offsetLeft),
            };
        });
    const res = { rail: true, steps: [] };
    res.steps.push(await read());
    // Count each end's flips from here: the mount's own reading is not a flip.
    await page.evaluate(() => {
        window.__rail.flips.start = 0;
        window.__rail.flips.end = 0;
    });
    for (let i = 0; i < 5; i++) {
        const s = await read();
        if (!s.later) break;
        await page.locator('[data-testid="later"]').click();
        await sleep(900);
        res.steps.push(await read());
    }
    // The keys: from the first card, ArrowRight to the last.
    await page.locator(".r-card").first().click();
    await sleep(500);
    const seen = [];
    for (let i = 0; i < 12; i++) {
        seen.push(await page.evaluate(() => document.activeElement?.textContent?.trim()));
        await page.keyboard.press("ArrowRight");
        await sleep(120);
    }
    res.keysReached = [...new Set(seen)].length;
    if (opt.engine === "chromium") {
        const cdp = await ctx.newCDPSession(page);
        const { result } = await cdp.send("Runtime.evaluate", { expression: 'document.querySelector("[data-testid=rail]")' });
        const { listeners } = await cdp.send("DOMDebugger.getEventListeners", { objectId: result.objectId });
        res.railListeners = listeners.map((l) => l.type);
    }
    return res;
}

const server = await serve(resolve(opt.dist));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await pw[opt.engine].launch();
const run = async (name, fn) => {
    try {
        return await fn();
    } catch (e) {
        return { error: String(e).slice(0, 400) };
    }
};
try {
    for (const scheme of SCHEMES) {
        const hintCell = async (cell, which, fn, ctxOpts = {}) => {
            if (!CELLS.has(cell)) return;
            const ctx = await context(browser, { scheme, ...ctxOpts });
            try {
                const page = await open(ctx, base, "hints", which, scheme);
                put(cell, `${scheme}${ctxOpts.w ? `@${ctxOpts.w}` : ""}`, await run(cell, () => fn(page)));
            } finally {
                await ctx.close();
            }
        };
        if (POINTERS.includes("fine")) {
            await hintCell("pass", "plain", cellPass);
            await hintCell("neighbour", "plain", cellNeighbour);
            await hintCell("escape", "plain", cellEscape);
            await hintCell("toolbar", "toolbar", (p) => cellCover(p, "l2", ["u1", "u2", "u3", "u4", "l1", "l3", "l4"]));
            await hintCell("column", "column", (p) => cellCover(p, "r1", ["r2", "r3", "r4"]));
            await hintCell("moving", "moving", cellMoving);
            await hintCell("capped", "capped", cellCapped);
            await hintCell("capped", "capped", cellCapped, { w: 390 });
            await hintCell("delay", "plain", (p) => openTime(p, '[data-testid="a"]', "hint-a"));
            await hintCell("delay", "pager", async (p) => {
                const dots = p.locator('[data-testid="hint-root"] button');
                const n = await dots.count();
                const r = await dots.nth(Math.min(2, n - 1)).boundingBox();
                await p.mouse.move(5, 5);
                await sleep(100);
                await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
                const t0 = Date.now();
                while (Date.now() - t0 < 2500) {
                    if (await p.evaluate(() => [...document.querySelectorAll('[data-slot="tooltip-content"]')].some((e) => /open/.test(e.getAttribute("data-state") ?? "")))) return { pagerOpenMs: Date.now() - t0 };
                    await sleep(20);
                }
                return { pagerOpenMs: null };
            }, { w: 1280 });
            await hintCell("fade", "plain", cellFade, { motion: "no-preference" });
            for (const w of [1024, 1280, 1440]) {
                await hintCell("type", "plain", async (p) => {
                    await openTime(p, '[data-testid="a"]', "hint-a");
                    await sleep(300);
                    return { font: (await hintState(p, "hint-a")).font };
                }, { w });
            }
            await hintCell("gap", "sides", cellGap);
        }
        if (POINTERS.includes("coarse")) await hintCell("tap", "plain", cellTap, { pointer: "coarse", w: 390 });

        for (const pointer of POINTERS) {
            const key = `${scheme}-${pointer}`;
            if (CELLS.has("offsets")) put("offsets", key, await run("offsets", () => cellOffsets(browser, base, scheme, pointer)));
            if (CELLS.has("paint")) put("paint", key, await run("paint", () => cellPaint(browser, base, scheme, pointer)));
            if (CELLS.has("follow")) {
                const ctx = await context(browser, { scheme, pointer });
                try {
                    const page = await open(ctx, base, "strip", "flip", scheme);
                    put("follow", key, await run("follow", () => cellFollow(page)));
                } finally {
                    await ctx.close();
                }
            }
        }
        if (CELLS.has("prm") && POINTERS.includes("fine")) put("prm", scheme, await run("prm", () => cellPaint(browser, base, scheme, "fine", "reduce", ["mid"])));
        if (CELLS.has("tween")) {
            put("tween", `${scheme}-motion`, await run("tween", () => cellTween(browser, base, scheme, "no-preference")));
            put("tween", `${scheme}-reduced`, await run("tween", () => cellTween(browser, base, scheme, "reduce")));
        }
        if (CELLS.has("drag")) put("drag", scheme, await run("drag", () => cellDrag(browser, base, scheme)));
        if (CELLS.has("rail")) {
            const ctx = await context(browser, { scheme, motion: "no-preference" });
            try {
                const page = await ctx.newPage();
                await page.goto(`${base}/?c=rail&scheme=${scheme}`);
                const ok = await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 15000 }).then(() => true, () => false);
                put("rail", scheme, ok ? await run("rail", () => cellRail(page, ctx)) : { rail: false });
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
    server.close();
}
const dir = resolve(HERE, "../../readings/hint"); // the landing's readings
mkdirSync(dir, { recursive: true });
const file = join(dir, `${opt.label}-${opt.engine}.json`);
writeFileSync(file, JSON.stringify(out, null, 1));
console.log(`wrote ${file}`);
