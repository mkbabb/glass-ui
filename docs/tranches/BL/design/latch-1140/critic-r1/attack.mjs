// attack.mjs --dist <trees/kdist-label> --engine chromium|webkit --label <name> [--cells a,b] [--schemes light,dark]
// The critic's browser attacks on the latch (round 1). One browser a run, a context per
// cell, each closed in `finally`; the built tree is served from this process and stopped
// in `finally`. Writes readings/<label>-<engine>.json. 1280 x 800, a 56 px fixed bar.
//   pop-<v>  one 200 px unit in variant v (plain, dim, inline, alert, shift, tw): its
//            opacity and translate at rest out, then every frame of its way in from the
//            foot and of its way out again
//   hit      a unit that is out with 40 px of it showing at the foot: what the pointer
//            meets there
//   cv       units inside content-visibility: auto sections, read down the page
//   fling    40 units scrolled in 600 px jumps, then left still: each unit's state
//            against its box
//   jump     a unit that went out by the foot, jumped to 80 px down (under the bar,
//            above the 64 px line): the edge it is said to come in by
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../tools/serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const opt = { dist: "", engine: "chromium", label: "x", cells: "pop-plain,pop-dim,pop-inline,pop-alert,pop-shift,pop-tw,hit,cv,fling,jump", schemes: "light,dark" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { label: opt.label, engine: opt.engine, at: new Date().toString(), cells: {} };

const INIT = () => {
    window.__anims = [];
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (k, o) {
        const a = animate.call(this, k, o);
        if (this.dataset?.unit !== undefined) window.__anims.push({ unit: this.dataset.unit, first: JSON.stringify(Array.isArray(k) ? k[0] : k), duration: o?.duration, t: performance.now() });
        return a;
    };
    window.__writes = [];
    new MutationObserver((records) => {
        for (const r of records) {
            if (r.attributeName !== "data-latch") continue;
            const b = r.target.getBoundingClientRect();
            window.__writes.push({ unit: r.target.getAttribute("data-unit"), now: r.target.getAttribute("data-latch"), y: scrollY, top: Math.round(b.top), bottom: Math.round(b.bottom), t: performance.now() });
        }
    }).observe(document, { subtree: true, attributes: true, attributeFilter: ["data-latch"] });
};

const HELPERS = () => {
    window.__u = (i) => document.querySelector(`[data-unit="${i}"]`);
    window.__settle = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 60)))));
    window.__place = async (i, y) => {
        const el = window.__u(i);
        scrollTo({ top: el.getBoundingClientRect().top + scrollY - y, behavior: "instant" });
        await window.__settle();
        const cs = getComputedStyle(el);
        return { state: el.dataset.latch ?? null, from: el.dataset.latchFrom ?? null, opacity: cs.opacity, translate: cs.translate };
    };
    // Every frame for `ms`: the unit's state, opacity and translate, after `act` runs.
    window.__film = (i, ms, act) =>
        new Promise((done) => {
            const el = window.__u(i);
            const s = [];
            const t0 = performance.now();
            const step = () => {
                const cs = getComputedStyle(el);
                s.push({ t: Math.round(performance.now() - t0), state: el.dataset.latch, opacity: Math.round(Number(cs.opacity) * 1000) / 1000, translate: cs.translate });
                if (performance.now() - t0 < ms) requestAnimationFrame(step);
                else done(s);
            };
            requestAnimationFrame(() => {
                act();
                requestAnimationFrame(step);
            });
        });
};

async function context(browser, scheme) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, colorScheme: scheme });
    await ctx.addInitScript(INIT);
    return ctx;
}

async function open(ctx, base, query, scheme) {
    const page = await ctx.newPage();
    await page.goto(`${base}/?c=attack&${query}&scheme=${scheme}`);
    await page.waitForFunction(() => window.__latchReady === true, null, { timeout: 30000 });
    await page.evaluate(HELPERS);
    await sleep(150);
    return page;
}

async function pop(page) {
    return page.evaluate(async () => {
        const vh = innerHeight;
        const el = window.__u(0);
        await window.__place(0, vh + 40);
        await new Promise((r) => setTimeout(r, 400));
        const rest = { state: el.dataset.latch, opacity: getComputedStyle(el).opacity, translate: getComputedStyle(el).translate };
        const top = el.getBoundingClientRect().top + scrollY;
        const inLeg = await window.__film(0, 500, () => scrollTo({ top: top - (vh - 120), behavior: "instant" }));
        await new Promise((r) => setTimeout(r, 300));
        const shown = { state: el.dataset.latch, opacity: getComputedStyle(el).opacity, translate: getComputedStyle(el).translate };
        const outLeg = await window.__film(0, 500, () => scrollTo({ top: top - (vh + 40), behavior: "instant" }));
        await new Promise((r) => setTimeout(r, 300));
        const after = { state: el.dataset.latch, opacity: getComputedStyle(el).opacity };
        const flipped = inLeg.findIndex((f) => f.state === "in");
        const drops = inLeg.slice(1).map((f, i) => Math.round((inLeg[i].opacity - f.opacity) * 1000) / 1000);
        return {
            rest,
            atFlip: inLeg.slice(Math.max(0, flipped - 1), flipped + 3),
            largestDropOnTheWayIn: Math.max(0, ...drops),
            translatesOnTheWayIn: [...new Set(inLeg.map((f) => f.translate))].slice(0, 6),
            shown,
            outLegEnd: outLeg.slice(-3),
            after,
        };
    });
}

const CELLS = {
    async hit(page) {
        const vh = await page.evaluate(() => innerHeight);
        const placed = await page.evaluate((vh) => window.__place(0, vh - 40), vh);
        await page.mouse.move(400, vh - 20);
        await sleep(100);
        const read = await page.evaluate((vh) => {
            const el = window.__u(0);
            const at = document.elementFromPoint(400, vh - 20);
            return { hitIsTheUnit: !!at?.closest("[data-unit]"), hovered: el.matches(":hover"), opacity: getComputedStyle(el).opacity, state: el.dataset.latch };
        }, vh);
        return { placed, ...read };
    },
    async cv(page) {
        return page.evaluate(async () => {
            const H = document.documentElement.scrollHeight - innerHeight;
            for (;;) {
                scrollTo({ top: scrollY + 9, behavior: "instant" });
                await new Promise((r) => requestAnimationFrame(r));
                if (scrollY >= H) break;
            }
            await new Promise((r) => setTimeout(r, 300));
            const units = [...document.querySelectorAll("[data-unit]")].map((el) => {
                const u = el.dataset.unit;
                const w = window.__writes.filter((x) => x.unit === u);
                return { unit: u, writes: w.map((x) => `${x.now}@y${x.y}(top ${x.top})`), animations: window.__anims.filter((a) => a.unit === u).length };
            });
            return { units, inWithNoMotion: units.filter((u) => u.animations === 0).map((u) => u.unit) };
        });
    },
    async fling(page) {
        return page.evaluate(async () => {
            const H = document.documentElement.scrollHeight - innerHeight;
            const jumpTo = async (target, step) => {
                while (Math.abs(scrollY - target) > 1) {
                    const d = Math.sign(target - scrollY) * Math.min(step, Math.abs(target - scrollY));
                    scrollTo({ top: scrollY + d, behavior: "instant" });
                    await new Promise((r) => requestAnimationFrame(r));
                    if (scrollY <= 0 && target <= 0) break;
                    if (scrollY >= H && target >= H) break;
                }
            };
            const judge = () => {
                const vh = innerHeight;
                const bad = [];
                for (const el of document.querySelectorAll("[data-unit]")) {
                    const r = el.getBoundingClientRect();
                    const h = r.height;
                    const state = el.dataset.latch;
                    const shown = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 56));
                    const mustOut = r.bottom < 55 || r.top > vh + 1;
                    const mustIn = (r.top >= 57 && shown >= Math.min(h, vh) / 4 + 1) || (r.top < 56 && r.bottom > 56 + 64 + 1) || (r.top < 56 && r.bottom > vh);
                    if ((mustOut && state !== "out") || (mustIn && state !== "in")) bad.push({ unit: el.dataset.unit, top: Math.round(r.top), bottom: Math.round(r.bottom), state });
                }
                return bad;
            };
            const settle = () => new Promise((r) => setTimeout(r, 500));
            const rounds = [];
            for (const [target, step] of [[H, 600], [0, 600], [H / 2, 700], [H / 3, 450], [H * 0.8, 900]]) {
                await jumpTo(Math.round(target), step);
                await settle();
                rounds.push({ y: Math.round(scrollY), mismatched: judge() });
            }
            return { rounds, ok: rounds.every((r) => r.mismatched.length === 0) };
        });
    },
    async jump(page) {
        return page.evaluate(async () => {
            const vh = innerHeight;
            const el = window.__u(0);
            await window.__place(0, vh + 40);
            await new Promise((r) => setTimeout(r, 300));
            window.__anims.length = 0;
            const at = await window.__place(0, 80);
            return { at, first: window.__anims[0]?.first ?? null };
        });
    },
};

async function main() {
    const server = await serve(resolve(opt.dist));
    const base = `http://127.0.0.1:${server.address().port}`;
    const browser = await pw[opt.engine].launch({ headless: true });
    out.browser = browser.version();
    try {
        for (const cell of opt.cells.split(",")) {
            for (const scheme of opt.schemes.split(",")) {
                const ctx = await context(browser, scheme);
                try {
                    const v = cell.startsWith("pop-") ? cell.slice(4) : null;
                    const query = v ? `which=one&v=${v}` : cell === "hit" || cell === "jump" ? "which=one&v=plain" : `which=${cell}`;
                    const page = await open(ctx, base, query, scheme);
                    const r = v ? await pop(page) : await CELLS[cell](page);
                    out.cells[cell] ??= {};
                    out.cells[cell][scheme] = r;
                    console.log(cell, scheme, JSON.stringify(r).slice(0, 400));
                } catch (e) {
                    out.cells[cell] ??= {};
                    out.cells[cell][scheme] = { error: String(e).slice(0, 400) };
                    console.log(cell, scheme, "error", String(e).slice(0, 200));
                } finally {
                    await ctx.close();
                }
            }
        }
    } finally {
        await browser.close();
        server.close();
        writeFileSync(resolve(HERE, `readings/${opt.label}-${opt.engine}.json`), JSON.stringify(out, null, 1));
    }
}
main();
