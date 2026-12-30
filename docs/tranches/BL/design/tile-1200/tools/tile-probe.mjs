// tile-probe.mjs: tile-minor's own probe, unchanged but for its file names, on this lane's builds of its page.
// tile-probe.mjs --label base|cure|stack --engine chromium|webkit [--shots 1]
// The tile's witness: one browser, one context per cell (light and dark, 390 and 1440,
// fine and coarse), each closed in a finally. Serves trees/dist-<label> from this process.
// Writes readings/<label>-<engine>.json and prints PASS or FAIL per check. Exit 1 on a FAIL.
//  corner     every tile draws the field corner, none a stadium
//  words      each tile state's words against the painted ground behind them, 4.5:1
//  edge       each tile state's edge against the plate outside it, 3:1, off a 2x screenshot
//  selected   the selected perimeter: at least 2 px of ink on every side, 3:1 against the plate and the unselected tile's fill
//  still      selecting moves no box and no word, and neither does prefers-contrast: more
//  fill       a chosen tile paints its tone over the plate once, 8% and 11% under the pointer, off the pixels
//  ring       a focused tile's ring is whole on all four sides in a host that clips at the group's own box
//  keys       every arrow moves and chooses, Up and Down by row; Home, End, Space, Enter; one tab stop; the order after a reorder, in a wrapper and a TransitionGroup too; a Slider beside a tile keeps its arrows
//  line       a held label is one line high, its ellipsis on, never wider than its row; it follows a replaced list, holds a template's text, and draws a render function's fragment
//  hint       a tile inside a Tooltip trigger keeps its selection paint
//  motion     G-2, G-3, G-5: what a pick, a disable, an invalid flip and a hover animate, the steps of each at 60 Hz, in both motion modes
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";
const L = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(`${L}/trees/t/package.json`);
const pw = require("playwright"), { PNG } = require("pngjs");
const o = { label: "cure", engine: "chromium", shots: "" };
for (let i = 2; i < process.argv.length; i += 2) o[process.argv[i].slice(2)] = process.argv[i + 1];
const out = [];
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
const over = (f, b) => [0, 1, 2].map((i) => f[i] * f[3] + b[i] * (1 - f[3]));

const server = await serve(`${L}/trees/dist-${o.label}`);
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await pw[o.engine].launch();
try {
    for (const scheme of ["light", "dark"]) for (const width of [1440, 390]) for (const coarse of [false, true]) {
        const cell = `${scheme} ${width} ${coarse ? "coarse" : "fine"}`;
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 2, hasTouch: coarse, isMobile: coarse, colorScheme: scheme });
        try {
            const pg = await ctx.newPage(); pg.setDefaultTimeout(15000);
            const errors = []; pg.on("pageerror", (e) => errors.push(e.message));
            const check = (name, ok, got) => { out.push({ cell, name, ok: !!ok, got }); if (!ok) console.log(`FAIL ${o.engine} ${cell} ${name}: ${JSON.stringify(got)}`); };
            await pg.goto(`${url}?scheme=${scheme}`); await pg.waitForFunction(() => window.__ready); await pg.waitForTimeout(300);
            const T = (s, t) => pg.locator(`[data-s="${s}"] [data-t="${t}"]`).first();
            const shot = async (loc, pad = 6) => { await loc.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await pg.waitForTimeout(60); const b = await loc.boundingBox(); const x = Math.floor(b.x) - pad, y = Math.floor(b.y) - pad; const png = PNG.sync.read(await pg.screenshot({ clip: { x, y, width: Math.ceil(b.width) + 2 * pad + 1, height: Math.ceil(b.height) + 2 * pad + 1 } })); const at = (px, py) => { const i = (Math.round((py - y) * 2) * png.width + Math.round((px - x) * 2)) * 4; return [...png.data.slice(i, i + 3)]; }; return { b, at }; };
            // a scan inward from outside each side's middle: the plate, then the edge, then the fill
            const edges = async (loc) => {
                const { b, at } = await shot(loc); const res = {};
                for (const [side, f] of Object.entries({ left: (d, k) => at(b.x + d, b.y + b.height * 0.35 + k), right: (d, k) => at(b.x + b.width - 0.5 - d, b.y + b.height * 0.35 + k), top: (d, k) => at(b.x + b.width * 0.5 + k, b.y + d), bottom: (d, k) => at(b.x + b.width * 0.5 + k, b.y + b.height - 0.5 - d) })) {
                    // along the side for 12 px, so a dash is read and not its gap
                    const plate = f(-3, 0), fill = f(4, 0); let run = [];
                    for (let k = 0; k < 12; k++) { const r = []; for (let d = -1; d <= 3.5; d += 0.5) r.push(f(d, k)); if (!run.length || Math.max(...r.map((c) => cr(c, plate))) > Math.max(...run.map((c) => cr(c, plate)))) run = r; }
                    const peak = Math.max(...run.map((c) => cr(c, plate)));
                    res[side] = { peak, px: run.filter((c) => cr(c, plate) >= 3 && cr(c, fill) >= 3).length / 2, plate, fill };
                }
                return res;
            };
            const words = async (loc) => {
                const { b, at } = await shot(loc);
                const list = await loc.evaluate((el) => { const cv = document.createElement("canvas"); cv.width = cv.height = 1; const g = cv.getContext("2d", { willReadFrequently: true }); const rgba = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = c; g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; }; let op = 1; for (let e = el; e; e = e.parentElement) op *= +getComputedStyle(e).opacity; return [...el.querySelectorAll("[data-n],[data-m]")].map((n) => { const c = rgba(getComputedStyle(n).color); return [c[0], c[1], c[2], c[3] * op]; }); });
                const ground = at(b.x + b.width - 6, b.y + b.height * 0.5);
                return list.map((c) => cr(over(c, ground), ground));
            };
            // the painted fill against the tone laid over the plate: the plate is read between the tiles, level with the fill
            const fill = async (name, loc, share) => {
                const { b, at } = await shot(loc);
                const tone = await loc.evaluate((e) => { const s = getComputedStyle(e); const v = ["--selection-tone", "--toggle-tint", "--foreground"].map((k) => s.getPropertyValue(k).trim()).find(Boolean); const g = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d"); const probe = document.createElement("i"); probe.style.color = v; e.append(probe); g.fillStyle = getComputedStyle(probe).color; probe.remove(); g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; });
                const y = b.y + b.height - 8, plate = at(b.x + b.width + 4, y), got = at(b.x + b.width - 5, y), want = over([...tone.slice(0, 3), tone[3] * share], plate).map(Math.round);
                check(`fill ${name}`, got.every((c, i) => Math.abs(c - want[i]) <= 3), { got, want, plate, tone });
            };
            // hover where the readings will scroll it to, so the pointer is still on it when they do
            const hover = async (loc) => { await loc.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await loc.hover(); await pg.waitForTimeout(400); };
            const min = (a) => Math.min(...a);
            const peakMin = (e) => min(Object.values(e).map((s) => s.peak));
            const pxMin = (e) => min(Object.values(e).map((s) => s.px));

            // corner
            const corners = await pg.evaluate(() => { const f = document.createElement("i"); f.style.borderRadius = "var(--radius-field)"; document.body.append(f); const field = getComputedStyle(f).borderTopLeftRadius; f.remove(); return { field, tiles: [...new Set([...document.querySelectorAll('[shape="cell"] button, [data-shape="cell"] button')].map((b) => getComputedStyle(b).borderTopLeftRadius))] }; });
            check("corner", corners.tiles.length === 1 && corners.tiles[0] === corners.field, corners);
            const loose = await pg.evaluate(() => { document.documentElement.style.setProperty("--radius-control", "var(--radius-stadium)"); const r = [...new Set([...document.querySelectorAll('[data-s="main"] button')].map((b) => getComputedStyle(b).borderTopLeftRadius))]; document.documentElement.style.removeProperty("--radius-control"); return r; });
            check("corner, round controls set", loose.length === 1 && loose[0] === "16px", loose);
            const row = await pg.evaluate(() => [...document.querySelectorAll('[data-s="curves"] button')].map((b) => Math.round(b.getBoundingClientRect().height * 10) / 10));
            check("a row's tiles share its height", row[0] === row[1], row.slice(0, 2));
            // states
            const st = async (name, loc, sel) => { const w = await words(loc), e = await edges(loc); check(`words ${name}`, min(w) >= 4.5, w); check(`edge ${name}`, peakMin(e) >= 3, Object.fromEntries(Object.entries(e).map(([k, v]) => [k, v.peak]))); if (sel) check(`selected ${name}`, pxMin(e) >= 2, Object.fromEntries(Object.entries(e).map(([k, v]) => [k, v.px]))); };
            await st("rest", T("main", "snappy")); await st("selected", T("main", "smooth"), true);
            await st("rest on the page", T("page", "snappy")); await st("selected on the page", T("page", "smooth"), true);
            for (const i of [0, 1]) await st(`selected, tone ${i}`, pg.locator('[data-s="tone"]').nth(i).locator('[data-t="smooth"]'), true);
            await fill("selected", T("main", "smooth"), 0.08); await fill("selected on the page", T("page", "smooth"), 0.08); await fill("selected, tinted", T("tinted", "smooth"), 0.08);
            for (const i of [0, 1]) await fill(`selected, tone ${i}`, pg.locator('[data-s="tone"]').nth(i).locator('[data-t="smooth"]'), 0.08);
            await st("selected, tinted", T("tinted", "smooth"), true);
            await st("selected, invalid", T("invalid", "smooth"), true);
            await st("disabled", T("disabled", "snappy")); await st("disabled selected", T("disabled", "smooth"));
            await st("inside a hint", T("tooltip", "smooth"), true);
            if (!coarse) {
                await hover(T("main", "gentle"));
                const hovered = await shot(T("main", "gentle")); const rest = await shot(T("main", "bouncy"));
                const h = hovered.at(hovered.b.x + hovered.b.width - 8, hovered.b.y + 6), r = rest.at(rest.b.x + rest.b.width - 8, rest.b.y + 6);
                check("hover shows", Math.max(...h.map((c, i) => Math.abs(c - r[i]))) >= 3, { h, r });
                await st("hover", T("main", "gentle"));
                for (const [name, s] of [["", "main"], [" on the page", "page"], [", tone 0", "tone"], [", tinted", "tinted"]]) { await hover(T(s, "smooth")); await st(`hover, selected${name}`, T(s, "smooth"), true); await fill(`hover, selected${name}`, T(s, "smooth"), 0.11); }
                await hover(T("main", "gentle"));
                await pg.mouse.down(); await pg.waitForTimeout(250); await st("press", T("main", "gentle")); await pg.mouse.up(); await pg.mouse.move(0, 0);
                await pg.evaluate(() => window.__set("smooth")); await pg.waitForTimeout(300);
            }
            await pg.locator('[data-t="open"]').click(); await pg.waitForSelector('[data-s="seated"]'); await pg.waitForTimeout(600);
            await st("rest in a popover", T("seated", "snappy")); await st("selected in a popover", T("seated", "smooth"), true);
            if (o.shots) { mkdirSync(`${L}/captures`, { recursive: true }); await pg.screenshot({ path: `${L}/captures/${o.label}-${o.engine}-${cell.replaceAll(" ", "-")}-popover.png` }); }
            if (!coarse) { await hover(T("seated", "smooth")); await st("hover, selected in a popover", T("seated", "smooth"), true); await pg.mouse.move(0, 0); }
            await pg.keyboard.press("Escape"); await pg.waitForTimeout(500);
            // still
            const boxes = () => pg.evaluate(() => [...document.querySelectorAll('[data-s="main"] button, [data-s="main"] [data-n], [data-s="main"] [data-m]')].map((e) => { const r = e.getBoundingClientRect(), t = document.querySelector('[data-s="main"]').getBoundingClientRect(); return [r.x - t.x, r.y - t.y, r.width, r.height].map((v) => +v.toFixed(2)); }));
            const b0 = await boxes(); await pg.evaluate(() => window.__set("gentle")); await pg.waitForTimeout(300); const b1 = await boxes();
            check("still on a pick", JSON.stringify(b0) === JSON.stringify(b1), b0.map((b, i) => b.map((v, k) => +(b1[i][k] - v).toFixed(2))).filter((d) => d.some(Boolean)));
            await pg.emulateMedia({ contrast: "more" }); await pg.waitForTimeout(250); const b2 = await boxes();
            check("still under more contrast", JSON.stringify(b1) === JSON.stringify(b2), b1.map((b, i) => b.map((v, k) => +(b2[i][k] - v).toFixed(2))).filter((d) => d.some(Boolean)));
            await pg.emulateMedia({ contrast: "no-preference" }); await pg.evaluate(() => window.__set("smooth")); await pg.waitForTimeout(300);
            // ring: clip the group at its own box, focus from the keyboard
            await pg.evaluate(() => { document.querySelector('[data-s="main"] button').parentElement.style.contain = "paint"; });
            await T("main", "smooth").focus(); await pg.keyboard.press("ArrowRight"); await pg.keyboard.press("ArrowLeft"); await pg.waitForTimeout(300);
            const { b, at } = await shot(T("main", "smooth"), 8);
            const ringAt = { left: at(b.x - 3, b.y + b.height / 2), top: at(b.x + b.width / 2, b.y - 3), right: at(b.x + b.width + 2.5, b.y + b.height / 2), bottom: at(b.x + b.width / 2, b.y + b.height + 2.5) }, plate = at(b.x - 7, b.y + b.height / 2);
            const need = await pg.evaluate(() => getComputedStyle(document.querySelector('[data-s="main"] button')).outlineStyle);
            check("ring whole", Object.values(ringAt).every((c) => cr(c, plate) >= 3), { ringAt, plate, need });
            // keys
            const on = (s) => pg.evaluate((s) => { const r = document.querySelector(`[data-s="${s}"]`); return { on: [...r.querySelectorAll('[aria-checked="true"],[aria-pressed="true"]')].map((e) => e.dataset.t).join(), focus: document.activeElement?.dataset?.t ?? document.activeElement?.getAttribute("role"), stops: r.querySelectorAll('button[tabindex="0"]').length }; }, s);
            const walk = async (s, start, keys) => { await T(s, start).focus(); const got = []; for (const k of keys) { await pg.keyboard.press(k); got.push((await on(s)).on); } return got; };
            const a = await walk("main", "smooth", ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "End", "Home"]);
            check("keys, the grid", a.join() === "bouncy,gentle,snappy,smooth,gentle,smooth", a);
            const c = await walk("curves", "ease-in-sine", ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowUp"]);
            check("keys, across headings", c.join() === "ease-in-out-sine,ease-in-cubic,ease-in-out-cubic,ease-in-cubic", c);
            const m = await walk("multiple", "smooth", ["ArrowRight", "Space", "ArrowDown", "Enter"]);
            check("keys, several", m.join("|") === "smooth|smooth,snappy|smooth,snappy|smooth,snappy,gentle", m);
            await T("none", "smooth").focus(); await pg.keyboard.press("Space"); const n1 = await on("none"); check("Space chooses the first", n1.on === "smooth" && n1.stops === 1, n1);
            await pg.evaluate(() => window.__reverse()); await T("none", "gentle").focus(); await pg.keyboard.press("ArrowRight"); const n2 = await on("none"); check("keys after a reorder", n2.on === "bouncy", n2);
            await pg.locator('[data-s="slider"] [role="slider"]').nth(1).focus(); await pg.keyboard.press("ArrowRight"); await pg.keyboard.press("ArrowDown"); const sl = await on("slider");
            check("a Slider beside a tile keeps its arrows", sl.on === "smooth" && sl.focus === "slider", sl);
            // line
            const line = await pg.evaluate(() => ["line", "line-icon", "today"].map((s) => { const host = document.querySelector(`[data-s="${s}"]`); const w = host.getBoundingClientRect(); return [...host.querySelectorAll("button")].map((b) => { const r = b.getBoundingClientRect(); const lab = [...b.children].find((c) => c.tagName !== "svg"); return { s, h: r.height, rung: parseFloat(getComputedStyle(b).minBlockSize), inside: r.right <= w.right + 0.5 && r.left >= w.left - 0.5, rows: (() => { const g = document.createRange(); g.selectNodeContents(b); return new Set([...g.getClientRects()].filter((q) => q.width > 1).map((q) => Math.round(q.top / 6))).size; })(), cut: lab ? lab.scrollWidth > lab.clientWidth && getComputedStyle(lab).textOverflow === "ellipsis" : false }; }); }));
            check("line held", [line[0][0], line[0][1], line[1][0]].every((l) => l.h === l.rung && l.inside && l.cut) && !line[1][1].cut, line.slice(0, 2));
            check("unset still wraps", line[2][0].rows > 1 && line[2][0].inside, line[2]);
            const label = await pg.evaluate(async () => { const t = () => [...document.querySelectorAll('[data-s="relabel"] button')].map((e) => e.textContent.trim()).join(); const was = t(); await window.__french(true); await new Promise((r) => setTimeout(r, 100)); const now = t(); await window.__french(false); const b = document.querySelector('[data-s="branch"] button'), s = b.querySelector("span"); return { was, now, h: b.getBoundingClientRect().height, rung: parseFloat(getComputedStyle(b).minBlockSize), cut: !!s && s.scrollWidth > s.clientWidth }; });
            check("line relabels", label.was === "Yes,No" && label.now === "Oui,Non", label);
            check("line holds a template's text", label.h === label.rung && label.cut, label);
            const raw = await pg.evaluate(() => Object.fromEntries(["line", "unset"].map((k) => [k, [...document.querySelectorAll(`[data-s="raw-${k}"] button`)].map((e) => { const s = e.querySelector("span"); return { text: e.textContent, spans: e.querySelectorAll("span").length, h: e.getBoundingClientRect().height, rung: parseFloat(getComputedStyle(e).minBlockSize), cut: !!s && s.scrollWidth > s.clientWidth }; })])));
            check("line draws a render function's fragment", raw.line.length === 3 && raw.line.every((l, i) => l.text && l.text === raw.unset[i].text && l.spans === 1 && l.h === l.rung) && raw.line[2].cut, raw);
            await pg.evaluate(() => window.__move()); await pg.waitForTimeout(400); const mv = {}; for (const s of ["wrapped", "animated"]) { await T(s, "m2").focus(); await pg.keyboard.press("ArrowRight"); const one = (await on(s)).on; await pg.keyboard.press("ArrowRight"); const two = await on(s); mv[s] = [one, two.on, two.focus, two.stops].join(); }
            check("keys after a reorder in a wrapper", mv.wrapped === "m1,m3,m3,1", mv.wrapped); check("keys after a reorder in a TransitionGroup", mv.animated === "m1,m3,m3,1", mv.animated);
            await pg.evaluate(() => window.__shut(true)); const fold = []; for (const [t, k] of [["h1", "ArrowUp"], ["h1", "ArrowDown"], ["h2", "ArrowRight"], ["h1", "End"]]) { await T("folded", t).focus(); await pg.keyboard.press(k); fold.push((await on("folded")).on); } await pg.evaluate(() => window.__shut(false));
            check("keys, a family folded away", fold.join() === "h2,h2,h1,h2", fold);
            // forced colours and motion, one cell a scheme
            if (width === 1440 && !coarse) for (const reducedMotion of ["no-preference", "reduce"]) {
                await pg.emulateMedia({ reducedMotion }); await pg.evaluate(() => window.__set("smooth")); await pg.waitForTimeout(400);
                const run = (act) => pg.evaluate(async (act) => {
                    const root = document.querySelector('[data-s="main"]'); const nodes = [...root.querySelectorAll("button")];
                    const cv = document.createElement("canvas"); cv.width = cv.height = 1; const g = cv.getContext("2d", { willReadFrequently: true }); const px = (v) => v.replace(/(?:rgba?|oklab|oklch|color)\([^()]*\)/g, one); const one = (v) => { g.clearRect(0, 0, 1, 1); g.fillStyle = v; g.fillRect(0, 0, 1, 1); const d = [...g.getImageData(0, 0, 1, 1).data]; return d[3] ? d.join() : "clear"; };
                    const props = ["borderTopColor", "backgroundColor", "color", "opacity", "transform", "scale", "translate", "borderTopStyle", "boxShadow", "backgroundImage", "borderTopWidth"];
                    const read = () => nodes.flatMap((n) => [null, "::before", "::after"].flatMap((p) => { const s = getComputedStyle(n, p); return p && s.content === "none" ? [] : props.map((k) => `${n.dataset.t}${p ?? ""} ${k}|${px(s[k])}`); }));
                    const before = read(); let first, anims; const zero = () => { first = read(); anims = root.getAnimations({ subtree: true }); };
                    if (/^hover/.test(act)) { const n = nodes.find((x) => x.dataset.t === act.split(" ")[1]); const seen = new Promise((r) => n.addEventListener("pointerenter", () => { zero(); r(); }, { once: true })); window.__armed = true; await seen; window.__armed = false; }
                    else { if (act === "pick") await window.__set("gentle"); else if (/valid/.test(act)) await window.__bad(act === "invalid"); else await window.__off(act === "off"); zero(); }
                    const moved = anims.map((x) => ({ el: `${x.effect.target.dataset?.t ?? x.effect.target.tagName}${x.effect.pseudoElement ?? ""}`, prop: x.transitionProperty ?? x.animationName, ms: x.effect.getComputedTiming().duration }));
                    // worst share of the travel one 60 Hz frame takes, off the eased progress
                    let share = 0; for (const x of anims) { x.pause(); const d = x.effect.getComputedTiming().duration; let last = 0; for (let t = 0; t <= d; t += 1000 / 60) { x.currentTime = t; const p = x.effect.getComputedTiming().progress ?? 1; share = Math.max(share, Math.abs(p - last)); last = p; } share = Math.max(share, 1 - last); }
                    anims.forEach((x) => x.finish()); await new Promise((r) => requestAnimationFrame(() => r()));
                    return { cut: first.filter((v, i) => v !== before[i]), moved, share: +share.toFixed(2) };
                }, act);
                for (const act of ["pick", "invalid", "valid", "off", "back", "hover snappy", "hover gentle"]) {
                    if (/^hover/.test(act)) { await pg.mouse.move(0, 0); await pg.waitForTimeout(250); }
                    const going = run(act); if (/^hover/.test(act)) { await pg.waitForFunction(() => window.__armed); await T("main", act.split(" ")[1]).hover(); }
                    const g = await going; const legs = new Set(g.moved.map((x) => x.prop));
                    check(`G-2 ${act} ${reducedMotion}`, g.moved.length > 0 && !g.moved.some((x) => /transform|scale|translate|width|height|inset|padding|margin/.test(x.prop)) && g.moved.every((x) => x.ms <= 200), [...legs]);
                    check(`G-5 ${act} ${reducedMotion}`, g.moved.length > 0 && g.cut.length === 0 && g.share <= 0.4 && (reducedMotion === "reduce" ? g.moved.every((x) => x.ms <= 150) : g.moved.every((x) => x.ms >= 167)), { cut: g.cut, share: g.share, ms: [...new Set(g.moved.map((x) => x.ms))] });
                    if (act === "pick") check(`G-3 ${act} ${reducedMotion}`, new Set(g.moved.filter((x) => x.el.startsWith("gentle")).map((x) => (x.el.includes("::") ? "layer" : "colour"))).size <= 2, g.moved.filter((x) => x.el.startsWith("gentle")));
                }
                await pg.evaluate(() => window.__set("smooth")); await pg.waitForTimeout(300);
            }
            if (o.engine === "chromium" && !coarse) { const cdp = await ctx.newCDPSession(pg); await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value: "reduce" }, { name: "prefers-color-scheme", value: scheme }] }); await pg.mouse.move(0, 0); await pg.waitForTimeout(300); await st("rest, reduced transparency", T("page", "snappy")); await st("selected, reduced transparency", T("page", "smooth"), true); await fill("selected, reduced transparency", T("page", "smooth"), 0.08); await hover(T("page", "smooth")); await st("hover, selected, reduced transparency", T("page", "smooth"), true); await pg.mouse.move(0, 0); await cdp.send("Emulation.setEmulatedMedia", { features: [] }); await cdp.detach(); await pg.waitForTimeout(200); }
            /* Chromium alone: WebKit matches the query and forces no colour */ if (o.engine === "chromium" && width === 1440 && !coarse) { await pg.emulateMedia({ forcedColors: "active", reducedMotion: "no-preference" }); await pg.waitForTimeout(300); const f = await edges(T("tooltip", "smooth")), q = await edges(T("tooltip", "snappy")); check("forced colours, a 2px perimeter on the chosen alone", pxMin(f) >= 2 && Object.values(q).every((s) => s.px < 2), { chosen: Object.values(f).map((s) => [s.px, s.peak]), other: Object.values(q).map((s) => s.px) }); await pg.emulateMedia({ forcedColors: "none" }); await pg.waitForTimeout(200); }
            check("no page error", errors.length === 0, errors);
            if (o.shots) { await pg.evaluate(() => document.activeElement?.blur()); await pg.waitForTimeout(400); await pg.screenshot({ path: `${L}/captures/${o.label}-${o.engine}-${cell.replaceAll(" ", "-")}.png`, fullPage: true }); }
        } catch (e) { out.push({ cell, name: "ran to the end", ok: false, got: String(e).slice(0, 300) }); console.log(`FAIL ${cell} ran to the end: ${String(e).slice(0, 300)}`); } finally { await ctx.close(); }
    }
} finally { await browser.close(); server.close(); }
writeFileSync(`${L}/readings/tile-${o.label}-${o.engine}.json`, JSON.stringify({ at: new Date().toString(), engine: o.engine, label: o.label, out }, null, 1));
const bad = out.filter((r) => !r.ok).length; console.log(`${bad ? "FAIL" : "PASS"} ${o.label} ${o.engine}: ${out.length - bad}/${out.length}`); process.exit(bad ? 1 : 0);
