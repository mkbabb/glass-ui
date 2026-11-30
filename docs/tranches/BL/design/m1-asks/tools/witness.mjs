// The asks' browser witness: M-13 (the dock's hover intent counts from the first move)
// and M-14 (HandMark holds still and reads --hm-ink), read on each target (the base and
// the cure, each served by its own tree's vite dev server). One browser per run, one
// context per cell, every context and the browser closed in finally.
//
//   node witness.mjs <chromium|webkit> <out.json> <label>=<origin> [<label>=<origin> ...]
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { PNG } from "/Users/mkbabb/Programming/glass-ui/node_modules/pngjs/lib/png.js";

const [engineName, outPath, ...targetArgs] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const targets = targetArgs.map((a) => {
    const i = a.indexOf("=");
    return { label: a.slice(0, i), origin: a.slice(i + 1) };
});

const VIEW = { width: 1440, height: 900 };

async function open(browser, origin, { rm = "no-preference", dark = false } = {}) {
    const ctx = await browser.newContext({ viewport: VIEW, reducedMotion: rm, colorScheme: dark ? "dark" : "light" });
    const page = await ctx.newPage();
    const crashes = [];
    page.on("crash", () => crashes.push("crash"));
    page.on("pageerror", (e) => crashes.push(`pageerror: ${e.message}`));
    await page.goto(`${origin}/witness/m1.html`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__m1Ready === true, null, { timeout: 30000 });
    if (dark) await page.evaluate(() => document.documentElement.classList.add("dark"));
    await page.waitForTimeout(1200);
    return { ctx, page, crashes };
}

/** Install the dock's event log and the time its root first reads "expanded". */
async function watchDock(page) {
    await page.evaluate(() => {
        const dock = document.getElementById("dock");
        const w = (window.__dockLog = { events: [], expandedAt: null });
        for (const t of ["pointerenter", "mouseenter", "pointermove"]) {
            dock.addEventListener(t, (e) =>
                w.events.push({ t, at: performance.now(), sx: e.screenX, sy: e.screenY, mx: e.movementX, my: e.movementY, pt: e.pointerType }),
            );
        }
        new MutationObserver(() => {
            if (w.expandedAt === null && dock.classList.contains("expanded")) w.expandedAt = performance.now();
        }).observe(dock, { attributes: true, attributeFilter: ["class"] });
    });
}

async function dockCell(browser, origin, rm, how) {
    const { ctx, page, crashes } = await open(browser, origin, { rm });
    try {
        await watchDock(page);
        const r = await page.evaluate(() => {
            const b = document.getElementById("dock").getBoundingClientRect();
            return { left: b.left, top: b.top, width: b.width, height: b.height };
        });
        const x = Math.round(r.left + r.width / 2);
        const y = 300;
        const scroll = Math.round(r.top + r.height / 2 - y);
        await page.mouse.move(x, 120);
        await page.mouse.move(x, y, { steps: 4 });
        await page.waitForTimeout(250);
        const before = await page.evaluate(() => document.getElementById("dock").classList.contains("expanded"));
        if (how === "wheel") await page.mouse.wheel(0, scroll);
        else await page.evaluate((s) => window.scrollTo(0, s), scroll);
        await page.waitForTimeout(1200);
        const still = await page.evaluate(
            ({ x, y }) => {
                const dock = document.getElementById("dock");
                const hit = document.elementFromPoint(x, y);
                return {
                    scrollY: window.scrollY,
                    underPointer: !!hit && dock.contains(hit),
                    expanded: dock.classList.contains("expanded"),
                    events: window.__dockLog.events.slice(),
                };
            },
            { x, y },
        );
        // Then the reader moves: 4 px, one step.
        const t0 = await page.evaluate(() => performance.now());
        await page.mouse.move(x + 4, y);
        await page.waitForTimeout(30);
        const at30 = await page.evaluate(() => document.getElementById("dock").classList.contains("expanded"));
        await page.waitForTimeout(500);
        const moved = await page.evaluate((t0) => {
            const w = window.__dockLog;
            const move = w.events.find((e) => e.t === "pointermove" && e.at >= t0);
            return {
                expanded: document.getElementById("dock").classList.contains("expanded"),
                moveAt: move ? move.at : null,
                expandedAt: w.expandedAt,
                waitFromMoveMs: move && w.expandedAt !== null ? Math.round(w.expandedAt - move.at) : null,
                events: w.events.filter((e) => e.at >= t0),
            };
        }, t0);
        return { how, rm, before, still, at30, moved, crashes };
    } finally {
        await ctx.close();
    }
}

/** A site's e2e hover: one move from outside onto the dock's centre. */
async function hoverCell(browser, origin) {
    const { ctx, page, crashes } = await open(browser, origin);
    try {
        await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
        await page.waitForTimeout(300);
        await watchDock(page);
        await page.mouse.move(5, 5);
        await page.hover("#dock");
        await page.waitForTimeout(500);
        const out = await page.evaluate(() => ({
            expanded: document.getElementById("dock").classList.contains("expanded"),
            events: window.__dockLog.events.slice(),
        }));
        return { ...out, crashes };
    } finally {
        await ctx.close();
    }
}

/** The same hover as a page's first pointer action, with no move before it. */
async function hoverFirstCell(browser, origin) {
    const { ctx, page, crashes } = await open(browser, origin);
    try {
        await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
        await page.waitForTimeout(300);
        await watchDock(page);
        await page.hover("#dock");
        await page.waitForTimeout(500);
        const first = await page.evaluate(() => document.getElementById("dock").classList.contains("expanded"));
        const box = await page.locator("#dock").boundingBox();
        await page.mouse.move(box.x + box.width / 2 + 3, box.y + box.height / 2);
        await page.waitForTimeout(500);
        const out = await page.evaluate(() => ({
            expanded: document.getElementById("dock").classList.contains("expanded"),
            events: window.__dockLog.events.slice(),
        }));
        return { openAfterHover: first, openAfterNextMove: out.expanded, events: out.events, crashes };
    } finally {
        await ctx.close();
    }
}

async function stillCell(browser, origin, rm) {
    const { ctx, page, crashes } = await open(browser, origin, { rm });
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
            const s = (window.__still = { base: off(), worst: 0, frames: 0, settling: false, run: true });
            const tick = () => {
                if (!s.run) return;
                const o = off();
                s.worst = Math.max(s.worst, Math.abs(o.dy - s.base.dy), Math.abs(o.dx - s.base.dx));
                s.frames++;
                if (frame.classList.contains("hm-mark--settling")) s.settling = true;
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
            return { worstPx: Math.round(s.worst * 1000) / 1000, frames: s.frames, settlingSeen: s.settling, scrollY: window.scrollY };
        });
        return { rm, ...out, crashes };
    } finally {
        await ctx.close();
    }
}

async function reinkCell(browser, origin, rm) {
    const { ctx, page, crashes } = await open(browser, origin, { rm });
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
            window.__reink = {
                d0: d(),
                read: () => {
                    const fresh = document.getAnimations().filter((a) => inMark(a) && !seen.has(a));
                    for (const a of fresh) seen.add(a);
                    const dNow = d();
                    return { newAnimations: fresh.length, dChanged: dNow.some((v, i) => v !== window.__reink.d0[i]) };
                },
            };
        });
        const box = await page.locator("#hm-under").boundingBox();
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const out = {};
        await page.mouse.move(cx, cy, { steps: 5 });
        await page.waitForTimeout(40);
        out.hover = await page.evaluate(() => window.__reink.read());
        await page.mouse.down();
        await page.waitForTimeout(40);
        out.press = await page.evaluate(() => window.__reink.read());
        await page.mouse.up();
        await page.mouse.move(20, 20);
        await page.waitForTimeout(400);
        await page.focus("#link");
        await page.waitForTimeout(40);
        out.focus = await page.evaluate(() => window.__reink.read());
        return { rm, ...out, crashes };
    } finally {
        await ctx.close();
    }
}

/** sRGB 0..255 to OKLCH (L 0..1, C, h in degrees). */
function oklch([r, g, b]) {
    const lin = (c) => {
        c /= 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    const [R, G, B] = [lin(r), lin(g), lin(b)];
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    const C = Math.hypot(A, Bb);
    let h = (Math.atan2(Bb, A) * 180) / Math.PI;
    if (h < 0) h += 360;
    return { L: +L.toFixed(3), C: +C.toFixed(3), h: +h.toFixed(1) };
}

/** The most saturated quartile of a clip's pixels: the ink, not the paper or the glyphs. */
function inkOf(png) {
    const px = [];
    for (let i = 0; i < png.data.length; i += 4) {
        const c = [png.data[i], png.data[i + 1], png.data[i + 2]];
        const k = oklch(c);
        px.push({ c, k });
    }
    px.sort((a, b) => b.k.C - a.k.C);
    const top = px.slice(0, Math.max(1, Math.floor(px.length / 8)));
    const med = (i) => top.map((p) => p.c[i]).sort((a, b) => a - b)[Math.floor(top.length / 2)];
    const c = [med(0), med(1), med(2)];
    return { rgb: c, oklch: oklch(c) };
}

async function inkCell(browser, origin, dark) {
    const { ctx, page, crashes } = await open(browser, origin, { dark });
    try {
        await page.evaluate(() => {
            const el = document.getElementById("p-ink");
            window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 200);
        });
        await page.mouse.move(5, 5);
        await page.waitForTimeout(900);
        const computed = await page.evaluate(() => {
            const fill = (id) => getComputedStyle(document.querySelector(`#${id} path.hm-ink`)).fill;
            const probe = (host, css) => {
                const d = document.createElement("span");
                d.style.cssText = css;
                document.getElementById(host).appendChild(d);
                const v = getComputedStyle(d).color;
                d.remove();
                return v;
            };
            const band = (src) =>
                `color: light-dark(oklch(from ${src} 0.86 0.16 h), oklch(from ${src} 0.44 0.16 h))`;
            return {
                ink: fill("hm-ink"),
                band: fill("hm-band"),
                mix: fill("hm-mix"),
                mixband: fill("hm-mixband"),
                plain: fill("hm-plain"),
                plainband: fill("hm-plainband"),
                expect: {
                    hostInk: probe("p-ink", "color: rgb(200, 30, 120)"),
                    hostBand: probe("p-ink", band("rgb(200, 30, 120)")),
                    primary: probe("p-plain", "color: var(--primary)"),
                    primaryBand: probe("p-plain", band("var(--primary)")),
                },
            };
        });
        const painted = {};
        for (const id of ["hm-ink", "hm-band", "hm-plain", "hm-plainband"]) {
            const b = await page.locator(`#${id} .hm-mark`).first().boundingBox();
            const clip = { x: Math.floor(b.x), y: Math.floor(b.y), width: Math.max(2, Math.ceil(b.width)), height: Math.max(2, Math.ceil(b.height)) };
            const buf = await page.screenshot({ clip });
            painted[id] = inkOf(PNG.sync.read(buf));
        }
        return { dark, computed, painted, expectOklch: { hostInk: oklch([200, 30, 120]) }, crashes };
    } finally {
        await ctx.close();
    }
}

const browser = await engine.launch({ headless: true });
const out = { engine: engineName, version: browser.version(), at: new Date().toISOString(), targets: {} };
try {
    for (const t of targets) {
        const r = (out.targets[t.label] = { origin: t.origin });
        r.dock = [];
        for (const rm of ["no-preference", "reduce"]) {
            for (const how of ["wheel", "script"]) r.dock.push(await dockCell(browser, t.origin, rm, how));
        }
        r.hover = await hoverCell(browser, t.origin);
        r.hoverFirst = await hoverFirstCell(browser, t.origin);
        r.still = [];
        for (const rm of ["no-preference", "reduce"]) r.still.push(await stillCell(browser, t.origin, rm));
        r.reink = [];
        for (const rm of ["no-preference", "reduce"]) r.reink.push(await reinkCell(browser, t.origin, rm));
        r.ink = [];
        for (const dark of [false, true]) r.ink.push(await inkCell(browser, t.origin, dark));
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log(`wrote ${outPath}`);
