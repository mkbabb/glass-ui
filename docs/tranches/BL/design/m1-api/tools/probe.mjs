// probe.mjs <engine> <out.json> <labels> <cells> [scheme]: the API lane's witness reads.
// The page is tools/w, built into trees/r1/w-<label> (tools/build.sh) and served from it by a route on a
// fake host, so no server runs. Each cell opens a fresh context per label, runs its steps and returns a
// record. One browser per run; each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = join(HERE, "../trees/r1");
const [engine = "chromium", outPath, labelArg = "base,cure", cellArg = "card", scheme = "light"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { width: 1440, height: 900 };
const dark = scheme === "dark" ? "&scheme=dark" : "";

function route(ctx, label) {
    const dist = join(TREE, `w-${label}`);
    return ctx.route(`http://${label}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

async function load(page, label, qs) {
    await page.goto(`http://${label}.test/w/?${qs}${dark}`, { timeout: 15000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 15000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
}

/* One page in its own context; the page and the context closed in finally. */
async function withPage(ctxFor, opts, fn) {
    const ctx = await ctxFor({ viewport: DESK, ...opts });
    const page = await ctx.newPage();
    try {
        return await fn(page);
    } finally {
        await page.close();
        await ctx.close();
    }
}

const COLOR_JS = `
window.__parse = (c) => {
    const m = c.match(/color\\(srgb ([\\d.e-]+) ([\\d.e-]+) ([\\d.e-]+)(?: \\/ ([\\d.e-]+))?\\)/);
    if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    const k = c.match(/oklab\\(([\\d.e-]+) ([\\d.e-]+) ([\\d.e-]+)(?: \\/ ([\\d.e-]+))?\\)/);
    if (k) {
        const L = +k[1], A = +k[2], B = +k[3];
        const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
        const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
        const enc = (x) => Math.min(1, Math.max(0, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
        return lin.map(enc).concat(k[4] === undefined ? 1 : +k[4]);
    }
    const n = c.match(/rgba?\\(([\\d.]+),? ([\\d.]+),? ([\\d.]+)(?:,? \\/? ?([\\d.]+))?\\)/);
    if (n) return [n[1] / 255, n[2] / 255, n[3] / 255, n[4] === undefined ? 1 : +n[4]];
    return null;
};
window.__over = (top, under) => { const a = top[3]; return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat(1); };
window.__lum = (c) => { const f = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
window.__cr = (a, b) => { const x = window.__lum(a), y = window.__lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
`;

const CELLS = {
    /* M-17 and T-29: the floating Card's corner beside a plain one; the title's size and its token. */
    async card(ctxFor, label) {
        return withPage(ctxFor, {}, async (page) => {
            await load(page, label, "c=card");
            return page.evaluate(() => {
                const cs = (s) => getComputedStyle(document.querySelector(s));
                return {
                    floatingCorner: cs('[data-w="floating"]').borderTopLeftRadius,
                    plainCorner: cs('[data-w="plain"]').borderTopLeftRadius,
                    floatingClip: cs('[data-w="floating"]').overflow,
                    tokenOnRoot: getComputedStyle(document.documentElement).getPropertyValue("--type-card-title").trim(),
                    plainTitle: cs('[data-w-title="plain"]').fontSize,
                    sizedTitle: cs('[data-w-title="sized"]').fontSize,
                };
            });
        });
    },
    /* M-18 and T-30: the hint's gap from the inline end at collisionPadding 40; a hint against a point. */
    async tip(ctxFor, label) {
        const out = {};
        out.pad40 = await withPage(ctxFor, {}, async (page) => {
            await load(page, label, "c=tip&mode=pad&pad=40");
            await page.evaluate(() => window.__m.open());
            await sleep(600);
            return page.evaluate(() => {
                const el = document.querySelector("[data-w-tip]") ?? document.querySelector('[data-slot="tooltip-content"]');
                if (!el) return { shown: false };
                const r = el.getBoundingClientRect();
                return { shown: true, endGap: +(innerWidth - r.right).toFixed(1), width: +r.width.toFixed(1) };
            });
        });
        out.reference = await withPage(ctxFor, {}, async (page) => {
            await load(page, label, "c=tip&mode=ref");
            await page.evaluate(() => window.__m.open());
            await sleep(600);
            return page.evaluate(() => {
                const el = document.querySelector("[data-w-tip]") ?? document.querySelector('[data-slot="tooltip-content"]');
                if (!el) return { shown: false };
                const r = el.getBoundingClientRect();
                return { shown: true, centreX: +((r.left + r.right) / 2).toFixed(1), bottom: +r.bottom.toFixed(1), text: el.textContent.trim() };
            });
        });
        return out;
    },
    /* M-20: the scrim's fill alpha per weight, on a Dialog, a Sheet and a CommandDialog. */
    async scrim(ctxFor, label) {
        const out = {};
        for (const kind of ["dialog", "bottom", "cmd"]) {
            for (const w of ["subtle", "default", "strong"]) {
                out[`${kind}-${w}`] = await withPage(ctxFor, {}, async (page) => {
                    await page.addInitScript(COLOR_JS);
                    await load(page, label, `c=dlg&kind=${kind}&scrim=${w}`);
                    await sleep(700);
                    return page.evaluate(() => {
                        const el = [...document.querySelectorAll(".z-overlay")].find((e) => e.classList.contains("inset-0"));
                        if (!el) return null;
                        const c = window.__parse(getComputedStyle(el).backgroundColor);
                        return c ? +c[3].toFixed(3) : getComputedStyle(el).backgroundColor;
                    });
                });
            }
        }
        return out;
    },
    /* M-19: the close chip's seat on each surface (centre from the corner, share outside the plate, the hit),
       and a surface named by ariaLabel. */
    async close(ctxFor, label) {
        const out = {};
        for (const kind of ["dialog", "scroll", "bottom", "top", "left", "right", "detent"]) {
            out[kind] = await withPage(ctxFor, {}, async (page) => {
                await load(page, label, `c=dlg&kind=${kind}`);
                await sleep(900);
                return page.evaluate((kind) => {
                    const chip = document.querySelector('[data-slot="dialog-close"]');
                    const plate = document.querySelector('[data-slot="dialog-content"], [data-slot="sheet-content"]');
                    if (!chip || !plate) return { chip: !!chip, plate: !!plate };
                    const c = chip.getBoundingClientRect();
                    const p = plate.getBoundingClientRect();
                    // The share of the chip's disc outside the plate's rounded box, by sampling.
                    const ps = getComputedStyle(plate);
                    const rad = { tl: parseFloat(ps.borderTopLeftRadius) || 0, tr: parseFloat(ps.borderTopRightRadius) || 0, bl: parseFloat(ps.borderBottomLeftRadius) || 0, br: parseFloat(ps.borderBottomRightRadius) || 0 };
                    const inPlate = (x, y) => {
                        if (x < p.left || x > p.right || y < p.top || y > p.bottom) return false;
                        const corner = (R, ox, oy) => (x - ox) ** 2 + (y - oy) ** 2 <= R * R;
                        if (x < p.left + rad.tl && y < p.top + rad.tl) return corner(rad.tl, p.left + rad.tl, p.top + rad.tl);
                        if (x > p.right - rad.tr && y < p.top + rad.tr) return corner(rad.tr, p.right - rad.tr, p.top + rad.tr);
                        if (x < p.left + rad.bl && y > p.bottom - rad.bl) return corner(rad.bl, p.left + rad.bl, p.bottom - rad.bl);
                        if (x > p.right - rad.br && y > p.bottom - rad.br) return corner(rad.br, p.right - rad.br, p.bottom - rad.br);
                        return true;
                    };
                    let all = 0, out = 0;
                    const cr = c.width / 2, ccx = (c.left + c.right) / 2, ccy = (c.top + c.bottom) / 2;
                    for (let x = c.left; x <= c.right; x += 0.25) for (let y = c.top; y <= c.bottom; y += 0.25) {
                        if ((x - ccx) ** 2 + (y - ccy) ** 2 > cr * cr) continue;
                        all++; if (!inPlate(x, y)) out++;
                    }
                    const cx = (c.left + c.right) / 2, cy = (c.top + c.bottom) / 2;
                    const hit = (x, y) => { const e = document.elementFromPoint(x, y); return !!e && (e === chip || chip.contains(e)); };
                    // A point on the chip outside the plate when there is one, else its centre.
                    const outside = [[c.left + 2, cy], [cx, c.top + 2], [c.right - 2, cy], [cx, c.bottom - 2]].find(([x, y]) => x < p.left || x > p.right || y < p.top || y > p.bottom);
                    return {
                        size: +c.width.toFixed(1),
                        fromStart: +(cx - p.left).toFixed(1),
                        fromEnd: +(p.right - cx).toFixed(1),
                        fromTop: +(cy - p.top).toFixed(1),
                        fromBottom: +(p.bottom - cy).toFixed(1),
                        outsideShare: +(out / all).toFixed(2),
                        plateCorner: ps.borderTopLeftRadius,
                        hitCentre: hit(cx, cy),
                        hitOutside: outside ? hit(outside[0], outside[1]) : null,
                        whole: c.left >= 0 && c.top >= 0 && c.right <= innerWidth && c.bottom <= innerHeight,
                        first: document.activeElement === chip || [...plate.querySelectorAll("button, [href], input, [tabindex]:not([tabindex='-1'])")][0] === chip,
                    };
                }, kind);
            });
        }
        for (const kind of ["dialog", "right"]) {
            out[`label-${kind}`] = await withPage(ctxFor, {}, async (page) => {
                await load(page, label, `c=dlg&kind=${kind}&label=1`);
                await sleep(700);
                const named = await page.getByRole("dialog", { name: "Layers" }).count();
                const by = await page.evaluate(() => {
                    const d = document.querySelector('[role="dialog"]');
                    const id = d?.getAttribute("aria-labelledby");
                    const t = id ? document.getElementById(id) : null;
                    return { labelledby: id ?? null, title: t?.textContent?.trim() ?? null, titleShown: t ? t.getBoundingClientRect().width > 1 : null, ariaLabelAttr: d?.getAttribute("aria-label") ?? null };
                });
                return { named, ...by };
            });
        }
        return out;
    },
    /* M-21: FourierField with WebGPU taken away: its attribute and its event. */
    async fourier(ctxFor, label) {
        return withPage(ctxFor, {}, async (page) => {
            await page.addInitScript(() => {
                Object.defineProperty(Navigator.prototype, "gpu", { configurable: true, get: () => undefined });
            });
            await load(page, label, "c=fourier");
            await sleep(1500);
            return page.evaluate(() => {
                const host = document.querySelector(".fourier-field");
                const ev = window.__events ?? [];
                return { gpu: !!navigator.gpu, unpainted: host?.hasAttribute("data-unpainted") ?? null, events: ev.length, phase: ev[0]?.phase ?? null, error: ev[0] ? String(ev[0].error ?? "").slice(0, 60) : null };
            });
        });
    },
    /* M-23: a press on the reserve's clear margin over a page button; a press on the dock. */
    async reserve(ctxFor, label) {
        const out = {};
        for (const name of ["dock-reserve", "reserve"]) {
            out[name] = await withPage(ctxFor, {}, async (page) => {
                await load(page, label, `c=reserve&name=${name}`);
                const b = await page.locator("[data-w-under]").boundingBox();
                const d = await page.locator("[data-w-dock]").boundingBox();
                await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
                await page.mouse.click(d.x + d.width / 2, d.y + d.height / 2);
                return page.evaluate(() => window.__m.clicks());
            });
        }
        return out;
    },
    /* O-336: the count's text and its contrast over what is under it. */
    async pager(ctxFor, label) {
        return withPage(ctxFor, {}, async (page) => {
            await page.addInitScript(COLOR_JS);
            await load(page, label, "c=pager");
            await sleep(300);
            return page.evaluate(() => {
                const el = document.querySelector('[data-slot="pager-count"]');
                if (!el) return { count: null };
                const ink = window.__parse(getComputedStyle(el).color);
                // Composite the backgrounds from the page up to the count.
                const chain = [];
                for (let e = el; e; e = e.parentElement) chain.push(e);
                let under = [1, 1, 1, 1];
                for (const e of chain.reverse()) {
                    const bg = window.__parse(getComputedStyle(e).backgroundColor);
                    if (bg && bg[3] > 0) under = window.__over(bg, under);
                }
                const inkOn = window.__over(ink, under);
                const r = el.getBoundingClientRect();
                const rail = document.querySelector(".pager-track")?.getBoundingClientRect();
                return {
                    count: el.textContent.trim(),
                    ink: getComputedStyle(el).color,
                    contrast: +window.__cr(inkOn, under).toFixed(2),
                    afterRail: rail ? r.left >= rail.right - 0.5 : null,
                    ariaHidden: el.getAttribute("aria-hidden"),
                };
            });
        });
    },
    /* T-31: a ring wrapped directly, mid-leave: is it still drawn, and how far has its mass drawn home. */
    async ring(ctxFor, label) {
        const out = {};
        for (const reduced of [false, true]) {
            out[reduced ? "reduced" : "motion"] = await withPage(ctxFor, { reducedMotion: reduced ? "reduce" : "no-preference" }, async (page) => {
                await load(page, label, "c=ring");
                await sleep(400);
                const dur = await page.evaluate(() => getComputedStyle(document.querySelector(".glass-dot-ring")).getPropertyValue("--spring-dock-exit-duration").trim());
                const at0 = await page.evaluate(() => getComputedStyle(document.querySelector(".glass-dot-ring")).getPropertyValue("--dot-ring-extent").trim());
                await page.evaluate(() => window.__m.hide());
                const samples = [];
                const t0 = Date.now();
                for (let i = 0; i < 8; i++) {
                    await sleep(25);
                    samples.push(await page.evaluate((t) => {
                        const r = document.querySelector(".glass-dot-ring");
                        return r ? `${Date.now() - t}ms:${getComputedStyle(r).getPropertyValue("--dot-ring-extent").trim()}/${(+getComputedStyle(r).opacity).toFixed(2)}` : `${Date.now() - t}ms:gone`;
                    }, t0));
                }
                return { exitDuration: dur, extentAtRest: at0, samples };
            });
        }
        return out;
    },
    /* G-CH-1 and G-CH-2: what a query shows in drawn order, the marks, the keys, and the motion. */
    async cmd(ctxFor, label) {
        const out = {};
        const drawn = (page) =>
            page.evaluate(() =>
                [...document.querySelectorAll('[data-slot="command-item"]')]
                    .filter((e) => getComputedStyle(e).display !== "none" && e.getAttribute("aria-hidden") !== "true")
                    .map((e) => ({ t: e.textContent.trim(), y: e.getBoundingClientRect().top }))
                    .sort((a, b) => a.y - b.y)
                    .map((e) => e.t),
            );
        out.queries = await withPage(ctxFor, {}, async (page) => {
            await load(page, label, "c=cmd");
            const input = page.locator('input[aria-label="Search places"]');
            const res = {};
            for (const q of ["wcpss", "wake", "dps", "zzzz"]) {
                await input.fill(q);
                await sleep(700);
                res[q] = {
                    rows: await drawn(page),
                    empty: await page.evaluate(() => { const e = document.querySelector('[data-slot="command-empty"]'); return !!e && getComputedStyle(e).display !== "none" && e.getBoundingClientRect().height > 0; }),
                    marks: await page.evaluate(() => (globalThis.CSS?.highlights?.get("glass-command-match")?.size ?? null)),
                };
            }
            await input.fill("wake");
            await sleep(700);
            const first = await page.evaluate(() => document.getElementById(document.querySelector('input[aria-label="Search places"]').getAttribute("aria-activedescendant") ?? "")?.textContent.trim() ?? null);
            await page.keyboard.press("ArrowDown");
            await sleep(100);
            const next = await page.evaluate(() => document.getElementById(document.querySelector('input[aria-label="Search places"]').getAttribute("aria-activedescendant") ?? "")?.textContent.trim() ?? null);
            res.keys = { first, afterArrowDown: next };
            return res;
        });
        for (const reduced of [false, true]) {
            out[reduced ? "motionReduced" : "motion"] = await withPage(ctxFor, { reducedMotion: reduced ? "reduce" : "no-preference" }, async (page) => {
                await load(page, label, "c=cmd");
                const input = page.locator('input[aria-label="Search places"]');
                await input.fill("wake");
                await sleep(60);
                const group = await page.evaluate(() => {
                    const g = [...document.querySelectorAll('[data-slot="command-group"]')].find((e) => e.textContent.includes("Terms"));
                    return g ? { position: getComputedStyle(g).position, fading: g.getAnimations().some((a) => (a.effect?.getKeyframes?.() ?? []).some((f) => "opacity" in f)) } : null;
                });
                const mid = await page.evaluate(() => {
                    const rows = [...document.querySelectorAll('[data-slot="command-item"]')];
                    const kinds = { travel: 0, fade: 0, leaving: 0 };
                    for (const r of rows) {
                        if (r.getAttribute("aria-hidden") === "true" && getComputedStyle(r).display !== "none") kinds.leaving++;
                        for (const a of r.getAnimations()) {
                            const k = a.effect?.getKeyframes?.() ?? [];
                            if (k.some((f) => "translate" in f)) kinds.travel++;
                            else if (k.some((f) => "opacity" in f)) kinds.fade++;
                        }
                    }
                    const list = document.querySelector('[data-slot="command-list"]');
                    kinds.listEases = list ? list.getAnimations().length : null;
                    return kinds;
                });
                // The list's height from here until it rests: each step, and the last.
                const heights = [];
                for (let i = 0; i < 14; i++) {
                    heights.push(await page.evaluate(() => +document.querySelector('[data-slot="command-list"]').getBoundingClientRect().height.toFixed(1)));
                    await sleep(30);
                }
                await sleep(400);
                const rest = await page.evaluate(() => +document.querySelector('[data-slot="command-list"]').getBoundingClientRect().height.toFixed(1));
                const steps = heights.concat(rest).slice(1).map((h, i) => +(h - heights.concat(rest)[i]).toFixed(1));
                const settled = await drawn(page);
                const left = await page.evaluate(() => [...document.querySelectorAll('[data-slot="command-item"]')].filter((e) => e.getAttribute("aria-hidden") === "true").length);
                return { mid, group, heights: heights.concat(rest), largestStep: Math.max(...steps.map(Math.abs)), lastStep: steps[steps.length - 1], settled, stillLeaving: left };
            });
        }
        return out;
    },
};

let browser = await pw[engine].launch({ headless: true });
const result = { engine, scheme, version: browser.version(), started: new Date().toISOString(), cells: {} };
try {
    for (const id of cellArg.split(",")) {
        result.cells[id] = {};
        for (const label of labelArg.split(",")) {
            const ctxFor = async (opts) => {
                const ctx = await browser.newContext({ deviceScaleFactor: 1, ...opts });
                await route(ctx, label);
                return ctx;
            };
            try {
                result.cells[id][label] = await CELLS[id](ctxFor, label);
            } catch (e) {
                result.cells[id][label] = { error: String(e?.message ?? e).split("\n")[0] };
            }
            console.log(`${new Date().toISOString().slice(11, 19)} ${engine} ${scheme} ${id} ${label}: ${JSON.stringify(result.cells[id][label]).slice(0, 600)}`);
        }
    }
} finally {
    await browser.close();
    result.finished = new Date().toISOString();
    if (outPath) writeFileSync(outPath, JSON.stringify(result, null, 2));
}
