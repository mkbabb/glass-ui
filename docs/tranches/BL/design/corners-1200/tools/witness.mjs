// witness.mjs --dist <trees/dist-label> --api old|new --engine chromium|webkit --label <name> [--cells parts,theme,twelve]
//   [--schemes light,dark] [--widths 390,1440]
// The corners lane's witness over one built tree. One browser; one context a cell, each closed in a `finally`.
// Writes readings/<label>-<engine>.json; exit 1 when a cell is red.
//   parts   the harness page: a wrapped Button, toggle item and strip and a vertical strip, fine and coarse pointers,
//           at the default theme and under the stadium line; the Chip's shapes and kinds; the Card's two pads; the
//           elevation shadows; `remove` after the leave, with and without Reduce Motion
//   own     a list that keeps a leave of its own, under the very rules MIGRATION and the letters give: `remove` at once, and the
//           frames after it. `--own old` reads the rule round 2 gave, which is red
//   marks   a selected Chip that is both, under more contrast and forced colours: one mark, and the ring, on its root
//   theme   every page of the demo under a theme of the three role tokens at 3, 9 and 17 px: each control, mark and
//           surface reads its role's value
//   open    every page under the same theme: each dialog, sheet, popover, menu, Select list, hint and toast it opens
//   twelve  every page of the demo at the default theme: no computed corner of 12 px outside a dock, but a round end 24 px tall
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const opt = { dist: "", api: "new", engine: "chromium", label: "x", cells: "parts,own,marks,theme,open,twelve", own: "new", schemes: "light,dark", widths: "390,1440" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const CELLS = opt.cells.split(","), SCHEMES = opt.schemes.split(","), WIDTHS = opt.widths.split(",").map(Number);
const classify = readFileSync(resolve(HERE, "classify.js"), "utf8").trim().replace(/;$/, "");
const out = { label: opt.label, engine: opt.engine, at: new Date().toString(), cells: {} };
let red = 0;
const rule = (key, checks, reading) => {
    const fails = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => k);
    if (fails.length) red++;
    out.cells[key] = { green: !fails.length, fails, reading };
    console.log(`${fails.length ? "RED  " : "green"} ${key}${fails.length ? "  " + fails.slice(0, 12).join("; ") : ""}`);
};
const server = await serve(resolve(HERE, "..", opt.dist));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await pw[opt.engine].launch();
const cell = async ({ w, scheme, coarse = false, reduce = false, css = "", media = {} }, fn) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme, hasTouch: coarse, isMobile: coarse && opt.engine === "chromium", reducedMotion: reduce ? "reduce" : "no-preference", ...media });
    try {
        const page = await ctx.newPage();
        if (css) await page.addInitScript((css) => addEventListener("DOMContentLoaded", () => { const s = document.createElement("style"); s.textContent = css; document.head.append(s); }), css);
        page.setDefaultTimeout(30000);
        return await fn(page);
    } finally { await ctx.close(); }
};
const harness = async (page, scheme) => {
    await page.goto(`${base}/?c=corners&api=${opt.api}&scheme=${scheme}`);
    await page.waitForFunction(() => window.__ready === true);
};
const parts = (page) => page.evaluate(() => {
    const r = (el) => { const c = getComputedStyle(el), b = el.getBoundingClientRect(); return Math.round(Math.min(parseFloat(c.borderTopLeftRadius), b.width / 2, b.height / 2) * 100) / 100; };
    const q = (c) => document.querySelector(`[data-cell="${c}"]`);
    const tabs = (c) => [...q(c).querySelectorAll(".segmented-tab, .segmented-indicator")].map((e) => ({ r: r(e), h: Math.round(e.getBoundingClientRect().height) }));
    const box = (e) => ({ r: r(e), h: Math.round(e.getBoundingClientRect().height), shape: e.getAttribute("data-shape") });
    const chips = {};
    for (const e of document.querySelectorAll('[data-sec="chips"] .glass-chip')) {
        const k = [...e.classList].find((c) => c.startsWith("cell-")).slice(5), c = getComputedStyle(e);
        chips[k] = { r: r(e), w: Math.round(e.getBoundingClientRect().width), h: Math.round(e.getBoundingClientRect().height), tag: e.tagName, attrs: ["data-mode", "data-selectable", "data-action", "data-removable"].filter((a) => e.hasAttribute(a)), pressed: e.getAttribute("aria-pressed") ?? e.querySelector("[aria-pressed]")?.getAttribute("aria-pressed") ?? null, buttons: e.querySelectorAll("button").length, clear: ((a, b) => !a || !b || (a = a.getBoundingClientRect(), b = b.getBoundingClientRect(), a.width > 5 && (a.right <= b.left + 1 || a.bottom <= b.top + 1)))(e.querySelector(".glass-chip__content"), e.querySelector(".glass-chip__remove")), nested: !!e.querySelector("button button") || (e.tagName === "BUTTON" && !!e.querySelector("button")), glyph: ((g) => g && ((b) => [b.width, b.height].map((x) => Math.round(x * 10) / 10))(g.getBoundingClientRect()))(e.querySelector("svg")), centred: ((g) => !g || ((a, b) => Math.abs((a.top + a.bottom - b.top - b.bottom) / 2) < 1)(g.getBoundingClientRect(), e.getBoundingClientRect()))(e.querySelector("svg")), tint: c.backgroundImage, bg: c.backgroundColor, ink: c.color, op: c.opacity,
            hit: [...(e.tagName === "BUTTON" ? [e] : []), ...e.querySelectorAll("button")].map((b) => { const x = b.getBoundingClientRect(); return [Math.round(x.width), Math.round(x.height)]; }) };
    }
    const cards = Object.fromEntries(["card", "card-room", "card-sm", "card-room-sm"].map((c) => { const e = q(c), s = getComputedStyle(e); return [c, { r: r(e), pad: s.getPropertyValue("--card-pad"), px: (() => { const b = document.createElement("i"); b.style.cssText = "position:absolute;display:block;inline-size:var(--card-pad)"; e.append(b); const x = Math.round(b.getBoundingClientRect().width * 10) / 10; b.remove(); return x; })(), attr: e.getAttribute("data-pad") }]; }));
    const shadows = Object.fromEntries([...document.querySelectorAll('[data-sec="shadows"] i')].map((e) => [e.dataset.cell, getComputedStyle(e).boxShadow]));
    return { wrap: { button: box(q("wrap-button")), toggle: box(q("wrap-toggle")), toggle2: box(q("wrap-toggle-2")), strip: tabs("wrap-strip"), vertical: tabs("vertical-strip") }, chips, cards, shadows, coarse: matchMedia("(pointer: coarse)").matches };
});
try {
    if (CELLS.includes("parts")) for (const scheme of SCHEMES) for (const w of WIDTHS) for (const coarse of [false, true]) {
        const at = `${w} ${scheme} ${coarse ? "coarse" : "fine"}`;
        const d = await cell({ w, scheme, coarse }, async (p) => { await harness(p, scheme); return parts(p); });
        const near = (a, b) => Math.abs(a - b) < 0.3;
        rule(`wrap ${at}`, {
            "pointer as asked": d.coarse === coarse,
            "each wraps": [d.wrap.button, d.wrap.toggle].every((x) => x.h > 36),
            "6 px, every one": [d.wrap.button, d.wrap.toggle, d.wrap.toggle2, ...d.wrap.strip, ...d.wrap.vertical].every((x) => near(x.r, 6)),
            "no shape written on them": [d.wrap.button, d.wrap.toggle, d.wrap.toggle2].every((x) => x.shape === null),
        }, d.wrap);
        const c = d.chips, kinds = ["static", "selectable-off", "selectable-on", "action", "removable", "both-off", "both-on"];
        const need = { static: [], "selectable-off": ["data-selectable"], "selectable-on": ["data-selectable"], action: ["data-action"], removable: ["data-removable"], "both-off": ["data-selectable", "data-removable"], "both-on": ["data-selectable", "data-removable"] };
        const checks = {};
        for (const s of ["rounded", "icon", "cell"]) for (const k of kinds) {
            const x = c[`${s}-${k}`];
            checks[`${s} ${k} there`] = !!x;
            if (!x) continue;
            checks[`${s} ${k} corner`] = near(x.r, Math.min(s === "cell" ? 10 : 6, x.h / 2));
            checks[`${s} ${k} attributes`] = JSON.stringify(x.attrs) === JSON.stringify(need[k]);
            checks[`${s} ${k} pressed`] = x.pressed === ({ "selectable-off": "false", "selectable-on": "true", "both-off": "false", "both-on": "true" }[k] ?? null);
            checks[`${s} ${k} its content clear of the remove button`] = !/removable|both/.test(k) || x.clear;
            if (s === "icon") {
                checks[`icon ${k} glyph as the static Chip's`] = !!x.glyph && x.glyph[0] > 8 && x.glyph[0] === x.glyph[1] && JSON.stringify(x.glyph) === JSON.stringify(c["icon-static"]?.glyph);
                checks[`icon ${k} glyph on the middle line`] = x.centred;
            }
            checks[`${s} ${k} no button in a button`] = !x.nested;
            checks[`${s} ${k} tint only where nobody presses`] = /gradient/.test(x.tint) === (k === "static" || k === "removable");
        }
        for (const s of ["rounded", "icon", "cell"]) if (c[`${s}-both-on`]) checks[`${s} both paints as selectable does`] = c[`${s}-both-on`].bg === c[`${s}-selectable-on`].bg && c[`${s}-both-on`].ink === c[`${s}-selectable-on`].ink;
        rule(`chips ${at}`, checks, c);
        const k = d.cards;
        rule(`cards ${at}`, {
            "surface corner": Object.values(k).every((x) => near(x.r, 10)),
            "room pads wider": k["card-room"].px > k.card.px && k["card-room-sm"].px > k["card-sm"].px,
            "by data-pad": k["card-room"].attr === "room" && k.card.attr === null,
        }, k);
        if (!coarse) rule(`shadows ${at}`, { "all paint": Object.values(d.shadows).every((x) => x !== "none") }, d.shadows);
        const st = await cell({ w, scheme, coarse, css: ":root{--radius-control:var(--radius-stadium)}" }, async (p) => { await harness(p, scheme); return parts(p); });
        rule(`stadium ${at}`, {
            "a wrapped Button and toggle round by half their height or width": [st.wrap.button, st.wrap.toggle].every((x) => x.r > 12.5),
            "the vertical strip at 16 px or half its tab": st.wrap.vertical.every((x) => near(x.r, Math.min(16, x.h / 2))),
        }, st.wrap);
    }
    if (CELLS.includes("parts")) for (const scheme of SCHEMES) for (const w of WIDTHS) for (const reduce of [false, true]) {
        const d = await cell({ w, scheme, reduce }, async (p) => {
            await harness(p, scheme);
            const run = (id) => p.evaluate((id) => new Promise((done) => {
                const el = document.querySelector(`[data-cell="leave-${id}"], [data-leave="${id}"]`).closest(".glass-chip"), t0 = performance.now(), frames = [];
                el.querySelector(".glass-chip__remove").click();
                el.querySelector(".glass-chip__remove").click();
                const f = () => { if (el.isConnected) { const c = getComputedStyle(el); frames.push([Math.round(performance.now() - t0), +c.opacity, c.scale]); } performance.now() - t0 < 900 ? requestAnimationFrame(f) : done({ frames, log: (window.__log ?? []).filter((l) => l.id === id).map((l) => ({ op: +l.opacity, ms: Math.round(l.at - t0) })), there: el.isConnected }); };
                f();
            }), id);
            return { one: await run("one"), kept: await run("kept"), both: opt.api === "new" ? await run("both") : null };
        });
        const scales = d.one.frames.map((f) => f[2]).filter((s) => s !== "none" && s !== "1");
        rule(`leave ${w} ${scheme}${reduce ? " reduced" : ""}`, {
            ...(d.both && { "a Chip that is both leaves the same way": d.both.log.length === 1 && d.both.log[0].op < 0.02 && d.both.log[0].ms > 50 && d.both.log[0].ms < 250 && d.both.frames.some((f) => f[1] > 0.05 && f[1] < 0.95) && !d.both.there }),
            "said once": d.one.log.length === 1 && d.kept.log.length === 1,
            "after its fade": d.one.log.every((l) => l.op < 0.02) && d.kept.log.every((l) => l.op < 0.02),
            "a fade with frames between": d.one.frames.some((f) => f[1] > 0.05 && f[1] < 0.95),
            "within 250 ms": d.one.log.every((l) => l.ms > 50 && l.ms < 250),
            "gone from its list": !d.one.there,
            "a kept chip comes back": d.kept.there && d.kept.frames.at(-1)[1] === 1,
            [reduce ? "no size moves" : "it shrinks a little"]: reduce ? scales.length === 0 : scales.length > 0,
        }, d);
    }
    if (CELLS.includes("own")) {
        // The rules as they are printed for the sites.
        const css = (file, has) => [...readFileSync(resolve(HERE, "..", file), "utf8").matchAll(/(?:`|```css\n)([^`]*\[data-leaving\][^`]*\{[^`]*\})\n?`/g)].map((m) => m[1]).find((x) => x.includes(has));
        const rules = opt.own === "old"
            ? [".my-chip[data-leaving]{opacity:1;scale:none}", ":is(.edd-place__chip,.svf-search__chip,.svf-docks__chips .glass-chip)[data-leaving]{opacity:1;scale:none}", ".plate-chips__chip[data-leaving]{opacity:1;scale:none}"]
            : [css("MIGRATION-12.0.0.md", ".my-chip"), css("SITES.md", ".svf-docks__chips"), css("SITES.md", ".plate-chips__chip")];
        if (rules.some((x) => !x)) throw new Error("a printed rule was not found");
        for (const scheme of SCHEMES) for (const w of WIDTHS) for (const reduce of [false, true]) {
            const d = await cell({ w, scheme, reduce }, async (p) => {
                await harness(p, scheme);
                await p.addStyleTag({ content: rules.join("\n") });
                await p.waitForTimeout(100);
                const run = (id) => p.evaluate((id) => new Promise((done) => {
                    const el = id === "mine" ? document.querySelector(".my-chip") : document.querySelector(`[data-own="${id}"]`), seat = el.closest(".plate-chips__seat"), t0 = performance.now(), frames = [];
                    el.querySelector(".glass-chip__remove").click();
                    const f = () => { if (el.isConnected) { const c = getComputedStyle(el); frames.push([Math.round(performance.now() - t0), Math.round(c.opacity * (seat ? getComputedStyle(seat).opacity : 1) * 100) / 100, c.scale]); } performance.now() - t0 < 700 ? requestAnimationFrame(f) : done({ frames, said: (window.__own ?? []).filter((l) => l.id === id).map((l) => Math.round(l.at - t0)), there: el.isConnected }); };
                    f();
                }), id);
                const o = {}; for (const id of ["dock", "search", "mine", "seat"]) o[id] = await run(id); return o;
            });
            const checks = {};
            for (const [id, x] of Object.entries(d)) {
                const mid = x.frames.filter((f) => f[1] > 0.05 && f[1] < 0.95);
                checks[`${id} said once, at once`] = x.said.length === 1 && x.said[0] < 40;
                checks[`${id} starts whole`] = x.frames[0][1] > 0.9;
                checks[`${id} fades after the event`] = mid.length >= 3 && x.frames.every((f, i, a) => !i || f[1] <= a[i - 1][1] + 0.01) && x.frames.at(-1)[1] < 0.25;
                checks[`${id} gone`] = !x.there;
            }
            rule(`own ${w} ${scheme}${reduce ? " reduced" : ""}`, checks, { rules, ...d });
        }
    }
    if (CELLS.includes("marks")) for (const [name, media] of [["contrast", { contrast: "more" }], ["forced", { forcedColors: "active" }]]) for (const scheme of SCHEMES) for (const w of WIDTHS) {
        const d = await cell({ w, scheme, media }, async (p) => {
            await harness(p, scheme);
            if (!(await p.evaluate((q) => matchMedia(q).matches, name === "contrast" ? "(prefers-contrast: more)" : "(forced-colors: active)"))) return null;
            const read = () => p.evaluate(() => Object.fromEntries(["rounded", "icon", "cell"].flatMap((s) => ["selectable", "both"].map((k) => {
                const e = document.querySelector(`.mark-${s}-${k}`), t = e.querySelector(".glass-chip__toggle"), f = (x) => { const c = getComputedStyle(x), r = x.getBoundingClientRect(), none = c.outlineStyle === "none" || /^rgba\(.*, 0\)$|\/ 0\)$/.test(c.outlineColor) || c.outlineColor === "transparent"; return { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, border: parseFloat(c.borderTopWidth), outline: none ? "none" : `${c.outlineWidth} ${c.outlineStyle} ${c.outlineColor} at ${c.outlineOffset}` }; };
                return [`${s}-${k}`, { root: f(e), toggle: t && f(t), state: e.getAttribute("data-state") }];
            }))));
            const press = () => p.evaluate(() => { for (const e of document.querySelectorAll('[data-sec="marks"] .glass-chip')) (e.querySelector(".glass-chip__toggle") ?? e).click(); });
            const focused = async () => { const o = {}; for (const s of ["rounded", "icon", "cell"]) for (const k of ["selectable", "both"]) { await p.keyboard.press("Tab"); const seen = await p.evaluate((q) => { const e = document.querySelector(q), t = e.querySelector(".glass-chip__toggle") ?? e; t.focus({ focusVisible: true }); return t.matches(":focus-visible"); }, `.mark-${s}-${k}`); await p.waitForTimeout(250); o[`${s}-${k}`] = { seen, ...(await read())[`${s}-${k}`] }; } await p.evaluate(() => document.activeElement?.blur()); await p.waitForTimeout(250); return o; };
            const off = await read(), offFocus = await focused();
            await press(); await p.waitForTimeout(500);
            return { off, offFocus, on: await read(), onFocus: await focused() };
        });
        if (!d) { console.log(`skip  marks ${name} ${w} ${scheme}: this engine does not emulate it`); continue; }
        const checks = {};
        for (const s of ["rounded", "icon", "cell"]) {
            const x = (st, k) => d[st][`${s}-${k}`];
            checks[`${s} on`] = x("on", "both").state === "on" && x("on", "selectable").state === "on" && x("off", "both").state === "off";
            checks[`${s} its toggle takes no mark`] = ["off", "offFocus", "on", "onFocus"].every((st) => x(st, "both").toggle.border === 0 && x(st, "both").toggle.outline === "none");
            for (const st of ["off", "offFocus", "on", "onFocus"]) checks[`${s} ${st}: its root as a selectable Chip`] = x(st, "both").root.border === x(st, "selectable").root.border && x(st, "both").root.outline === x(st, "selectable").root.outline;
            checks[`${s} marked when on`] = name === "contrast" ? x("on", "both").root.border === 2 : x("on", "both").root.outline.startsWith("2px solid");
            checks[`${s} keyboard focus seen`] = ["offFocus", "onFocus"].every((st) => x(st, "both").seen && x(st, "both").root.outline !== "none" && x(st, "both").root.outline !== x(st.slice(0, -5), "both").root.outline);
            checks[`${s} grows as a selectable Chip`] = ["w", "h"].every((q) => Math.abs(x("on", "both").root[q] - x("off", "both").root[q]) <= Math.max(name === "contrast" ? 4 : 0, x("on", "selectable").root[q] - x("off", "selectable").root[q]) + 0.2);
        }
        rule(`marks ${name} ${w} ${scheme}`, checks, d);
    }
    const crawl = async (w, scheme, css, fn) => cell({ w, scheme, css }, async (p) => {
        await harness(p, scheme);
        const routes = await p.evaluate(() => window.__routes), res = {};
        await p.addInitScript((dark) => { try { localStorage.setItem("vueuse-color-scheme", dark ? "dark" : "light"); } catch {} }, scheme === "dark");
        for (const r of routes) {
            await p.goto(base + r, { waitUntil: "load" });
            await p.waitForTimeout(450);
            res[r] = await fn(p);
        }
        return res;
    });
    if (CELLS.includes("theme")) for (const scheme of SCHEMES) for (const w of WIDTHS) {
        const d = await crawl(w, scheme, ":root{--radius-mark:3px;--radius-control:9px;--radius-surface:17px}", (p) => p.evaluate(`(${classify})({control:9,mark:3,surface:17})`));
        const bad = [], n = { control: 0, mark: 0, surface: 0, row: 0, round: 0 };
        for (const [r, { rows }] of Object.entries(d)) for (const x of rows) { if (x.dock) continue; n[x.role]++; if (!x.ok && x.role !== "round") bad.push(`${r} ${x.role} ${x.cls} ${x.r.join("/")} want ${x.want}`); }
        const others = {};
        for (const [r, { other }] of Object.entries(d)) for (const [k] of Object.entries(other)) (others[k] ??= []).push(r);
        rule(`theme ${w} ${scheme}`, { "every reader": !bad.length, "each role met": n.control > 50 && n.mark > 5 && n.surface > 20 }, { pages: Object.keys(d).length, n, bad: [...new Set(bad)], others: Object.keys(others) });
    }
    if (CELLS.includes("open")) for (const scheme of SCHEMES) for (const w of WIDTHS) {
        const read = `(${classify})({control:9,mark:3,surface:17})`, seen = {}, bad = new Set();
        const take = async (p, r) => {
            const { rows } = await p.evaluate(read);
            for (const x of rows) {
                if (x.dock || !/-content$|^toast$/.test(x.slot)) continue;
                (seen[x.slot] ??= new Set()).add(r);
                if (!x.ok) bad.add(`${r} ${x.slot} ${x.cls} ${x.r.join("/")} want ${x.want}`);
            }
        };
        await crawl(w, scheme, ":root{--radius-mark:3px;--radius-control:9px;--radius-surface:17px}", async (p) => {
            const r = new URL(p.url()).pathname, doors = p.locator('[aria-haspopup]:visible:not(.glass-dock *), [role=combobox]:visible:not(.glass-dock *)');
            await p.waitForTimeout(500); await take(p, r); // the overlay pages open theirs as they load
            await p.keyboard.press("Escape"); await p.waitForTimeout(500);
            for (let i = 0, n = Math.min(await doors.count(), 4); i < n; i++) {
                if (!(await doors.nth(i).click({ timeout: 2000 }).then(() => true, () => false))) continue;
                await p.waitForTimeout(700); await take(p, r);
                await p.keyboard.press("Escape"); await p.waitForTimeout(500);
            }
            if (r.endsWith("/toast")) { await p.locator(".toast-stage button").first().click(); await p.waitForTimeout(700); await take(p, r); }
            if (r.endsWith("/tooltip")) { await p.keyboard.press("Tab"); for (let i = 0; i < 25 && !(await p.locator("[data-slot=tooltip-content]").count()); i++) { await p.keyboard.press("Tab"); await p.waitForTimeout(60); } await p.waitForTimeout(700); await take(p, r); }
        });
        rule(`open ${w} ${scheme}`, { "every plate that opens": !bad.size, ...Object.fromEntries(["dialog-content", "sheet-content", "popover-content", "menu-content", "select-content", "tooltip-content", "toast"].map((k) => [`${k} met`, !!seen[k]])) }, { bad: [...bad], seen: Object.fromEntries(Object.entries(seen).map(([k, v]) => [k, [...v]])) });
    }
    if (CELLS.includes("twelve")) for (const scheme of SCHEMES) for (const w of WIDTHS) {
        const d = await crawl(w, scheme, "", (p) => p.evaluate(() => { const o = {}; for (const e of document.querySelectorAll("body *")) { if (e.closest(".glass-dock")) continue; const b = e.getBoundingClientRect(), c = getComputedStyle(e); if (b.width < 1 || c.borderTopLeftRadius !== "12px" || 12 >= Math.min(b.width, b.height) / 2 - 0.5) continue; const k = (e.getAttribute("class") ?? e.tagName).split(/\s+/).slice(0, 3).join("."); o[k] = (o[k] ?? 0) + 1; } return o; }));
        const hits = Object.fromEntries(Object.entries(d).filter(([, o]) => Object.keys(o).length));
        rule(`twelve ${w} ${scheme}`, { "none": !Object.keys(hits).length }, { pages: Object.keys(d).length, hits });
    }
} finally { await browser.close(); server.close(); writeFileSync(resolve(HERE, "../readings", `${opt.label}-${opt.engine}.json`), JSON.stringify(out, null, 1)); }
console.log(`${red ? "RED" : "GREEN"} ${red} of ${Object.keys(out.cells).length}`);
process.exitCode = red ? 1 : 0;
