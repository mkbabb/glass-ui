// measure.mjs <label> <chromium|webkit>: paint readings of the witness page. One browser, a context per cell.
import fs from "node:fs";
import path from "node:path";
import { HERE, chromium, dE, hex, lch, mean, ratio, read, serve, webkit } from "./lib.mjs";
const [label, engine] = process.argv.slice(2);
// The cure's WebKit run reads every scene in one hold of the shared lock, whatever it was queued with.
const whole = label === "cure" && engine === "webkit";
const only = whole ? undefined : process.env.ONLY?.split(",");
const { base, close } = await serve(path.join(HERE, "builds", label));
const out = path.join(HERE, "../readings", `${label}-${engine}`);
fs.mkdirSync(out, { recursive: true });
const rows = [];
const row = (o) => { rows.push(o); if (process.env.VERBOSE || o.pass === false) console.log(JSON.stringify(o)); };
const b = await (engine === "webkit" ? webkit.launch() : chromium.launch({ args: ["--force-color-profile=srgb"] }));
const GROUNDS = { paper: "", black: "#000", white: "#fff", hot: "oklch(0.55 0.19 5)", blue: "oklch(0.62 0.16 240)", green: "oklch(0.62 0.16 120)", tan: "oklch(0.8 0.1 70)" };
async function cell(scene, theme, width, qs, fn, extra = {}) {
    if (only && !only.includes(scene)) return;
    const ctx = await b.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce", ...extra });
    try {
        const page = await ctx.newPage();
        const errs = [];
        page.on("pageerror", (e) => errs.push(String(e)));
        await page.goto(`${base}/?scene=${scene}&theme=${theme}${Object.entries(qs).map(([k, v]) => `&${k}=${encodeURIComponent(v)}`).join("")}`);
        await page.waitForFunction(() => window.__ready === true);
        await page.waitForTimeout(500);
        const shot = async () => read(await page.screenshot());
        await fn(page, shot, { scene, theme, width, ...qs });
        if (errs.length) row({ gate: "errors", scene, theme, width, errs, pass: false });
    } finally { await ctx.close(); }
}
/** The colour an element's words are set in, as opaque sRGB over `bg`. */
const ink = async (page, probe, bg) => { const c = await page.locator(`[data-probe="${probe}"]`).first().evaluate((e) => { const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); c.fillStyle = getComputedStyle(e).color; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data]; }); return c.slice(0, 3).map((v, k) => (v * c[3] + bg[k] * (255 - c[3])) / 255); };
const box = (page, probe) => page.locator(`[data-probe="${probe}"]`).first().boundingBox();
/** Every solid swatch in `sel`, read against the plate just above it. */
async function inks(page, img, sel) {
    const bs = await page.locator(`${sel} .ink`).evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { n: e.className.replace("ink ", ""), x: r.x, y: r.y, w: r.width, h: r.height }; }));
    return bs.map((r) => ({ n: r.n, c: mean(img, r.x + 4, r.y + 4, 6, 6), g: mean(img, r.x + 4, r.y + 17, 6, 3) }));
}
const pairs = (list) => Object.fromEntries(list.map((i) => [i.n, ratio(i.c, i.g)]));
const paper = { light: null, dark: null };
try {
    for (const theme of ["light", "dark"]) {
        for (const width of [1440, 390]) {
            for (const [gname, ground] of Object.entries(GROUNDS)) {
                await cell("plates", theme, width, { ground }, async (page, shot) => {
                    const img = await shot();
                    const pg = mean(img, 2, 2, 12, 12);
                    if (gname === "paper") paper[theme] = pg;
                    for (const p of ["glass-wash", "glass-quiet", "glass-resting", "glass-card", "glass-floating", "glass-overlay", "floating-dense", "surface-dense"]) {
                        const r = await box(page, p);
                        const fill = mean(img, r.x + 40, r.y + 90, 60, 30);
                        const f = lch(fill), P = lch(pg);
                        const cr = pairs(await inks(page, img, `[data-probe="${p}"]`));
                        if (gname === "paper" && theme === "light") row({ gate: "warm-over-paper", theme, width, p, fill: hex(fill), page: hex(pg), L: f.L, C: f.C, dE: dE(fill, pg), pass: f.L >= P.L - 0.011 && dE(fill, pg) <= 0.02 });
                        const gated = theme === "light" || p.endsWith("dense");
                        const ok = cr.fg >= 4.5 && cr.muted >= 4.5 && cr.strong >= 4.5;
                        row({ gate: "plate-ink", theme, width, ground: gname, p, fill: hex(fill), L: f.L, ...cr, pass: gated ? ok : null });
                        row({ gate: "plate-edge", theme, width, ground: gname, p, edge: cr.edge, pass: gated ? cr.edge >= 3 : null });
                    }
                });
            }
            if (theme === "dark") for (const [gname, luma] of [["white", 1], ["tan", 0.62], ["blue", 0.27], ["hot", 0.15], ["paper", 0.003]])
                await cell("plates", theme, width, { ground: GROUNDS[gname], luma }, async (page, shot) => {
                    const img = await shot();
                    for (const p of ["glass-resting", "glass-card"]) {
                        const r = await box(page, p);
                        const fill = mean(img, r.x + 40, r.y + 90, 60, 30);
                        const cr = pairs(await inks(page, img, `[data-probe="${p}"]`));
                        row({ gate: "dark-floor", theme, width, ground: gname, luma, p, fill: hex(fill), L: lch(fill).L, ...cr, pass: lch(fill).L <= 0.405 && cr.fg >= 4.5 && cr.muted >= 4.5 });
                    }
                });
            await cell("field", theme, width, {}, async (page, shot) => {
                const img = await shot();
                const at = async (p) => { const r = await box(page, p); return mean(img, r.x + r.width * 0.55, r.y + r.height * 0.35, r.width * 0.2, r.height * 0.3); };
                for (const w of ["page", "card", "pane", "island"]) {
                    const [t, i] = [await at(`trigger-${w}`), await at(`input-${w}`)];
                    const rim = async (p) => { const r = await box(page, p); return mean(img, r.x + r.width * 0.3, r.y, r.width * 0.4, 1); };
                    const [te, ie] = [await rim(`trigger-${w}`), await rim(`input-${w}`)];
                    row({ gate: "one-field", theme, width, w, trigger: hex(t), input: hex(i), dE: dE(t, i), edgeT: hex(te), edgeI: hex(ie), edgeRatio: ratio(te, t), edgeDE: dE(te, ie), pass: dE(t, i) <= 0.01 && dE(te, ie) <= 0.03 && ratio(te, t) >= 3 });
                }
            });
            for (const [gname, ground] of Object.entries(GROUNDS)) for (const scene of ["menu", "select", "popover", "tooltip"])
                await cell(scene, theme, width, { ground }, async (page, shot) => {
                    if (scene === "menu") { await page.locator('[data-probe="row-0"]').focus(); await page.waitForTimeout(300); }
                    const img = await shot();
                    if (gname === "paper" || gname === "white") await fs.promises.writeFile(path.join(out, `${scene}-${theme}-${width}-${gname}.png`), await page.screenshot());
                    if (scene !== "select") {
                        const cr = pairs(await inks(page, img, '[data-probe="plate"]'));
                        const ok = cr.fg >= 4.5 && cr.muted >= 4.5 && cr.strong >= 4.5;
                        row({ gate: "overlay-ink", theme, width, scene, ground: gname, ...cr, pass: ok });
                    }
                    if (scene === "menu" || scene === "select") {
                        const at = async (p) => { const r = await box(page, p); return mean(img, r.x + r.width * 0.48, r.y + r.height * 0.3, r.width * 0.12, r.height * 0.4); };
                        const [hi, rest] = [await at("row-0"), await at("row-2")];
                        const fg = await page.locator('[data-probe="row-2"]').evaluate((e) => { const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); c.fillStyle = getComputedStyle(e).color; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3); });
                        row({ gate: "row-words", theme, width, scene, ground: gname, rest: hex(rest), hi: hex(hi), onRest: ratio(fg, rest), onHi: ratio(fg, hi), pass: ratio(fg, rest) >= 4.5 && ratio(fg, hi) >= 4.5 });
                        const quiet = ratio(await ink(page, "quiet", hi), hi);
                        const r0 = await box(page, "row-0");
                        await page.mouse.move(r0.x + r0.width / 2, r0.y + r0.height / 2); await page.mouse.down(); await page.waitForTimeout(400);
                        const im2 = await shot(), held = mean(im2, r0.x + r0.width * 0.48, r0.y + r0.height * 0.3, r0.width * 0.12, r0.height * 0.4);
                        const pressed = [ratio(await ink(page, "row-0", held), held), ratio(await ink(page, "quiet", held), held)];
                        row({ gate: "row-quiet-words", theme, width, scene, ground: gname, hi: hex(hi), quiet, held: hex(held), pressed, pass: Math.min(quiet, ...pressed) >= 4.5 });
                        if (gname === "paper") { const h = lch(hi), r = lch(rest); row({ gate: "menu-row", theme, width, scene, row: hex(hi), plate: hex(rest), C: h.C, dL: +(h.L - r.L).toFixed(4), dE: dE(hi, rest), pass: h.C >= 0.02 && dE(hi, rest) >= 0.02 }); }
                    }
                    if (scene === "popover" && theme === "dark" && gname === "paper") {
                        // A glow is a change of colour across the empty plate: read it at rest and with the pointer inside.
                        const r = await box(page, "plate");
                        const spread = (im) => { const g = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) g.push(mean(im, r.x + r.width * (0.1 + 0.13 * i), r.y + 60 + 24 * j, 6, 6)); const m = g.reduce((s, c) => s.map((v, k) => v + c[k] / g.length), [0, 0, 0]); return Math.max(...g.map((c) => dE(c, m))); };
                        const rest = spread(img);
                        await page.mouse.move(r.x + r.width / 2, r.y + 120); await page.waitForTimeout(400);
                        const over = spread(await shot());
                        // And outside it: a shadow may darken the page beside the plate, a glow lightens it.
                        const pageAt = lch(mean(img, width - 8, 880, 6, 6)).L;
                        const halo = Math.max(...[3, 8, 16, 28].flatMap((d) => [lch(mean(img, r.x + r.width / 2, r.y + r.height + d, 8, 2)).L, lch(mean(img, Math.min(width - 4, r.x + r.width + d), r.y + r.height / 2, 2, 8)).L])) - pageAt;
                        row({ gate: "no-glow", theme, width, rest, over, halo: +halo.toFixed(4), pass: rest <= 0.004 && over <= 0.004 && halo <= 0.01 });
                    }
                });
            await cell("toggle", theme, width, {}, async (page, shot) => {
                const img = await shot();
                await fs.promises.writeFile(path.join(out, `toggle-${theme}-${width}.png`), await page.screenshot());
                const fillAt = (r) => mean(img, r.x + r.width * 0.9, r.y + r.height * 0.3, r.width * 0.05, r.height * 0.4);
                const nr = await box(page, "tint-none"), neutral = fillAt(nr);
                const { oklab } = await import("./lib.mjs");
                for (const key of ["fourier", "chebyshev", "legendre"]) {
                    const r = await box(page, `tint-${key}`);
                    const tint = await page.locator(`[data-probe="tint-${key}"]`).getAttribute("data-hex");
                    const T = lch([1, 3, 5].map((k) => parseInt(tint.slice(k, k + 2), 16)));
                    const fill = fillAt(r);
                    const [ink] = await inks(page, img, `[data-probe="tint-${key}"]`);
                    const edge = mean(img, r.x + r.width * 0.3, r.y, r.width * 0.4, 1);
                    const near = (h) => Math.min(Math.abs(h - T.h), 360 - Math.abs(h - T.h)) <= 30;
                    const [fa, na] = [oklab(fill), oklab(neutral)];
                    const mag = +Math.hypot(fa[1] - na[1], fa[2] - na[2]).toFixed(4), h = +(((Math.atan2(fa[2] - na[2], fa[1] - na[1]) * 180) / Math.PI + 360) % 360).toFixed(1);
                    const I = lch(ink.c), E = lch(edge);
                    row({ gate: "toggle-tint", theme, width, key, fill: hex(fill), neutral: hex(neutral), mag, h, tintH: T.h, ink: hex(ink.c), inkC: I.C, inkH: I.h, contrast: ratio(ink.c, fill), edge: hex(edge), edgeC: E.C, edgeH: E.h, edgeRatio: ratio(edge, mean(img, 2, 2, 8, 8)), pass: mag >= 0.01 && near(h) && I.C >= 0.05 && near(I.h) && ratio(ink.c, fill) >= 4.5 && E.C >= 0.03 && near(E.h) });
                }
                const [ink] = await inks(page, img, '[data-probe="tint-none"]');
                row({ gate: "toggle-neutral", theme, width, fill: hex(neutral), off: hex(fillAt(await box(page, "off"))), ink: hex(ink.c), contrast: ratio(ink.c, neutral), edge: hex(mean(img, nr.x + nr.width * 0.3, nr.y, nr.width * 0.4, 1)), pass: ratio(ink.c, neutral) >= 4.5 });
            });
            // Any tint, on the page and seated over the grounds a Popover may open on.
            if (engine === "chromium" || width === 1440) for (const [scene, gname] of [["tints", "paper"], ["seated", "paper"], ["seated", "white"], ["seated", "black"], ["seated", "hot"], ["seated", "blue"], ["seated", "green"]])
                await cell(scene, theme, width, { ground: GROUNDS[gname] }, async (page, shot) => {
                    if (width === 1440) await fs.promises.writeFile(path.join(out, `${scene}-${theme}-${gname}.png`), await page.screenshot());
                    for (const key of ["red", "yellow", "lime", "cyan", "blue", "magenta", "black", "white", "bf4040", "b3d72b8", "none"]) {
                        const r = await box(page, `t-${key}`), at = (im) => mean(im, r.x + r.width * 0.88, r.y + r.height * 0.35, r.width * 0.05, r.height * 0.3);
                        await page.mouse.move(width - 6, 890); await page.waitForTimeout(300);
                        const im = await shot(), rest = at(im), below = mean(im, r.x + r.width / 2, r.y + r.height + 6, 8, 2);
                        const edge = ratio(mean(im, r.x + r.width * 0.3, r.y, r.width * 0.4, 1), below);
                        const c0 = ratio(await ink(page, `t-${key}`, rest), rest);
                        await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await page.waitForTimeout(300);
                        const hov = at(await shot()), c1 = ratio(await ink(page, `t-${key}`, hov), hov);
                        row({ gate: "tint-any", theme, width, scene, ground: gname, key, rest: hex(rest), hover: hex(hov), words: [c0, c1], edge, pass: Math.min(c0, c1) >= 4.5 && edge >= 3 });
                    }
                });
            await cell("chips", theme, width, {}, async (page, shot) => {
                if (width === 1440) await fs.promises.writeFile(path.join(out, `chips-${theme}.png`), await page.screenshot());
                for (const key of ["bf4040", "b3d72b8", "p9545b8"]) {
                    const r = await box(page, `chip-${key}`), at = (im) => mean(im, r.x + r.width * 0.88, r.y + r.height * 0.35, r.width * 0.05, r.height * 0.3);
                    await page.mouse.move(width - 6, 890); await page.waitForTimeout(300);
                    const rest = at(await shot()), c0 = ratio(await ink(page, `chip-${key}`, rest), rest);
                    await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await page.waitForTimeout(300);
                    const hov = at(await shot()), c1 = ratio(await ink(page, `chip-${key}`, hov), hov);
                    row({ gate: "site-pressed-fill", theme, width, key, rest: hex(rest), hover: hex(hov), words: [c0, c1], pass: Math.min(c0, c1) >= 4.5 });
                }
            });
            await cell("fills", theme, width, {}, async (page, shot) => {
                const img = await shot(), o = {};
                await fs.promises.writeFile(path.join(out, `fills-${theme}-${width}.png`), await page.screenshot());
                for (const k of ["inherit", "veil", "veil0", "n1", "n2", "d1", "d2"]) {
                    const r = await box(page, k), at = (im) => mean(im, r.x + 9, r.y + r.height / 2 - 4, 4, 8);
                    const rest = at(img); await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await page.waitForTimeout(400);
                    const hov = at(await shot()), c1 = ratio(await ink(page, k, hov), hov);
                    await page.mouse.down(); await page.waitForTimeout(400); const held = at(await shot()), c2 = ratio(await ink(page, k, held), held); await page.mouse.up();
                    o[k] = { rest, hov, words: [ratio(await ink(page, k, rest), rest), c1, c2] };
                    await page.mouse.move(width - 6, 890); await page.waitForTimeout(300);
                }
                row({ gate: "host-fill", theme, width, rest: hex(o.inherit.rest), hover: hex(o.inherit.hov), pass: dE(o.inherit.rest, [34, 68, 204]) <= 0.01 });
                row({ gate: "tones-apart", theme, width, neutral: [hex(o.n1.rest), hex(o.n2.rest)], destructive: [hex(o.d1.rest), hex(o.d2.rest)], dN: dE(o.n1.rest, o.n2.rest), dD: dE(o.d1.rest, o.d2.rest), pass: theme === "dark" ? null : dE(o.n1.rest, o.n2.rest) >= 0.03 && dE(o.d1.rest, o.d2.rest) >= 0.03 });
                row({ gate: "button-words", theme, width, words: Object.fromEntries(["n1", "n2", "d1", "d2"].map((k) => [k, o[k].words])), pass: ["n1", "n2", "d1", "d2"].every((k) => Math.min(...o[k].words) >= 4.5) });
                row({ gate: "hover-veil", theme, width, rest: hex(o.veil.rest), hover: hex(o.veil.hov), unset: hex(o.veil0.hov), pass: theme === "dark" ? dE(o.veil.hov, o.veil0.hov) <= 0.01 : dE(o.veil.hov, o.veil0.hov) >= 0.03 });
            }, { hasTouch: false });
            await cell("parts", theme, width, {}, async (page, shot) => {
                await fs.promises.writeFile(path.join(out, `parts-${theme}-${width}.png`), await page.screenshot());
                const img = await shot();
                for (const p of ["wash", "cardground"]) { const cr = pairs(await inks(page, img, `[data-probe="${p}"]`)); row({ gate: "tier-ink", theme, width, p, ...cr, pass: cr.featured >= 4.5 && cr.saved >= 4.5 }); }
                const r = await box(page, "btn");
                const at = (im) => mean(im, r.x + 8, r.y + r.height / 2 - 4, 4, 8);
                const rest = at(img); await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await page.waitForTimeout(400);
                const hov = at(await shot());
                const second = await box(page, "btn-2"), card = await box(page, "cardground");
                const [ps, pc] = [dE(rest, mean(img, second.x + 8, second.y + second.height / 2 - 4, 4, 8)), dE(rest, mean(img, card.x + 200, card.y + 6, 20, 10))];
                row({ gate: "primary-stands", theme, width, rest: hex(rest), fromSecondary: ps, fromCard: pc, pass: theme === "dark" ? null : ps >= 0.03 && pc >= 0.05 });
                row({ gate: "button-hover", theme, width, rest: hex(rest), hover: hex(hov), dE: dE(rest, hov), pass: dE(rest, hov) >= 0.02 });
            }, { hasTouch: false });
            await cell("dialog", theme, width, {}, async (page, shot) => {
                const img = await shot();
                await fs.promises.writeFile(path.join(out, `dialog-${theme}-${width}.png`), await page.screenshot());
                const r = await box(page, "plate");
                const fill = mean(img, r.x + r.width / 2, r.y + r.height - 50, 40, 20);
                const cr = pairs(await inks(page, img, '[data-probe="plate"]'));
                const pg = paper[theme] ?? [251, 250, 248];
                row({ gate: "dialog", theme, width, fill: hex(fill), L: lch(fill).L, dE: dE(fill, pg), ...cr, pass: cr.fg >= 4.5 && cr.muted >= 4.5 && (theme === "dark" || dE(fill, pg) <= 0.02) });
            });
            // The three solid paths: the reader's reduced transparency (Chromium emulates it), the site's switch, and the low-power mark.
            for (const [name, qs, extra] of [["opaque", { glass: "opaque" }], ["power-low", { power: "low" }], ...(engine === "chromium" ? [["reduced-transparency", {}, true]] : [])])
                for (const scene of ["plates", "menu", "select", "popover"]) await cell(scene, theme, width, { ground: "#d020a0", ...qs }, async (page) => {
                    if (extra) { const s = await page.context().newCDPSession(page); await s.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value: "reduce" }, { name: "prefers-reduced-motion", value: "reduce" }] }); await page.waitForTimeout(400); }
                    const sels = scene === "plates" ? ["glass-wash", "glass-quiet", "glass-resting", "glass-card", "glass-floating", "glass-overlay"] : ["plate"];
                    const img = read(await page.screenshot());
                    for (const p of sels) {
                        const r = await box(page, p);
                        const [x, y] = scene === "plates" ? [r.x + 40, r.y + 100] : [r.x + r.width - 14, r.y + r.height / 2];
                        const fill = mean(img, x, y, 5, 5);
                        const s = await page.locator(`[data-probe="${p}"]`).first().evaluate((e) => { const d = document.createElement("div"); d.style.cssText = "background:var(--card);width:1px;height:1px"; document.body.append(d); const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); c.fillStyle = getComputedStyle(d).backgroundColor; c.fillRect(0, 0, 1, 1); return { card: [...c.getImageData(0, 0, 1, 1).data].slice(0, 3), bf: getComputedStyle(e).backdropFilter ?? getComputedStyle(e).webkitBackdropFilter }; });
                        const blur = /blur\((?!0px)/.test(s.bf ?? "");
                        row({ gate: `solid-${name}`, theme, width, scene, p, fill: hex(fill), card: hex(s.card), dE: dE(fill, s.card), bf: s.bf, pass: dE(fill, s.card) <= 0.03 && !blur });
                    }
                });
        }
    }
} finally { await b.close(); close(); }
fs.writeFileSync(path.join(out, process.env.TAG && !whole ? `rows-${process.env.TAG}.json` : "rows.json"), JSON.stringify(rows, null, 0).replaceAll("},{", "},\n{"));
const by = {};
for (const r of rows) { const k = (by[r.gate] ??= { pass: 0, fail: 0, read: 0 }); k[r.pass === null ? "read" : r.pass ? "pass" : "fail"]++; }
console.log(`${label} ${engine}`); console.table(by);
// The WebKit lock is shared, so the cure's run also takes the two short WebKit checks of the built demos while it holds it.
if (whole) {
    const { spawnSync } = await import("node:child_process");
    const r = spawnSync("bash", [path.join(HERE, "wk2.sh")], { encoding: "utf8" });
    fs.writeFileSync(path.join(HERE, "../readings/webkit-demo.log"), r.stdout + r.stderr);
    const s = spawnSync("node", [path.join(HERE, "measure.mjs"), "base", "webkit"], { encoding: "utf8", env: { ...process.env, ONLY: "menu,select,chips,fills", TAG: "r2" } });
    fs.writeFileSync(path.join(HERE, "../readings/base-webkit-r2.log"), s.stdout + s.stderr);
}
