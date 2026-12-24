// place.mjs <demo dist> <label> [chromium|webkit] [css]: how far a primary and a secondary Button stand from the
// ground they are on, in OKLab: over the demo's own ground at twelve places on three routes, on a Card, in a Popover-like
// quiet plate, light and dark, 1440 and 390; and the label's contrast at rest, hovered and pressed. One browser, a context a cell.
import fs from "node:fs"; import path from "node:path";
import { chromium, webkit, dE, hex, mean, ratio, read, serve } from "../w/material/witness/lib.mjs";
const [, , dist, label, engine = "chromium", css = ""] = process.argv; const HERE = path.dirname(new URL(import.meta.url).pathname);
const S = await serve(dist); const b = await (engine === "webkit" ? webkit : chromium).launch(engine === "webkit" ? {} : { args: ["--force-color-profile=srgb"] }); const rows = [];
try {
  for (const theme of ["light", "dark"]) for (const width of [1440, 390]) for (const route of ["/display/buttons", "/forms/select", "/dock/nav"]) {
    const ctx = await b.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, colorScheme: theme, reducedMotion: "reduce" });
    try {
      const p = await ctx.newPage(); await p.addInitScript((t) => { try { localStorage.setItem("vueuse-color-scheme", t); } catch {} }, theme);
      await p.goto(S.base + "/display/buttons"); await p.waitForSelector("main .button[data-emphasis=primary]", { timeout: 20000 });
      const html = await p.evaluate(() => ["primary", "secondary"].map((e) => { const x = [...document.querySelectorAll(`main .button[data-emphasis=${e}]`)].find((q) => q.textContent.trim() && !q.disabled && q.dataset.tone !== "destructive"); return x.outerHTML; }));
      if (route !== "/display/buttons") { await p.goto(S.base + route); await p.waitForSelector("main h1", { timeout: 20000 }); }
      if (css) await p.addStyleTag({ content: css }); await p.waitForTimeout(1200);
      await p.evaluate(([html, w]) => {
        document.querySelector("main").style.visibility = "hidden"; document.querySelectorAll(".glass-dock").forEach((e) => (e.style.visibility = "hidden"));
        const put = (host, i, x, y) => html.forEach((h, k) => { const d = document.createElement("div"); d.dataset.at = `${i}`; d.dataset.k = k; d.style.cssText = `position:${host === document.body ? "fixed" : "absolute"};left:${x + k * 170}px;top:${y}px;z-index:50`; d.innerHTML = h; host.append(d); });
        const xs = w > 600 ? [120, 560, 1050] : [20]; let i = 0; for (const x of xs) for (const y of w > 600 ? [40, 250, 480, 800] : [30, 130, 230, 330, 430, 530, 630, 850]) put(document.body, `page ${i++}`, x, y);
        const card = document.createElement("div"); card.className = "glass-card"; card.style.cssText = `position:fixed;left:${w > 600 ? 500 : 10}px;top:${w > 600 ? 580 : 700}px;width:370px;height:110px;z-index:49;border-radius:16px`; document.body.append(card); put(card, "card", 12, 40);
      }, [html, width]); await p.waitForTimeout(500);
      const shot = async () => read(await p.screenshot());
      const boxes = await p.evaluate(() => [...document.querySelectorAll("[data-at]")].map((d) => { const r = d.querySelector(".button").getBoundingClientRect(); return { at: d.dataset.at, k: +d.dataset.k, x: r.x, y: r.y, w: r.width, h: r.height }; }));
      const on = await shot(); await p.evaluate(() => document.querySelectorAll("[data-at]").forEach((d) => (d.style.visibility = "hidden"))); await p.addStyleTag({ content: "[data-at] * { visibility: hidden !important }" }); await p.waitForTimeout(250); const off = await shot();
      const patch = (im, r) => mean(im, r.x + 5, r.y + r.h / 2 - 5, 6, 10); const by = {};
      for (const r of boxes) { const f = patch(on, r), g = patch(off, r); (by[r.at] ??= {})[r.k ? "s" : "p"] = { f, g, d: dE(f, g) }; }
      for (const [at, { p: a, s }] of Object.entries(by)) { const row = { theme, width, route, at, ground: hex(a.g), primary: hex(a.f), secondary: hex(s.f), dP: a.d, dS: s.d, apart: dE(a.f, s.f), pass: a.d >= s.d }; rows.push(row); }
    } finally { await ctx.close(); }
  }
  // The label on the plate, by state.
  for (const theme of ["light", "dark"]) { const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme, reducedMotion: "reduce" }); try {
    const p = await ctx.newPage(); await p.addInitScript((t) => localStorage.setItem("vueuse-color-scheme", t), theme); await p.goto(S.base + "/display/buttons"); await p.waitForSelector("main .button"); if (css) await p.addStyleTag({ content: css }); await p.waitForTimeout(900);
    for (const tone of ["", "destructive"]) for (const e of ["primary", "secondary"]) { const l = p.locator(`main .button[data-emphasis=${e}]${tone ? `[data-tone=${tone}]` : ":not([data-tone=destructive])"}`).first(), r = await l.boundingBox(); const o = {}, inkOf = () => l.evaluate((el) => { const c = document.createElement("canvas").getContext("2d"); c.fillStyle = getComputedStyle(el).color; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3); }); const cr = {};
      const at = async (k) => { o[k] = mean(read(await p.screenshot()), r.x + 5, r.y + r.height / 2 - 5, 6, 10); cr[k] = ratio(o[k], await inkOf()); }; await at("rest"); await l.hover(); await p.waitForTimeout(450); await at("hover"); await p.mouse.down(); await p.waitForTimeout(450); await at("press"); await p.mouse.move(5, 5); await p.mouse.up(); await p.waitForTimeout(300);
      rows.push({ theme, words: `${tone} ${e}`, fill: hex(o.rest), ...cr, step: dE(o.rest, o.hover), pass: Math.min(...Object.values(cr)) >= 4.5 }); }
  } finally { await ctx.close(); } }
} finally { await b.close(); S.close(); }
fs.mkdirSync(`${HERE}/../readings/place`, { recursive: true }); fs.writeFileSync(`${HERE}/../readings/place/${label}-${engine}.json`, JSON.stringify(rows).replaceAll("},{", "},\n{"));
for (const theme of ["light", "dark"]) { const q = rows.filter((r) => r.theme === theme && r.at); for (const w of ["page", "card"]) { const c = q.filter((r) => r.at.startsWith(w)); const m = (k, f) => f(...c.map((r) => r[k])).toFixed(3); console.log(`${label} ${engine} ${theme} ${w}: ${c.filter((r) => r.pass).length}/${c.length} primary at least as far; primary ${m("dP", Math.min)}..${m("dP", Math.max)} secondary ${m("dS", Math.min)}..${m("dS", Math.max)} apart ${m("apart", Math.min)} worst ${Math.min(...c.map((r) => r.dP - r.dS)).toFixed(3)} e.g. ${c[0].ground} ${c[0].primary} ${c[0].secondary}`); } }
for (const r of rows.filter((r) => r.words)) console.log(label, engine, r.theme, r.words, r.fill, r.rest, r.hover, r.press, "step", r.step, r.pass ? "pass" : "FAIL");
