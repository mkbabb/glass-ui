// witness.mjs --label cure|base|ahead --engine chromium|webkit [--shots 1] [--cell 'light 1440 fine,...']
// One browser, one context per cell (light and dark, 1440 and 390, fine and coarse), each closed
// in a finally. Serves trees/dist-<label> from this process. Writes readings/<label>-<engine>.json;
// prints each FAIL; exit 1 on one. Contrast is read off painted pixels at 2x.
//  strip      a strip without panels is a radiogroup of radios with a name and one checked; with panels, a tablist
//  tree       the same, off Chromium's own accessibility tree
//  keys       every arrow moves and checks in a radio group, on either axis; a tablist keeps its axis
//  card       a Card's role, tabindex and aria-selected are the page's; glass writes none; a stray `selected` does nothing
//  chosen     a chosen item's 2 px perimeter, 3:1 against what it stands on, on every side, and its words at 4.5:1
//  site       a site's [data-state="on"] background or edge replaced, the perimeter still carries the choice
//  own edge   a site's own border at rest (1, 1.5 and 2 px, a clear one): two pixels of the ink itself, read by colour, so a border that
//             happens to read 3:1 is not counted; on an item that clips (by overflow, by content-visibility) the border stays and one
//             pixel of ink stands inside it; in an invalid group, red and then two of ink
//  vivid      three tones past sRGB in a Popover, over white in dark and over black in light: 3:1 against the plate
//  still      a pick moves no box, and neither does more contrast
//  red        an invalid item keeps its red edge, chosen or not, and under more contrast
//  motion     what a pick and an invalid flip animate: colour and opacity alone, none past 200 ms, nothing cut
//  fade       a pick and a leave by the pointer (a tap where coarse), with and without a border of the site's own, on an item that
//             clips and on a tile. What an edge shows is its border with the layer's opacity of ink over it: at the moment the choice
//             flips it is what it was, it goes one way to its end, and the layer's one fade is not cut; a clipped border never changes.
//             Painted too, the outer pixel and the inner one, held at 0, 60 and 90 ms
//  forced     under forced colours the chosen item is marked and the others are not (Chromium)
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";
const L = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(`${L}/trees/t/package.json`);
const pw = require("playwright"), { PNG } = require("pngjs");
const o = { label: "cure", engine: "chromium", shots: "", cell: "" };
for (let i = 2; i < process.argv.length; i += 2) o[process.argv[i].slice(2)] = process.argv[i + 1];
const out = [];
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
const over = (f, b) => [0, 1, 2].map((i) => f[i] * f[3] + b[i] * (1 - f[3]));
const RADIO = { plain: 1, toggle: 1, tabs: 1, under: 1, upright: 1 };

const server = await serve(`${L}/trees/dist-${o.label}`);
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await pw[o.engine].launch();
try {
    for (const scheme of ["light", "dark"]) for (const width of [1440, 390]) for (const coarse of [false, true]) {
        const cell = `${scheme} ${width} ${coarse ? "coarse" : "fine"}`;
        if (o.cell && !o.cell.split(",").includes(cell)) continue;
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 2, hasTouch: coarse, isMobile: coarse, colorScheme: scheme });
        try {
            const pg = await ctx.newPage(); pg.setDefaultTimeout(15000);
            const errors = []; pg.on("pageerror", (e) => errors.push(e.message));
            const check = (name, ok, got) => { out.push({ cell, name, ok: !!ok, got }); if (!ok) console.log(`FAIL ${o.engine} ${cell} ${name}: ${JSON.stringify(got)}`); };
            await pg.goto(`${url}?scheme=${scheme}`); await pg.waitForFunction(() => window.__ready); await pg.addStyleTag({ content: "html { scroll-behavior: auto !important; }" }); await pg.waitForTimeout(300); // a glide a Tab begins would move the pixels under a read
            const T = (s, t = "week") => pg.locator(`[data-s="${s}"] [data-t="${t}"]`).first();
            const shot = async (loc, pad = 5) => {
                let b = null; // asked again until the scroll has settled: a glide a Tab began can still be running
                for (let i = 0; i < 40; i++) { await loc.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await pg.waitForTimeout(50); const n = await loc.boundingBox(); if (b && n.x === b.x && n.y === b.y) break; b = n; }
                const x = Math.floor(b.x) - pad, y = Math.floor(b.y) - pad;
                const png = PNG.sync.read(await pg.screenshot({ clip: { x, y, width: Math.ceil(b.width) + 2 * pad + 1, height: Math.ceil(b.height) + 2 * pad + 1 } }));
                return { b, at: (px, py) => { const i = (Math.round((py - y) * 2) * png.width + Math.round((px - x) * 2)) * 4; return [...png.data.slice(i, i + 3)]; } };
            };
            // inward from outside each side's middle: the ground, then each half pixel
            const edge = async (loc) => {
                const { b, at } = await shot(loc), res = {};
                const sides = { left: (d) => at(b.x + d, b.y + b.height / 2), right: (d) => at(b.x + b.width - 0.5 - d, b.y + b.height / 2), top: (d) => at(b.x + b.width / 2, b.y + d), bottom: (d) => at(b.x + b.width / 2, b.y + b.height - 0.5 - d) };
                for (const [side, f] of Object.entries(sides)) {
                    const ground = f(-3), run = []; for (let d = -0.5; d <= 3.5; d += 0.5) run.push(f(d));
                    const lit = run.map((c) => cr(c, ground)); let px = 0, best = 0; for (const c of lit) { px = c >= 3 ? px + 1 : 0; best = Math.max(best, px); }
                    res[side] = { peak: Math.max(...lit), px: best / 2, run, ground };
                }
                return res;
            };
            // the item's inks as the page paints them
            const inkOf = (loc, v) => loc.evaluate((el, v) => { const p = document.createElement("i"); p.style.color = `var(${v}, transparent)`; el.append(p); const g = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d"); g.fillStyle = getComputedStyle(p).color; g.fillRect(0, 0, 1, 1); p.remove(); return [...g.getImageData(0, 0, 1, 1).data]; }, v);
            const near = (a, b) => b[3] === 255 && a.every((v, i) => Math.abs(v - b[i]) <= 12);
            const own = async (loc) => { const e = await edge(loc), ink = await inkOf(loc, "--_item-ink"), red = await inkOf(loc, "--destructive"); return Object.fromEntries(Object.entries(e).map(([s, v]) => [s, v.run.map((c) => (near(c, ink) ? "i" : near(c, red) ? "r" : near(c, [...v.ground, 255]) ? "g" : ".")).join("")])); };
            const least = (e, k) => Math.min(...Object.values(e).map((s) => s[k]));
            const words = async (loc) => {
                const { b, at } = await shot(loc);
                const ink = await loc.evaluate((el) => { const g = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d"); g.fillStyle = getComputedStyle(el.querySelector("[data-n]") ?? el).color; g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; });
                const ground = at(b.x + 5.5, b.y + b.height / 2); return cr(over(ink, ground), ground);
            };
            const chosen = async (name, loc, { text = true } = {}) => {
                const e = await edge(loc); check(`chosen, ${name}`, least(e, "peak") >= 3 && least(e, "px") >= 2, Object.fromEntries(Object.entries(e).map(([k, v]) => [k, [v.peak, v.px]])));
                if (text) { const w = await words(loc); check(`words, ${name}`, w >= 4.5, w); }
            };

            // strip
            const strips = await pg.evaluate(() => Object.fromEntries([...document.querySelectorAll("[data-strip]")].map((s) => { const all = (n) => [...new Set([...s.querySelectorAll("button")].map((b) => b.getAttribute(n)))].join(); return [s.dataset.strip, { role: s.getAttribute("role"), name: s.getAttribute("aria-label"), option: all("role"), checked: all("aria-checked"), selected: all("aria-selected"), pressed: all("aria-pressed"), controls: all("aria-controls"), active: s.querySelectorAll("[data-active]").length, stops: s.querySelectorAll('button[tabindex="0"]').length }]; })));
            for (const [k, s] of Object.entries(strips)) {
                const radio = k in RADIO;
                check(`strip ${k}`, s.role === (radio ? "radiogroup" : "tablist") && s.name === k && s.option === (radio ? "radio" : "tab") && (radio ? s.checked === "false,true" && s.selected === "" && s.controls === "" : s.selected === "false,true" && s.checked === "" && s.controls === "panel") && s.pressed === "" && s.active === 1 && s.stops === 1, s);
                const snap = await pg.locator(`[data-strip="${k}"]`).ariaSnapshot();
                const want = radio ? [`- radiogroup "${k}":`, '- radio "Day"', '- radio "Week" [checked]', '- radio "Month"'] : [`- tablist "${k}":`, '- tab "Day"', '- tab "Week" [selected]', '- tab "Month"'];
                check(`read aloud ${k}`, JSON.stringify(snap.split("\n").map((l) => l.trim())) === JSON.stringify(want), snap);
            }
            if (o.engine === "chromium") {
                const cdp = await ctx.newCDPSession(pg); const { nodes } = await cdp.send("Accessibility.getFullAXTree"); await cdp.detach();
                const by = new Map(nodes.map((n) => [n.nodeId, n])); const kids = (n) => (n.childIds ?? []).flatMap((i) => { const k = by.get(i); return !k ? [] : k.ignored || k.role?.value === "generic" ? kids(k) : [k]; });
                for (const k of [...Object.keys(RADIO), "panels"]) {
                    const n = nodes.find((x) => !x.ignored && x.name?.value === k && /radiogroup|tablist|group/.test(x.role?.value)); const list = n ? kids(n).map((c) => [c.role.value, c.name.value, c.properties?.find((p) => /checked|selected/.test(p.name))?.value.value].join(" ")) : [];
                    const want = k === "panels" ? "tablist: tab Day false, tab Week true, tab Month false" : "radiogroup: radio Day false, radio Week true, radio Month false";
                    const got = `${n?.role.value}: ${list.join(", ")}`; check(`tree ${k}`, got === want, got);
                }
            }
            // keys
            const walk = async (k, keys) => { await pg.locator(`[data-strip="${k}"] button`).nth(1).focus(); const got = []; for (const key of keys) { await pg.keyboard.press(key); got.push(await pg.evaluate((k) => { const s = document.querySelector(`[data-strip="${k}"]`), on = s.querySelector("[data-active]"); return on.textContent.trim() + (document.activeElement === on ? "" : " (focus elsewhere)"); }, k)); } return got.join(); };
            for (const k of ["plain", "upright"]) { const w = await walk(k, ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End", "ArrowDown", "ArrowLeft"]); check(`keys ${k}`, w === "Month,Week,Month,Week,Day,Month,Day,Month", w); }
            const tabKeys = await walk("panels", ["ArrowRight", "ArrowDown", "ArrowUp", "ArrowLeft"]); check("keys panels", tabKeys === "Month,Month,Month,Week", tabKeys);
            // card
            const cards = await pg.evaluate(() => Object.fromEntries([...document.querySelectorAll("[data-c]")].map((c) => { const s = getComputedStyle(c); return [c.dataset.c, [c.getAttribute("role"), c.getAttribute("tabindex"), c.getAttribute("aria-selected"), c.getAttribute("data-selected"), c.dataset.engagement ?? null, s.cursor === "pointer" ? "pointer" : "", s.backgroundImage === getComputedStyle(document.querySelector('[data-c="plain"]')).backgroundImage].join()]; })));
            const want = { plain: ",,,,,,true", button: "button,0,,,,,true", option1: "option,0,true,,,,true", option2: "option,-1,false,,,,true", option3: "option,-1,false,,,,true", bare1: "option,,true,,,,true", bare2: "option,,false,,,,true", stray: ",,,,,,true" };
            for (const [k, w] of Object.entries(want)) check(`card ${k}`, cards[k] === w, cards[k]);
            const trail = await pg.evaluate(async () => { document.querySelector('[data-c="option1"]').focus(); return document.activeElement?.dataset.c; }); await pg.keyboard.press(o.engine === "webkit" ? "Alt+Tab" : "Tab");
            const next = await pg.evaluate(() => document.activeElement?.dataset.c ?? "out"); check("card, one Tab leaves the list", trail === "option1" && next === "out", { trail, next });
            await pg.evaluate(() => document.activeElement?.blur());
            // chosen
            for (const [name, s] of [["on a Card", "main"], ["on the page", "page"], ["toned violet", "tone0"], ["toned pale and clear", "tone1"], ["toned red", "tone2"], ["tinted", "tinted"], ["one of several", "several"], ["in an invalid group", "invalid"], ["under a hint", "tip"], ["a tile", "tile"]]) await chosen(name, T(s));
            const rest = await edge(T("main", "day")); check("not chosen, no perimeter", least(rest, "px") < 2, Object.values(rest).map((s) => s.px));
            if (!coarse) for (const [name, s] of [["on a Card", "main"], ["toned pale and clear", "tone1"]]) { await T(s).evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await T(s).hover(); await pg.waitForTimeout(350); await chosen(`${name}, hovered`, T(s)); await pg.mouse.down(); await pg.waitForTimeout(350); await chosen(`${name}, pressed`, T(s)); await pg.mouse.move(0, 0); await pg.mouse.up(); }
            for (const k of ["clear", "flood", "edgeless", "round", "cut"]) {
                const e = await edge(T(`site-${k}`)), want = 2;
                check(`site ${k}`, least(e, "peak") >= 3 && least(e, "px") >= want, Object.fromEntries(Object.entries(e).map(([s, v]) => [s, [v.peak, v.px]])));
            }
            // a border of the site's own, under the layer: the run is half pixels from half a pixel outside
            for (const [k, re] of [["site-rest", /^g{0,2}iiii[.g]*$/], ["site-haze", /^g{0,2}iiii[.g]*$/], ["tile-rest", /^g{0,2}iiii[.g]*$/], ["site-cutrest", /^g{0,2}[.g]{2}ii[.g]*$/], ["site-skip", /^g{0,2}[.g]{2}ii[.g]*$/], ["site-thin", /^g{0,2}[.g]{0,2}iiii[.g]*$/], ["site-two", /^g{0,2}\.\.iiii[.g]*$/], ["rest-invalid", /^g{0,2}r{2}iiii[.g]*$/], ["invalid", /^g{0,2}r{2}iiii[.g]*$/]]) {
                const e = await own(T(k)); check(`own edge ${k}`, Object.values(e).every((r) => re.test(r)), e);
            }
            { const e = await own(T("site-mark")); check("own mark alone, both pixels off", Object.values(e).every((r) => !r.includes("i")), e); }
            { const e = await edge(T("tile-off")), run = Object.fromEntries(Object.entries(e).map(([s, v]) => [s, v.run.map((c) => cr(c, v.ground)).filter((c) => c >= 1.5)])); check("a disabled chosen tile, one even edge", Object.values(run).every((r) => r.length >= 3 && r.length <= 5 && Math.min(...r) >= 3 && Math.max(...r) / Math.min(...r) < 1.1), run); }
            // the corner: at 45 degrees into a round corner the ink is one unbroken band
            for (const [k, r] of [["round", null], ["cut", 14], ["clear", null]]) {
                const { b, at } = await shot(T(`site-${k}`)), R = Math.min(r ?? (await T(`site-${k}`).evaluate((e) => parseFloat(getComputedStyle(e).borderTopLeftRadius))), b.width / 2, b.height / 2), ground = at(b.x - 3, b.y + b.height / 2), q = Math.SQRT1_2;
                let band = "", d = -1; for (; d <= 4; d += 0.25) band += cr(at(b.x + R - (R - d) * q, b.y + R - (R - d) * q), ground) >= 3 ? "x" : "."; check(`corner ${k}`, /^\.*x{6,}\.*$/.test(band) || k === "clear" && /^\.*x{5,}\.*$/.test(band), band);
            }
            await pg.locator('[data-t="open"]').click(); await pg.waitForSelector('[data-s="seated"]'); await pg.waitForTimeout(600); await chosen("in a Popover", T("seated"));
            { await pg.evaluate((c) => { const t = document.createElement("style"); t.id = "worst"; t.textContent = `html, body, #app, main { background: ${c} !important } main > * { visibility: hidden }`; document.head.append(t); }, scheme === "dark" ? "white" : "black"); await pg.waitForTimeout(400);
              for (const k of ["p3red", "p3blue", "past"]) await chosen(`vivid ${k}, over ${scheme === "dark" ? "white" : "black"}`, T(`seated-${k}`)); await pg.evaluate(() => document.getElementById("worst").remove()); } await pg.keyboard.press("Escape"); await pg.waitForTimeout(500);
            // still
            const boxes = () => pg.evaluate(() => { const t = document.querySelector('[data-s="main"]').getBoundingClientRect(); return JSON.stringify([...document.querySelectorAll('[data-s="main"] button, [data-s="main"] [data-n]')].map((e) => { const r = e.getBoundingClientRect(); return [r.x - t.x, r.y - t.y, r.width, r.height].map((v) => +v.toFixed(2)); })); });
            const b0 = await boxes(); await pg.evaluate(() => window.__set("month")); await pg.waitForTimeout(300); const b1 = await boxes(); check("still on a pick", b0 === b1, [b0, b1]);
            // red, and still, under more contrast
            const red = (loc) => loc.evaluate((e) => { const s = getComputedStyle(e), p = document.createElement("i"); p.style.color = "var(--destructive)"; e.append(p); const g = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d"); const px = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = c; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].join(); }; const out = { edge: px(s.borderTopColor), red: px(getComputedStyle(p).color), width: s.borderTopWidth }; p.remove(); return out; });
            const reds = async (when) => { for (const [s, t] of [["invalid", "week"], ["invalid", "day"], ...(when ? [["own-invalid", "week"], ["own-invalid", "day"]] : [])]) { const r = await red(T(s, t)); check(`red ${s} ${t}${when}`, r.edge === r.red, r); if (t === "week") { const e = await own(T(s)); check(`red painted, ${s}${when}`, Object.values(e).every((v) => /^g{0,2}r{2,3}iiii/.test(v)), e); } } };
            await reds("");
            await pg.emulateMedia({ contrast: "more" }); await pg.waitForTimeout(300); const b2 = await boxes(); check("still under more contrast", b1 === b2, [b1, b2]);
            await reds(", more contrast"); await chosen("more contrast", T("page")); await pg.emulateMedia({ contrast: "no-preference" });
            await pg.evaluate(() => window.__set("week")); await pg.waitForTimeout(300);
            // motion
            for (const reducedMotion of ["no-preference", "reduce"]) {
                await pg.emulateMedia({ reducedMotion }); await pg.waitForTimeout(150);
                for (const act of ["pick", "invalid", "valid"]) {
                    const m = await pg.evaluate(async (act) => { const root = document.querySelector('[data-s="main"]'); if (act === "pick") await window.__set("day"); else await window.__bad(act === "invalid"); getComputedStyle(root).color; const a = root.getAnimations({ subtree: true }).map((x) => ({ on: (x.effect.pseudoElement ?? "") + " " + x.transitionProperty, ms: x.effect.getComputedTiming().duration })); await new Promise((r) => setTimeout(r, 300)); return a; }, act);
                    check(`motion ${act} ${reducedMotion}`, m.length > 0 && m.every((x) => x.ms <= 200 && !/transform|scale|translate|width|height|inset|padding|margin|radius/.test(x.on)) && (act !== "pick" || m.some((x) => x.on === "::before opacity")) && (act === "pick" || m.some((x) => x.on === "::before box-shadow")), [...new Set(m.map((x) => `${x.on} ${x.ms}`))]);
                }
                await pg.evaluate(() => window.__set("week")); await pg.waitForTimeout(250);
                for (const s of ["main", "site-rest", "site-cutrest", "tile-rest"]) for (const [to, from] of [["day", "week"], ["week", "day"]]) {
                    await T(s).evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await pg.waitForTimeout(80);
                    await pg.evaluate(([s, to, from]) => {
                        const g = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
                        const px = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = c; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data]; };
                        window.__fade = Object.fromEntries([["picked", to], ["left", from]].map(([k, t]) => {
                            const e = document.querySelector(`[data-s="${s}"] [data-t="${t}"]`), read = () => [px(getComputedStyle(e).borderLeftColor), +getComputedStyle(e, "::before").opacity], o = { was: read(), runs: 0, cuts: 0, ran: [], frames: [] };
                            const mine = (f) => (v) => v.target === e && v.pseudoElement === "::before" && v.propertyName === "opacity" && o.at && f(v);
                            e.addEventListener("transitionrun", mine(() => o.runs++)); e.addEventListener("transitioncancel", mine(() => o.cuts++)); e.addEventListener("transitionend", mine((v) => o.ran.push(Math.round(v.elapsedTime * 1000))));
                            new MutationObserver(() => { if (o.at) return; o.at = read(); const f = () => { o.frames.push(read()); if (o.frames.length < 90) requestAnimationFrame(f); }; requestAnimationFrame(f); }).observe(e, { attributes: true, attributeFilter: ["aria-checked"] });
                            o.end = () => { o.now = read(); const { end, ...r } = o; return r; }; return [k, o];
                        }));
                    }, [s, to, from]);
                    // the press lands while the hover's fill is still moving
                    if (coarse) await T(s, to).tap(); else { const b = await T(s, to).boundingBox(); await pg.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await pg.waitForTimeout(40); await pg.mouse.down(); await pg.mouse.up(); }
                    await pg.waitForTimeout(500);
                    const f = await pg.evaluate(() => ({ picked: window.__fade.picked.end(), left: window.__fade.left.end() })), ink = await inkOf(T(s, to), "--_item-ink");
                    const rest = await inkOf(T(s, from), "--_item-ink"), clips = s === "site-cutrest";
                    const flat = (c) => c.slice(0, 3).map((v) => (v * c[3]) / 255).concat(c[3]); // premultiplied, so a faint colour is near none
                    const seen = ([c, o], k) => { const b = flat(c), i = k === "picked" ? ink : rest; return clips ? b : b.map((v, n) => v * (1 - o) + [i[0], i[1], i[2], 255][n] * o); };
                    const far = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
                    for (const [k, r] of Object.entries(f)) {
                        const was = seen(r.was, k), now = seen(r.now, k), span = far(was, now), run = (r.frames ?? []).map((c) => far(was, seen(c, k)));
                        // each frame's way from the start, which only grows, and the layer's own opacity the same
                        const back = run.some((v, i) => i && v < run[i - 1] - 6), ups = r.frames.map(([, o]) => (k === "picked" ? o : 1 - o)), dip = ups.some((v, i) => i && v < ups[i - 1] - 0.02);
                        const clock = reducedMotion === "reduce" ? r.ran[0] <= 200 : r.ran[0] >= 145 && r.ran[0] <= 181;
                        check(`fade ${s} ${k} ${to} ${reducedMotion}`, r.at && far(was, seen(r.at, k)) <= 3 && Math.abs(r.at[1] - r.was[1]) < 0.02 && Math.abs(r.now[1] - r.was[1]) === 1 && (clips ? Math.max(span, ...run) <= 3 : span > 40) && !back && !dip && r.runs === 1 && r.cuts === 0 && r.ran.length === 1 && clock, { was: r.was, at: r.at, now: r.now, runs: r.runs, cuts: r.cuts, ms: r.ran, gone: [...new Set(run.map((v) => Math.round(v)))], layer: [...new Set(ups.map((v) => +v.toFixed(2)))] });
                    }
                    await pg.mouse.move(0, 0); await pg.waitForTimeout(250);
                }
                // painted: the middle of the outer pixel and of the inner one, the clock held
                if (reducedMotion === "no-preference") for (const k of ["rest", "cutrest"]) for (const [name, t] of [["picked", "day"], ["left", "week"]]) {
                    const at = async () => { const { b, at } = await shot(T(`site-${k}`, t)), y = b.y + b.height / 2; return [at(b.x + 0.25, y), at(b.x + 1.25, y)]; }, was = await at(), run = [];
                    for (const ms of [0, 60, 90]) {
                        await pg.evaluate(async ([k, ms]) => { await window.__mine(k, "day"); void document.body.offsetWidth; for (const a of document.getAnimations()) { a.pause(); a.currentTime = ms; } }, [k, ms]);
                        run.push(await at()); await pg.evaluate(async (k) => { for (const a of document.getAnimations()) a.finish(); await window.__mine(k, "week"); }, k); await pg.waitForTimeout(300);
                    }
                    await pg.evaluate((k) => window.__mine(k, "day"), k); await pg.waitForTimeout(300); const end = await at(); await pg.evaluate((k) => window.__mine(k, "week"), k); await pg.waitForTimeout(300);
                    for (const [n, px] of [[0, "outer"], [1, "inner"]]) {
                        const d = (c) => Math.hypot(...c[n].map((v, i) => v - was[n][i])), [a, b, c] = run.map(d), e = d(end), still = k === "cutrest" && n === 0;
                        check(`fade painted site-${k} ${name}, ${px}`, still ? Math.max(a, b, c, e) <= 6 : a <= 6 && b > a && c > b && c <= e + 6 && e > 40, { was: was[n], run: run.map((r) => r[n]), end: end[n] });
                    }
                }
            }
            if (o.engine === "chromium") {
                await pg.emulateMedia({ forcedColors: "active", reducedMotion: "no-preference" }); await pg.waitForTimeout(300);
                for (const s of ["main", "tip", "tile"]) { const f = await edge(T(s)), q = await edge(T(s, "day")); check(`forced ${s}`, least(f, "px") >= 2 && Object.values(q).every((v) => v.px < 2), { chosen: Object.values(f).map((v) => v.px), other: Object.values(q).map((v) => v.px) }); }
                await pg.emulateMedia({ forcedColors: "none" });
            }
            check("no page error", errors.length === 0, errors);
            if (o.shots) { mkdirSync(`${L}/captures`, { recursive: true }); await pg.waitForTimeout(300); await pg.screenshot({ path: `${L}/captures/${o.label}-${o.engine}-${cell.replaceAll(" ", "-")}.png`, fullPage: true }); }
        } catch (e) { out.push({ cell, name: "ran to the end", ok: false, got: String(e).slice(0, 300) }); console.log(`FAIL ${cell} ran to the end: ${String(e).slice(0, 300)}`); } finally { await ctx.close(); }
    }
} finally { await browser.close(); server.close(); }
writeFileSync(`${L}/readings/${o.label}-${o.engine}.json`, JSON.stringify({ at: new Date().toString(), engine: o.engine, label: o.label, out }, null, 1));
const bad = out.filter((r) => !r.ok).length; console.log(`${bad ? "FAIL" : "PASS"} ${o.label} ${o.engine}: ${out.length - bad}/${out.length}`); process.exit(bad ? 1 : 0);
