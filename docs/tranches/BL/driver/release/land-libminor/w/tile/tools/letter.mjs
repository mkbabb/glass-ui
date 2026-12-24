// letter.mjs: value.js's strip as the letter writes it, beside the strip it has today: the
// two layouts, the scroll to the chosen tile, the arrows, the ring's room. Chromium.
import { createRequire } from "node:module"; import { dirname, resolve } from "node:path"; import { fileURLToPath } from "node:url"; import { serve } from "./serve.mjs";
const L = resolve(dirname(fileURLToPath(import.meta.url)), ".."); const b = await createRequire(`${L}/trees/t/package.json`)("playwright").chromium.launch(); const s = await serve(`${L}/trees/dist-letter`); let bad = 0;
const check = (n, ok, got) => { bad += !ok; console.log(ok ? "PASS" : "FAIL", n, JSON.stringify(got)); };
try { const c = await b.newContext({ viewport: { width: 760, height: 1100 }, deviceScaleFactor: 2 }); try { const p = await c.newPage(); const err = []; p.on("pageerror", (e) => err.push(e.message)); await p.goto(`http://127.0.0.1:${s.address().port}/`); await p.waitForFunction(() => window.__ready);
    const lay = () => p.evaluate(() => Object.fromEntries([300, 640].map((w) => [w, Object.fromEntries(["today", "tile"].map((k) => { const r = document.querySelector(`[data-w="${w}"][data-k="${k}"]`), o = r.getBoundingClientRect(), fs = [...r.querySelectorAll(".strip-family")].map((f) => f.getBoundingClientRect()); const t = r.querySelector('[data-specimen="' + window.__get() + '"]').getBoundingClientRect(); return [k, { rows: new Set(fs.map((f) => Math.round(f.top))).size, first: Math.round(fs[0].width), h: Math.round(o.height), scrolled: Math.round(r.scrollLeft), seen: t.left >= o.left - 1 && t.right <= o.right + 1 }]; }))])));
    await p.waitForTimeout(400); let l = await lay();
    check("narrow, one scrolling line, the chosen tile in view", l[300].tile.rows === 1 && l[300].tile.seen && l[300].tile.scrolled, l[300]);
    check("wide, the same grid of families", l[640].tile.rows === l[640].today.rows, l[640]);
    await p.evaluate(() => window.__pick("linear")); await p.waitForTimeout(300); l = await lay(); check("a change of curve scrolls to it", l[300].tile.seen && l[300].tile.scrolled < 10, l[300].tile);
    await p.locator('[data-w="640"][data-k="tile"] [data-specimen="linear"]').focus(); await p.keyboard.press("ArrowRight"); check("an arrow applies the next curve", (await p.evaluate(() => window.__get())) === "ease", await p.evaluate(() => window.__get()));
    const role = await p.evaluate(() => { const g = document.querySelector('[data-k="tile"] [role="radiogroup"]'); return [g?.getAttribute("aria-label"), getComputedStyle(g).display, document.querySelectorAll('[data-w="640"][data-k="tile"] button[tabindex="0"]').length]; }); check("one radio group, one tab stop", role[0] === "Easing curve specimens" && role[2] === 1, role);
    check("no page error", !err.length, err); await p.waitForTimeout(500); await p.screenshot({ path: `${L}/captures/letter-strip.png` });
} finally { await c.close(); } } finally { await b.close(); s.close(); } process.exit(bad ? 1 : 0);
