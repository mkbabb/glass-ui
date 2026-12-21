// witness.mjs --dist <trees/dist-label> --engine chromium|webkit --label <name> --cells a,b
//   [--widths 1440,390] [--schemes light,dark]
// The rows-1140 lane's witness. It serves a built harness tree from this process (a plain
// static server, stopped in `finally`), opens one browser, and a context per cell, each
// closed in `finally`. Cells:
//   dip     F-13: under reduced motion a press for member 1 on the hero, the 16rem strip
//           and glass's stage. Each frame reads the strip's offset and opacity and every
//           member's ink (its share of the strip's width, times its own, its content's and
//           the strip's opacity). Holds when the strip rests on member 1 with member 1
//           active, seats once, is hidden (opacity <= 0.05) when it seats, and no member's
//           ink changes by more than two fifths within one 60 Hz frame.
//   moving  F-16: a press for member 1 on the hero, with motion allowed and reduced. Each
//           frame reads the active slide's `data-moving` (the slot's `moving`). Holds when it
//           reads "false" before the press and at rest, and, with motion allowed, "true" in
//           every frame the strip moves.
//   lift    F-17: a finger carries the hero 0.75 of the strip's width (about two thirds of a
//           pitch once the browser's touch slop is spent; `--fracs`), holds 400 ms and
//           lifts, and a 0.4 carry as the control. Chromium sends a real touch over CDP; WebKit, which
//           cannot send a moving touch, gets the touch events in the page and the strip
//           carried by script with its snap off, then a smooth scroll to the nearest member
//           for the engine's settle. Holds when the active member does not change while the
//           finger is down, and after a carry past the middle is member 1 within 100 ms of the lift.
//   card    205 and LF-27: the radii and pads on the Card page.
//   format  F-38: the text NumberField and Metric print by default.
//   toggle  LF-20: a single ToggleGroup with activation="manual": focus its first item,
//           press ArrowRight, then Enter. Holds when the arrow moves focus and leaves the
//           choice, and Enter makes it.
//   glyph   LF-35: the close glyph's width on an open Dialog and Sheet, as shipped and with
//           a host's `--ui-glyph` of 20 px. Holds when it equals the token in both.
//   coarse  G9: on the Dialog page, `--ui-scale`, the close glyph's width, and a Button's
//           height and inline padding (read, not judged: the shared touch floor sets a
//           Button's height on a touch screen). Holds when the scale is 1.25 under a touch
//           pointer and 1 under a mouse, and the glyph is 16 px times it.
//   select  G7: the list page's Select of five options and its Select of twelve, each
//           opened by a tap (a click at 1440) and read: the listbox's form (`data-form`)
//           and the gap from the trigger's foot to the listbox's top. Holds when the short
//           list opens at its trigger at both widths, and the long one is a sheet at 390
//           and at its trigger at 1440.
//   swap    the lost lift (round 2): the hero with each slide's content keyed on the slot's
//           `moving` (`swap=1`), so the node under the finger leaves the strip as the drag
//           starts. A finger carries the strip 0.75 of its width, holds 300 ms and lifts:
//           Chromium sends a real touch over CDP; WebKit gets the touch events in the page
//           on that node, the lift sent to it once it has left, and the strip carried by
//           script, as in `lift`. Then a wheel of one pitch. Holds when the strip rests on a
//           member with that member active after the lift, and again after the wheel.
import { createServer } from "node:http";
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const opt = { dist: "", engine: "chromium", label: "x", cells: "dip,moving,lift,card,format,glyph,toggle,coarse,select,swap", widths: "1440,390", schemes: "light,dark" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const DIST = resolve(opt.dist);
const CELLS = new Set(opt.cells.split(","));
const WIDTHS = opt.widths.split(",").map(Number);
const SCHEMES = opt.schemes.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".json": "application/json" };
function serve() {
    const server = createServer((req, res) => {
        const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
        let file = join(DIST, path);
        if (!file.startsWith(DIST) || !existsSync(file) || statSync(file).isDirectory()) file = join(DIST, "index.html");
        res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
        createReadStream(file).pipe(res);
    });
    return new Promise((r) => server.listen(0, "127.0.0.1", () => r(server)));
}

const HERO = "[data-testid=hero-carousel] [data-slot=carousel-content]";
const STAGE = ".carousel-stage-strip";
const PAGES = {
    hero: { q: "c=carousel-hero&content=none", strip: HERO },
    s16: { q: "c=carousel-hero&content=none&projection=none&member=16rem&gutter=1rem", strip: HERO },
    stage: { q: "c=carousel", strip: STAGE },
};

async function open(browser, v, page) {
    const context = await browser.newContext({
        viewport: { width: v.w, height: v.w <= 500 ? 844 : 900 },
        deviceScaleFactor: v.w <= 500 ? 3 : 2,
        colorScheme: v.scheme,
        reducedMotion: v.reduce ? "reduce" : "no-preference",
        hasTouch: !!v.touch || v.w <= 500,
        ...(v.w <= 500 && opt.engine === "chromium" ? { isMobile: true } : {}),
    });
    const p = await context.newPage();
    const errors = [];
    p.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    await p.goto(`${BASE}/?${page}&scheme=${v.scheme}`, { waitUntil: "load", timeout: 45000 });
    await p.waitForFunction(() => window.__animReady === true, null, { timeout: 30000 });
    return { context, page: p, errors };
}

// In-page: trace every animation frame until `ms` after the call.
const TRACE = ([sel, ms]) => {
    const strip = document.querySelector(sel);
    const kids = [...strip.children];
    const t0 = performance.now();
    const rows = [];
    window.__rows = rows;
    window.__t0 = t0;
    const sr = () => strip.getBoundingClientRect();
    const tick = () => {
        const s = sr();
        const so = Number(getComputedStyle(strip).opacity);
        const ink = kids.map((k) => {
            const r = k.getBoundingClientRect();
            const share = Math.max(0, Math.min(r.right, s.right) - Math.max(r.left, s.left)) / s.width;
            const c = k.firstElementChild;
            return +(share * Number(getComputedStyle(k).opacity) * (c ? Number(getComputedStyle(c).opacity) : 1) * so).toFixed(4);
        });
        const act = kids.findIndex((k) => k.getAttribute("data-state") === "active");
        const frame = kids[act]?.querySelector("[data-moving]");
        rows.push({ t: +(performance.now() - t0).toFixed(1), x: Math.round(strip.scrollLeft), so: +so.toFixed(4), ink, act, mv: frame ? frame.getAttribute("data-moving") : null });
        if (performance.now() - t0 < ms) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
};
const ROWS = () => window.__rows;
const NOW = () => +(performance.now() - window.__t0).toFixed(1);

async function press(page, v, pageName) {
    if (pageName === "stage") return page.locator(".carousel-stage-dots .pager-dot").nth(1).click();
    if (v.w > 900) return page.click("[data-testid=hero-next]");
    return page.locator("[data-testid=hero-dock] .pager-dot").nth(1).click();
}

// The largest change of any member's ink within one 60 Hz frame (16.7 ms).
function inkStep(rows) {
    let best = 0;
    for (let i = 0; i < rows.length; i++)
        for (let j = i + 1; j < rows.length && rows[j].t - rows[i].t <= 17.5; j++)
            for (let m = 0; m < rows[i].ink.length; m++) best = Math.max(best, Math.abs(rows[j].ink[m] - rows[i].ink[m]));
    for (let i = 1; i < rows.length; i++) if (rows[i].t - rows[i - 1].t > 17.5) for (let m = 0; m < rows[i].ink.length; m++) best = Math.max(best, Math.abs(rows[i].ink[m] - rows[i - 1].ink[m]) * (16.7 / (rows[i].t - rows[i - 1].t)));
    return +best.toFixed(3);
}

async function cellDip(browser, v, pageName) {
    const pg = PAGES[pageName];
    const { context, page, errors } = await open(browser, { ...v, reduce: true }, pg.q);
    try {
        await page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center", behavior: "instant" }), pg.strip);
        await sleep(500);
        await page.evaluate(TRACE, [pg.strip, 1200]);
        await sleep(100);
        const at = await page.evaluate(NOW);
        await press(page, v, pageName);
        await sleep(1250);
        const rows = await page.evaluate(ROWS);
        const goal = await page.evaluate((s) => { const k = [...document.querySelector(s).children]; return Math.min(k[1].offsetLeft - k[0].offsetLeft, document.querySelector(s).scrollWidth - document.querySelector(s).clientWidth); }, pg.strip);
        const after = rows.filter((r) => r.t >= at);
        const seats = after.filter((r, i) => i > 0 && r.x !== after[i - 1].x);
        const seat = seats[0];
        const before = seat ? after[after.indexOf(seat) - 1] : null;
        const last = rows.at(-1);
        const minSo = Math.min(...after.map((r) => r.so));
        const back = after.findLast((r) => r.so < 0.999);
        const r = {
            cell: "dip", page: pageName, ...v, reduce: true, errors,
            seats: seats.length, seatAt: seat ? +(seat.t - at).toFixed(1) : null,
            hiddenAtSeat: before ? Math.min(before.so, seat.so) : null, minOpacity: minSo,
            backBy: back ? +(back.t - at).toFixed(1) : null,
            inkStep: inkStep(after), rest: last.x, goal: Math.round(goal), active: last.act,
        };
        // An engine may rest a centred strip a few pixels from the members' offset
        // difference (WebKit, glass's stage, v11.3.0 too): within a tenth of it.
        r.holds = Math.abs(r.rest - r.goal) <= 0.1 * r.goal && r.active === 1 && r.seats <= 1 && r.inkStep <= 0.4 && (r.hiddenAtSeat ?? 1) <= 0.05;
        r.rows = rows;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellMoving(browser, v) {
    const pg = PAGES.hero;
    const { context, page, errors } = await open(browser, v, pg.q);
    try {
        await page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center", behavior: "instant" }), pg.strip);
        await sleep(500);
        await page.evaluate(TRACE, [pg.strip, 1500]);
        await sleep(100);
        const at = await page.evaluate(NOW);
        await press(page, v, "hero");
        await sleep(1550);
        const rows = await page.evaluate(ROWS);
        const pre = rows.filter((r) => r.t < at);
        const after = rows.filter((r) => r.t >= at);
        const travel = after.filter((r, i) => i > 0 && r.x !== after[i - 1].x);
        const last = rows.at(-1);
        const r = {
            cell: "moving", ...v, errors,
            before: [...new Set(pre.map((x) => x.mv))], atRest: last.mv,
            duringTravel: [...new Set(travel.map((x) => x.mv))], travelFrames: travel.length,
            risesAt: (() => { const f = after.find((x) => x.mv === "true"); return f ? +(f.t - at).toFixed(1) : null; })(),
            fallsAt: (() => { const k = after.findLastIndex((x) => x.mv === "true"); return k >= 0 && after[k + 1] ? +(after[k + 1].t - at).toFixed(1) : null; })(),
            rest: last.x, active: last.act,
        };
        // Under reduced motion the strip seats in one frame, and its `scrollend` can come
        // in that frame, so the rise may never paint: there the slot must read a boolean,
        // false before and after.
        // The frame the strip arrives in may already read rest, so it is not judged.
        const judged = travel.slice(0, -1).map((x) => x.mv);
        const travelled = v.reduce ? true : judged.length >= 1 && judged.every((x) => x === "true");
        r.holds = r.before.length === 1 && r.before[0] === "false" && r.atRest === "false" && travelled && r.active === 1;
        r.rows = rows;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellLift(browser, v, frac) {
    const pg = PAGES.hero;
    const { context, page, errors } = await open(browser, { ...v, touch: true }, pg.q);
    try {
        await page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center", behavior: "instant" }), pg.strip);
        await sleep(600);
        await page.evaluate(TRACE, [pg.strip, 2600]);
        await page.evaluate(() => { window.__touch = []; const n = () => +(performance.now() - window.__t0).toFixed(1); for (const t of ["touchstart", "touchend"]) window.addEventListener(t, () => window.__touch.push([t, n()]), { capture: true, passive: true }); });
        await sleep(100);
        let down, up;
        if (opt.engine === "chromium") {
            const cdp = await context.newCDPSession(page);
            const b = await page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, pg.strip);
            const y = b.y + Math.min(b.h / 2, 200);
            const touch = (type, x) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }] });
            const from = b.x + b.w * 0.85;
            const to = from - b.w * frac;
            await touch("touchStart", from);
            const t0 = Date.now();
            for (let k = 1; k <= 12; k++) {
                await touch("touchMove", from + ((to - from) * k) / 12);
                const wait = t0 + (k * 300) / 12 - Date.now();
                if (wait > 0) await sleep(wait);
            }
            await sleep(400);
            await touch("touchEnd", to);
            const ts = await page.evaluate(() => window.__touch);
            down = ts.find((x) => x[0] === "touchstart")?.[1];
            up = ts.findLast((x) => x[0] === "touchend")?.[1];
        } else {
            const syn = await page.evaluate(async ([s, frac]) => {
                const el = document.querySelector(s);
                const k = [...el.children];
                const off = (i) => k[i].offsetLeft - k[0].offsetLeft;
                const pitch = off(1);
                const now = () => +(performance.now() - window.__t0).toFixed(1);
                const frame = () => new Promise((r) => requestAnimationFrame(r));
                const wait = (ms) => new Promise((r) => setTimeout(r, ms));
                // As a browser sends them: `touches` lists the fingers down, `changedTouches` the
                // one that came down, moved or lifted, each with its identifier.
                let last = 0;
                const touch = (type, x = last) => { last = x; const f = { clientX: x, clientY: 300, identifier: 1 }; const e = new Event(type); Object.defineProperty(e, "touches", { value: type === "touchend" ? [] : [f] }); Object.defineProperty(e, "changedTouches", { value: [f] }); el.dispatchEvent(e); };
                el.style.setProperty("scroll-snap-type", "none", "important");
                touch("touchstart", 600);
                const down = now();
                const goal = Math.round(frac * pitch);
                for (let i = 1; i <= 18; i++) { const x = (goal * i) / 18; touch("touchmove", 600 - x); el.scrollLeft = x; await frame(); }
                await wait(400);
                touch("touchend");
                const up = now();
                const at = el.scrollLeft;
                let near = 0;
                for (let i = 0; i < k.length; i++) if (Math.abs(off(i) - at) < Math.abs(off(near) - at)) near = i;
                el.scrollTo({ left: off(near), behavior: "smooth" });
                await wait(900);
                el.style.removeProperty("scroll-snap-type");
                return { down, up };
            }, [pg.strip, frac]);
            down = syn.down;
            up = syn.up;
        }
        await sleep(1200);
        const rows = await page.evaluate(ROWS);
        const held = rows.filter((r) => r.t >= down && r.t < up);
        const changesHeld = held.filter((r, i) => i > 0 && r.act !== held[i - 1].act).map((r) => ({ t: r.t, act: r.act, x: r.x }));
        const after = rows.filter((r) => r.t >= up);
        const target = frac > 0.5 ? 1 : 0;
        const reach = after.find((r) => r.act === target);
        const last = rows.at(-1);
        const r = {
            cell: "lift", frac, ...v, errors, synthetic: opt.engine !== "chromium",
            down, up, changesHeld, activeAtLift: held.at(-1)?.act ?? null,
            reachMs: reach ? +(reach.t - up).toFixed(1) : null, rest: last.x, active: last.act,
        };
        r.holds = changesHeld.length === 0 && r.active === target && (target === 0 || (r.reachMs !== null && r.reachMs <= 100));
        r.rows = rows;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellCard(browser, v) {
    const { context, page, errors } = await open(browser, v, "c=rows-card");
    try {
        const read = await page.evaluate(() => {
            const px = (s) => +parseFloat(s).toFixed(2);
            const out = {};
            for (const scope of ["", "relay-"]) {
                for (const id of ["md", "sm", "room", "room-sm"]) {
                    const card = document.querySelector(`[data-testid=${scope}card-${id}]`);
                    const row = document.querySelector(`[data-testid=${scope}row-${id}]`);
                    const content = row.parentElement;
                    const cs = getComputedStyle(card);
                    out[`${scope}${id}`] = {
                        family: px(cs.getPropertyValue("--space-family")) * (cs.getPropertyValue("--space-family").includes("rem") ? 16 : 1),
                        card: px(cs.borderTopLeftRadius),
                        pad: px(getComputedStyle(content).paddingLeft),
                        rule: px(getComputedStyle(card, "::after").borderTopLeftRadius),
                        row: px(getComputedStyle(row).borderTopLeftRadius),
                    };
                }
            }
            return out;
        });
        // The ruled Card's rule sits 6 px in; concentric with the card, its corner is the
        // card's less 6. A row at the card's pad is the card's less the pad (floor 4).
        const judge = (x) => x.rule === Math.max(4, x.card - 6) && x.row === Math.max(4, x.card - x.pad);
        const r = { cell: "card", ...v, errors, read };
        r.ruleHolds = Object.fromEntries(Object.entries(read).map(([k, x]) => [k, x.rule === Math.max(4, x.card - 6)]));
        r.rowHolds = Object.fromEntries(Object.entries(read).map(([k, x]) => [k, x.row === Math.max(4, x.card - x.pad)]));
        r.roomPad = { room: read.room.pad, "room-sm": read["room-sm"].pad };
        r.holds205 = Object.values(r.ruleHolds).every(Boolean);
        r.holdsLF27 = read.room.card === 24 && read.room.pad === read.room.family && read.room.row === Math.max(4, 24 - read.room.family);
        r.holds = r.holds205 && r.holdsLF27 && Object.values(read).every(judge);
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellFormat(browser, v) {
    const { context, page, errors } = await open(browser, v, "c=rows-format");
    try {
        const read = await page.evaluate(() => {
            const out = {};
            for (const el of document.querySelectorAll("[data-testid^=field-]")) out[el.getAttribute("data-testid")] = el.querySelector("input").value;
            for (const el of document.querySelectorAll("[data-testid^=metric-]")) out[el.getAttribute("data-testid")] = el.textContent.replace(/\s+/g, " ").trim();
            return out;
        });
        const r = { cell: "format", ...v, errors, read };
        r.trailingZero = Object.entries(read).filter(([, s]) => /\d\.0(?!\d)/.test(s)).map(([k]) => k);
        r.holds = r.trailingZero.length === 0;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellGlyph(browser, v, sheet, glyph) {
    const { context, page, errors } = await open(browser, v, `c=rows-dialog${sheet ? "&sheet=1" : ""}${glyph ? `&glyph=${glyph}` : ""}`);
    try {
        await page.waitForSelector("[data-slot=dialog-close] svg", { timeout: 15000 });
        await sleep(700);
        const read = await page.evaluate(() => {
            const svg = document.querySelector("[data-slot=dialog-close] svg");
            const probe = document.createElement("div");
            probe.style.cssText = "position:absolute;inline-size:var(--ui-glyph);block-size:0";
            document.body.append(probe);
            const token = probe.getBoundingClientRect().width;
            probe.remove();
            return { svg: +svg.getBoundingClientRect().width.toFixed(2), token: +token.toFixed(2), coarse: matchMedia("(pointer: coarse)").matches };
        });
        const r = { cell: "glyph", sheet, glyph, ...v, errors, read };
        r.holds = Math.abs(read.svg - read.token) < 0.5;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellCoarse(browser, v) {
    const { context, page, errors } = await open(browser, v, "c=rows-dialog");
    try {
        await page.waitForSelector("[data-slot=dialog-close] svg", { timeout: 15000 });
        await sleep(700);
        const read = await page.evaluate(() => ({
            svg: +document.querySelector("[data-slot=dialog-close] svg").getBoundingClientRect().width.toFixed(2),
            button: +document.querySelector("[data-testid=scale-button]").getBoundingClientRect().height.toFixed(2),
            pad: getComputedStyle(document.querySelector("[data-testid=scale-button]")).paddingInlineStart,
            scale: getComputedStyle(document.documentElement).getPropertyValue("--ui-scale").trim(),
            coarse: matchMedia("(pointer: coarse)").matches,
        }));
        const r = { cell: "coarse", ...v, errors, read };
        const scale = read.coarse ? 1.25 : 1;
        r.holds = Number(read.scale) === scale && Math.abs(read.svg - 16 * scale) < 0.5;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellSelect(browser, v) {
    const { context, page, errors } = await open(browser, v, "c=rows-select");
    try {
        await page.waitForSelector("[data-testid=select-short]", { timeout: 15000 });
        await sleep(400);
        const read = {};
        for (const id of ["short", "long"]) {
            const trigger = page.locator(`[data-testid=select-${id}]`);
            if (v.w <= 500) await trigger.tap();
            else await trigger.click();
            await page.waitForSelector(`[data-testid=list-${id}][data-state=open]`, { timeout: 5000 });
            await sleep(450);
            read[id] = await page.evaluate((id) => {
                const list = document.querySelector(`[data-testid=list-${id}]`);
                const t = document.querySelector(`[data-testid=select-${id}]`).getBoundingClientRect();
                const l = list.getBoundingClientRect();
                return { form: list.getAttribute("data-form"), gap: Math.round(l.top - t.bottom), top: Math.round(l.top), width: Math.round(l.width) };
            }, id);
            await page.keyboard.press("Escape");
            await sleep(450);
        }
        const r = { cell: "select", ...v, errors, read };
        const anchored = (x) => x.form === null && Math.abs(x.gap) <= 12;
        r.holds = anchored(read.short) && (v.w <= 500 ? read.long.form === "sheet" : anchored(read.long));
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellSwap(browser, v) {
    const pg = PAGES.hero;
    const { context, page, errors } = await open(browser, { ...v, touch: true }, `${pg.q}&swap=1`);
    const state = (s) => page.evaluate((sel) => {
        const el = document.querySelector(sel);
        const k = [...el.children];
        const off = (i) => k[i].offsetLeft - k[0].offsetLeft;
        let near = 0;
        for (let i = 0; i < k.length; i++) if (Math.abs(off(i) - el.scrollLeft) < Math.abs(off(near) - el.scrollLeft)) near = i;
        return { x: Math.round(el.scrollLeft), member: near, active: k.findIndex((c) => c.getAttribute("data-state") === "active") };
    }, s);
    try {
        await page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center", behavior: "instant" }), pg.strip);
        await sleep(600);
        await page.evaluate((s) => {
            window.__swaps = 0;
            new MutationObserver((m) => { for (const r of m) window.__swaps += r.removedNodes.length; }).observe(document.querySelector(s), { childList: true, subtree: true });
        }, pg.strip);
        const b = await page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, pg.strip);
        const y = b.y + Math.min(b.h / 2, 200);
        if (opt.engine === "chromium") {
            const cdp = await context.newCDPSession(page);
            const touch = (type, x) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }] });
            const from = b.x + b.w * 0.85;
            const to = from - b.w * 0.75;
            await touch("touchStart", from);
            for (let k = 1; k <= 12; k++) { await touch("touchMove", from + ((to - from) * k) / 12); await sleep(25); }
            await sleep(300);
            await touch("touchEnd", to);
        } else {
            await page.evaluate(async (s) => {
                const el = document.querySelector(s);
                const k = [...el.children];
                const off = (i) => k[i].offsetLeft - k[0].offsetLeft;
                const frame = () => new Promise((r) => requestAnimationFrame(r));
                const wait = (ms) => new Promise((r) => setTimeout(r, ms));
                const node = k[0].querySelector("[data-testid=hero-swap]");
                let last = 0;
                const touch = (type, x = last) => { last = x; const f = { clientX: x, clientY: 300, identifier: 1 }; const e = new Event(type, { bubbles: true }); Object.defineProperty(e, "touches", { value: type === "touchend" ? [] : [f] }); Object.defineProperty(e, "changedTouches", { value: [f] }); node.dispatchEvent(e); };
                el.style.setProperty("scroll-snap-type", "none", "important");
                touch("touchstart", 600);
                const goal = Math.round(0.75 * el.clientWidth);
                for (let i = 1; i <= 12; i++) { const x = (goal * i) / 12; touch("touchmove", 600 - x); el.scrollLeft = x; await frame(); }
                await wait(300);
                window.__left = !node.isConnected;
                touch("touchend");
                let near = 0;
                for (let i = 0; i < k.length; i++) if (Math.abs(off(i) - el.scrollLeft) < Math.abs(off(near) - el.scrollLeft)) near = i;
                el.scrollTo({ left: off(near), behavior: "smooth" });
                await wait(900);
                el.style.removeProperty("scroll-snap-type");
            }, pg.strip);
        }
        await sleep(1300);
        const lifted = await state(pg.strip);
        const swaps = await page.evaluate(() => window.__swaps);
        const left = await page.evaluate(() => window.__left ?? null);
        await page.mouse.move(b.x + b.w / 2, y);
        const pitch = await page.evaluate((s) => { const k = [...document.querySelector(s).children]; return k[1].offsetLeft - k[0].offsetLeft; }, pg.strip);
        await page.mouse.wheel(Math.round(pitch), 0);
        await sleep(1300);
        const wheeled = await state(pg.strip);
        const r = { cell: "swap", ...v, errors, synthetic: opt.engine !== "chromium", swaps, left, lifted, wheeled };
        r.holds = lifted.active === lifted.member && wheeled.active === wheeled.member && wheeled.member !== lifted.member;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellToggle(browser, v) {
    const { context, page, errors } = await open(browser, v, "c=rows-toggle");
    try {
        await page.waitForSelector("[data-testid=t-day]", { timeout: 15000 });
        const read = async () => page.evaluate(() => ({ phase: document.querySelector("[data-testid=toggle-page]").getAttribute("data-phase"), focus: document.activeElement?.getAttribute("data-testid") ?? null }));
        await page.evaluate(() => document.querySelector("[data-testid=t-day]").focus());
        const before = await read();
        await page.keyboard.press("ArrowRight");
        await sleep(150);
        const arrow = await read();
        await page.keyboard.press("Enter");
        await sleep(150);
        const enter = await read();
        const r = { cell: "toggle", ...v, errors, before, arrow, enter };
        r.holds = before.phase === "day" && arrow.focus === "t-evening" && arrow.phase === "day" && enter.phase === "evening";
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

let BASE = "";
async function main() {
    const server = await serve();
    BASE = `http://127.0.0.1:${server.address().port}`;
    const browser = await pw[opt.engine].launch({ headless: true });
    const out = [];
    const run = async (name, f) => {
        try {
            out.push(await f());
        } catch (e) {
            out.push({ cell: name, error: String(e).slice(0, 300) });
        }
        const r = out.at(-1);
        const { rows, read, ...brief } = r;
        console.log(JSON.stringify(brief));
    };
    try {
        for (const scheme of SCHEMES)
            for (const w of WIDTHS) {
                const v = { scheme, w };
                if (CELLS.has("dip")) for (const pg of ["hero", "s16", "stage"]) await run("dip", () => cellDip(browser, v, pg));
                if (CELLS.has("moving")) for (const reduce of [false, true]) await run("moving", () => cellMoving(browser, { ...v, reduce }));
                if (CELLS.has("lift")) for (const reduce of [false, true]) for (const frac of (opt.fracs ?? "0.75,0.4").split(",").map(Number)) await run("lift", () => cellLift(browser, { ...v, reduce }, frac));
                if (CELLS.has("card")) await run("card", () => cellCard(browser, v));
                if (CELLS.has("format")) await run("format", () => cellFormat(browser, v));
                if (CELLS.has("toggle")) await run("toggle", () => cellToggle(browser, v));
                if (CELLS.has("select")) await run("select", () => cellSelect(browser, v));
                if (CELLS.has("coarse")) await run("coarse", () => cellCoarse(browser, v));
                if (CELLS.has("swap")) for (const reduce of [false, true]) await run("swap", () => cellSwap(browser, { ...v, reduce }));
                if (CELLS.has("glyph")) for (const sheet of [false, true]) for (const glyph of [null, "20px"]) await run("glyph", () => cellGlyph(browser, v, sheet, glyph));
            }
    } finally {
        await browser.close().catch(() => {});
        server.close();
    }
    const dir = resolve(HERE, "../../readings/rows-head"); // the landing's readings
    mkdirSync(dir, { recursive: true });
    const file = join(dir, `${opt.label}.${opt.engine}.json`);
    writeFileSync(file, JSON.stringify({ engine: opt.engine, version: (await (async () => "")()), label: opt.label, dist: DIST, cells: opt.cells, out }, null, 1));
    const held = out.filter((r) => r.holds).length;
    console.log(`${opt.label} ${opt.engine}: ${held} of ${out.length} hold -> ${file}`);
}
main().catch((e) => {
    console.error(e);
    process.exit(1);
});
