// The round-2 critic's browser cells, read on each target's witness page (the base and the
// cure, each built from its own tree's src).
//   node critic-r2-probe.mjs <chromium|webkit|firefox> <out.json> <label>=<origin> [...]
// M-13
//   scroll:  the pointer rests 440 px above the in-flow collapsed dock; the page scrolls the
//            dock under it (wheel, scrollTo; Reduce Motion off and on; light and dark); 1.2 s
//            later a 4 px move.
//   dsf:     the same at deviceScaleFactor 2 and 1.25, the pointer resting on a fractional point.
//   layout:  the page's own layout slides the dock under the resting pointer (a spacer above it
//            shrinks), no scroll.
//   xsite:   the pointer moves on the page, into a CROSS-SITE iframe above the dock (the page is
//            127.0.0.1, the frame localhost), on inside it, and rests; the page scrolls the
//            dock under it. The top window's capture log while the pointer is in the frame.
//   flick:   one move from elsewhere on the page onto the dock, then a rest.
//   first:   a one-step hover() on the dock as the page's first pointer action (as the sites'
//            e2e helpers open a dock after a goto), then a 3 px move.
// M-14
//   still:   the frame's largest offset from its word while the page scrolls (Reduce Motion off, on).
//   reink:   animations started and path changes on a hover, a press and a focus.
//   ldink:   a host --hm-ink written as atlas writes it (light-dark() of two relative colours,
//            through a var() chain): the stroke's and the band's computed fill and painted hue,
//            light and dark, and any page error.
// CELLS=<name,...> limits the run. One browser per run, one context per cell, each context
// and the browser closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, firefox, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { PNG } from "/Users/mkbabb/Programming/glass-ui/node_modules/pngjs/lib/png.js";

const [engineName, outPath, ...targetArgs] = process.argv.slice(2);
const engine = { chromium, firefox, webkit }[engineName];
const targets = targetArgs.map((a) => ({ label: a.slice(0, a.indexOf("=")), origin: a.slice(a.indexOf("=") + 1) }));
const VIEW = { width: 1440, height: 900 };
const CELLS = process.env.CELLS ? new Set(process.env.CELLS.split(",")) : null;
const want = (n) => !CELLS || CELLS.has(n);

async function open(browser, origin, { rm = "no-preference", dark = false, dsf = 1 } = {}) {
    const ctx = await browser.newContext({ viewport: VIEW, reducedMotion: rm, colorScheme: dark ? "dark" : "light", deviceScaleFactor: dsf });
    const page = await ctx.newPage();
    const errors = [];
    page.on("crash", () => errors.push("crash"));
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    await page.goto(`${origin}/witness/m1.html`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__m1Ready === true, null, { timeout: 30000 });
    if (dark) await page.evaluate(() => document.documentElement.classList.add("dark"));
    await page.waitForTimeout(1000);
    await page.evaluate(() => {
        const dock = document.getElementById("dock");
        const w = (window.__dockLog = { events: [], expandedAt: null });
        for (const t of ["pointerenter", "mouseenter", "pointermove"]) {
            dock.addEventListener(t, (e) =>
                w.events.push({ t, at: Math.round(performance.now()), sx: e.screenX, sy: e.screenY, mx: e.movementX, my: e.movementY }),
            );
        }
        new MutationObserver(() => {
            if (w.expandedAt === null && dock.classList.contains("expanded")) w.expandedAt = performance.now();
        }).observe(dock, { attributes: true, attributeFilter: ["class"] });
    });
    return { ctx, page, errors };
}

const isOpen = (page) => page.evaluate(() => document.getElementById("dock").classList.contains("expanded"));
const dockRect = (page) =>
    page.evaluate(() => {
        const b = document.getElementById("dock").getBoundingClientRect();
        return { left: b.left, top: b.top, width: b.width, height: b.height };
    });
const underAt = (page, x, y) =>
    page.evaluate(({ x, y }) => {
        const hit = document.elementFromPoint(x, y);
        return !!hit && document.getElementById("dock").contains(hit);
    }, { x, y });

async function afterComeUnder(page, x, y) {
    await page.waitForTimeout(1200);
    const under = await underAt(page, x, y);
    const openWithNoMove = await isOpen(page);
    const events = await page.evaluate(() => window.__dockLog.events.slice());
    const t0 = await page.evaluate(() => performance.now());
    await page.mouse.move(x + 4, y);
    await page.waitForTimeout(30);
    const at30 = await isOpen(page);
    await page.waitForTimeout(500);
    const moved = await page.evaluate((t0) => {
        const w = window.__dockLog;
        const move = w.events.find((e) => e.t === "pointermove" && e.at >= t0);
        return {
            open: document.getElementById("dock").classList.contains("expanded"),
            waitFromMoveMs: move && w.expandedAt !== null && w.expandedAt >= t0 ? Math.round(w.expandedAt - move.at) : null,
        };
    }, t0);
    return { under, openWithNoMove, events, afterMove: { at30, ...moved } };
}

async function scrollCell(browser, origin, { rm = "no-preference", dark = false, dsf = 1, how = "wheel", frac = 0 }) {
    const { ctx, page, errors } = await open(browser, origin, { rm, dark, dsf });
    try {
        const r = await dockRect(page);
        const x = Math.round(r.left + r.width / 2) + frac;
        const y = 300 + frac * 1.7;
        await page.mouse.move(x - 30, 120);
        await page.mouse.move(x, y, { steps: 5 });
        await page.waitForTimeout(250);
        const scroll = Math.round(r.top + r.height / 2 - y);
        if (how === "wheel") await page.mouse.wheel(0, scroll);
        else await page.evaluate((s) => window.scrollTo(0, s), scroll);
        return { how, rm, dark, dsf, at: [x, y], ...(await afterComeUnder(page, x, y)), errors };
    } finally {
        await ctx.close();
    }
}

async function layoutCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        const r = await dockRect(page);
        const x = Math.round(r.left + r.width / 2);
        const y = Math.round(r.top + r.height / 2) - 300;
        await page.mouse.move(x - 30, y - 60);
        await page.mouse.move(x, y, { steps: 5 });
        await page.waitForTimeout(250);
        // The spacer above the dock shrinks by 300 px: the dock slides up under the pointer.
        await page.evaluate(() => {
            const spacer = document.querySelector("main > div");
            spacer.style.height = `${spacer.getBoundingClientRect().height - 300}px`;
        });
        return { at: [x, y], ...(await afterComeUnder(page, x, y)), errors };
    } finally {
        await ctx.close();
    }
}

async function xsiteCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        const frameOrigin = origin.replace("127.0.0.1", "localhost");
        await page.evaluate((src) => {
            const f = document.createElement("iframe");
            f.id = "frame";
            f.src = src;
            f.style.cssText = "display:block;width:100%;height:600px;border:0";
            document.querySelector("main").prepend(f);
            window.__top = [];
            const tag = (n) => (n && n.nodeType === 1 ? n.localName : n === window ? "window" : String(n));
            for (const t of ["pointerover", "pointerout", "pointermove"]) {
                window.addEventListener(t, (e) => window.__top.push(`${e.type} ${tag(e.composedPath()[0])} rel=${tag(e.relatedTarget)} @${e.screenX},${e.screenY}`), true);
            }
        }, `${frameOrigin}/frame.html`);
        for (let i = 0; i < 50 && !page.frames().some((f) => f.url().includes("/frame.html")); i++) await page.waitForTimeout(100);
        await page.waitForTimeout(800);
        let oopif = null;
        if (engineName === "chromium") {
            const s = await ctx.newCDPSession(page);
            const { targetInfos } = await s.send("Target.getTargets");
            oopif = targetInfos.filter((t) => t.type === "iframe").length;
            await s.detach();
        }
        const frameLoaded = page.frames().some((f) => f.url().includes("/frame.html"));
        const x = 720;
        const y = 300;
        await page.mouse.move(x, 880);
        await page.mouse.move(x, 700, { steps: 3 }); // on the page, below the frame
        await page.evaluate(() => (window.__top.length = 0));
        await page.mouse.move(x, 420, { steps: 4 }); // into the frame
        await page.mouse.move(x - 200, y, { steps: 6 }); // on inside it, then rest
        await page.mouse.move(x, y, { steps: 6 });
        await page.waitForTimeout(300);
        const topLog = await page.evaluate(() => window.__top.slice());
        const r = await dockRect(page);
        await page.evaluate((s) => window.scrollTo(0, s), Math.round(r.top + r.height / 2 - y));
        return { oopif, frameLoaded, topLog, ...(await afterComeUnder(page, x, y)), errors };
    } finally {
        await ctx.close();
    }
}

async function flickCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
        await page.waitForTimeout(300);
        await page.mouse.move(5, 5);
        await page.mouse.move(40, 60, { steps: 3 });
        await page.waitForTimeout(200);
        const b = await page.locator("#dock").boundingBox();
        const t0 = await page.evaluate(() => performance.now());
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await page.waitForTimeout(40);
        const at40 = await isOpen(page);
        await page.waitForTimeout(400);
        const wait = await page.evaluate((t0) => {
            const w = window.__dockLog;
            const first = w.events.find((e) => e.at >= t0);
            return first && w.expandedAt !== null ? Math.round(w.expandedAt - first.at) : null;
        }, t0);
        return { at40, openAfterOneMove: await isOpen(page), waitFromEnterMs: wait, errors };
    } finally {
        await ctx.close();
    }
}

async function firstCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        await page.locator("#dock").hover();
        await page.waitForTimeout(400);
        const openAfterHover = await isOpen(page);
        const events = await page.evaluate(() => window.__dockLog.events.slice());
        const b = await page.locator("#dock").boundingBox();
        await page.mouse.move(b.x + b.width / 2 + 3, b.y + b.height / 2);
        await page.waitForTimeout(400);
        return { openAfterHover, events, openAfterMove: await isOpen(page), errors };
    } finally {
        await ctx.close();
    }
}

async function stillCell(browser, origin, rm) {
    const { ctx, page, errors } = await open(browser, origin, { rm });
    try {
        await page.evaluate(() => {
            const el = document.getElementById("hm-under");
            window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 400);
        });
        await page.waitForTimeout(800);
        await page.mouse.move(20, 20);
        await page.evaluate(() => {
            const host = document.getElementById("hm-under");
            const text = Array.from(host.childNodes).find((n) => n.nodeType === 3 && n.textContent.trim());
            const frame = host.querySelector(".hm-mark");
            const range = document.createRange();
            range.selectNodeContents(text);
            const off = () => {
                const w = range.getClientRects()[0];
                const m = frame.getBoundingClientRect();
                return { dy: m.top - w.top, dx: m.left - w.left };
            };
            const s = (window.__still = { base: off(), worst: 0, frames: 0, run: true });
            const tick = () => {
                if (!s.run) return;
                const o = off();
                s.worst = Math.max(s.worst, Math.abs(o.dy - s.base.dy), Math.abs(o.dx - s.base.dx));
                s.frames++;
                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
        for (const dir of [1, -1]) {
            for (let i = 0; i < 8; i++) {
                await page.mouse.wheel(0, 40 * dir);
                await page.waitForTimeout(30);
            }
        }
        await page.waitForTimeout(800);
        const out = await page.evaluate(() => {
            const s = window.__still;
            s.run = false;
            return { worstPx: Math.round(s.worst * 1000) / 1000, frames: s.frames };
        });
        return { rm, ...out, errors };
    } finally {
        await ctx.close();
    }
}

async function reinkCell(browser, origin, rm) {
    const { ctx, page, errors } = await open(browser, origin, { rm });
    try {
        await page.evaluate(() => {
            const el = document.getElementById("hm-under");
            window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 400);
        });
        await page.waitForTimeout(800);
        await page.mouse.move(20, 20);
        await page.evaluate(() => {
            const inMark = (a) => {
                const t = a.effect && a.effect.target;
                return !!t && !!t.closest && !!t.closest("#hm-under, #hm-link");
            };
            const seen = new Set(document.getAnimations().filter(inMark));
            const d = () => Array.from(document.querySelectorAll("#hm-under path.hm-ink, #hm-link path.hm-ink")).map((p) => p.getAttribute("d"));
            const d0 = d();
            window.__reink = () => {
                const fresh = document.getAnimations().filter((a) => inMark(a) && !seen.has(a));
                for (const a of fresh) seen.add(a);
                return { newAnimations: fresh.length, dChanged: d().some((v, i) => v !== d0[i]) };
            };
        });
        const box = await page.locator("#hm-under").boundingBox();
        const out = {};
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 5 });
        await page.waitForTimeout(40);
        out.hover = await page.evaluate(() => window.__reink());
        await page.mouse.down();
        await page.waitForTimeout(40);
        out.press = await page.evaluate(() => window.__reink());
        await page.mouse.up();
        await page.mouse.move(20, 20);
        await page.waitForTimeout(400);
        await page.focus("#link");
        await page.waitForTimeout(40);
        out.focus = await page.evaluate(() => window.__reink());
        return { rm, ...out, errors };
    } finally {
        await ctx.close();
    }
}

/** sRGB 0..255 to OKLCH. */
function oklch([r, g, b]) {
    const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    const [R, G, B] = [lin(r), lin(g), lin(b)];
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    let h = (Math.atan2(Bb, A) * 180) / Math.PI;
    if (h < 0) h += 360;
    return { L: +L.toFixed(3), C: +Math.hypot(A, Bb).toFixed(3), h: +h.toFixed(1) };
}

function inkOf(png) {
    const px = [];
    for (let i = 0; i < png.data.length; i += 4) {
        const c = [png.data[i], png.data[i + 1], png.data[i + 2]];
        px.push({ c, k: oklch(c) });
    }
    px.sort((a, b) => b.k.C - a.k.C);
    const top = px.slice(0, Math.max(1, Math.floor(px.length / 8)));
    const med = (i) => top.map((p) => p.c[i]).sort((a, b) => a - b)[Math.floor(top.length / 2)];
    const c = [med(0), med(1), med(2)];
    return { rgb: c, oklch: oklch(c) };
}

// atlas's own form (`.site-shell` in its colour tokens): a light-dark() of two relative
// colours over a route accent, handed to the mark through a var() chain.
const LD_INK =
    "light-dark(oklch(from rgb(200 30 120) min(l, 0.60) min(c, 0.17) h), oklch(from rgb(200 30 120) max(l, 0.66) min(c, 0.15) h))";

async function ldInkCell(browser, origin, dark) {
    const { ctx, page, errors } = await open(browser, origin, { dark });
    try {
        await page.evaluate((ld) => {
            const p = document.getElementById("p-ink");
            p.style.removeProperty("--hm-ink");
            p.style.setProperty("--hero-ink", ld);
            p.style.setProperty("--hm-ink", "var(--hero-ink)");
            window.scrollTo(0, p.getBoundingClientRect().top + window.scrollY - 200);
        }, LD_INK);
        await page.mouse.move(5, 5);
        await page.waitForTimeout(900);
        const computed = await page.evaluate((ld) => {
            const fill = (id) => getComputedStyle(document.querySelector(`#${id} path.hm-ink`)).fill;
            const probe = (css) => {
                const d = document.createElement("span");
                d.style.cssText = css;
                document.getElementById("p-ink").appendChild(d);
                const v = getComputedStyle(d).color;
                d.remove();
                return v;
            };
            return {
                ink: fill("hm-ink"),
                band: fill("hm-band"),
                expectInk: probe(`color: ${ld}`),
                expectBand: probe(`color: light-dark(oklch(from ${ld} 0.86 0.16 h), oklch(from ${ld} 0.44 0.16 h))`),
                plainBand: fill("hm-plainband"),
            };
        }, LD_INK);
        const painted = {};
        for (const id of ["hm-ink", "hm-band"]) {
            const b = await page.locator(`#${id} .hm-mark`).first().boundingBox();
            const clip = { x: Math.floor(b.x), y: Math.floor(b.y), width: Math.max(2, Math.ceil(b.width)), height: Math.max(2, Math.ceil(b.height)) };
            painted[id] = inkOf(PNG.sync.read(await page.screenshot({ clip })));
        }
        return { dark, computed, painted, errors };
    } finally {
        await ctx.close();
    }
}

const browser = await engine.launch({ headless: true });
const out = { engine: engineName, version: browser.version(), at: new Date().toISOString(), targets: {} };
try {
    for (const t of targets) {
        const r = (out.targets[t.label] = { origin: t.origin });
        if (want("scroll")) {
            r.scroll = [];
            for (const rm of ["no-preference", "reduce"]) for (const how of ["wheel", "script"]) r.scroll.push(await scrollCell(browser, t.origin, { rm, how }));
            r.scroll.push(await scrollCell(browser, t.origin, { dark: true, how: "wheel" }));
        }
        if (want("dsf")) {
            r.dsf = [];
            for (const dsf of [2, 1.25]) for (const how of ["wheel", "script"]) r.dsf.push(await scrollCell(browser, t.origin, { dsf, how, frac: 0.37 }));
        }
        if (want("layout")) r.layout = await layoutCell(browser, t.origin);
        if (want("xsite")) r.xsite = await xsiteCell(browser, t.origin);
        if (want("flick")) r.flick = await flickCell(browser, t.origin);
        if (want("first")) r.first = await firstCell(browser, t.origin);
        if (want("still")) {
            r.still = [];
            for (const rm of ["no-preference", "reduce"]) r.still.push(await stillCell(browser, t.origin, rm));
        }
        if (want("reink")) {
            r.reink = [];
            for (const rm of ["no-preference", "reduce"]) r.reink.push(await reinkCell(browser, t.origin, rm));
        }
        if (want("ldink")) {
            r.ldink = [];
            for (const dark of [false, true]) r.ldink.push(await ldInkCell(browser, t.origin, dark));
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log(`wrote ${outPath}`);
