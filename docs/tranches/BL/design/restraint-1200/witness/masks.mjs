// masks.mjs <build> [chromium|webkit]: glass controls a site paints itself, under the site's own rules, and glass's own beside them, at rest, hovered
// and pressed, light and dark, with motion and under Reduce Motion. A site's control is red when a press past the hover moves fewer than 8 of 255 of
// its ground, when it scales or moves, when anything changes outside its box, when the first or last 2 px of it take the press by more than 3 of 255
// otherwise than the rest (a ring, a second edge), or when the press lands or leaves in one frame. The colours of glass's own go to readings/moves-*.json
// for moves.mjs. ONLY names the pages: sites, page, card, grey. One browser, a context a page.
import fs from "node:fs"; import path from "node:path"; import { HERE, chromium, read, serve, webkit } from "./lib.mjs";
const [label, engine = "chromium"] = process.argv.slice(2), S = await serve(path.join(HERE, "builds", label)), out = []; let red = 0, n = 0;
const b = await (engine === "webkit" ? webkit : chromium).launch();
const px = (m, x, y) => { const k = (m.width * Math.round(y) + Math.round(x)) << 2; return [m.data[k], m.data[k + 1], m.data[k + 2]]; }, far = (p, q) => Math.max(...p.map((v, i) => Math.abs(v - q[i])));
try { for (const theme of ["light", "dark"]) for (const motion of ["no-preference", "reduce"]) for (const part of (process.env.ONLY ?? "sites,page,card,grey").split(",")) { if (part !== "sites" && motion === "reduce") continue;
  const c = await b.newContext({ viewport: { width: 1200, height: 900 }, reducedMotion: motion, colorScheme: theme }); try { const p = await c.newPage(); p.on("pageerror", (e) => { red++; console.log("PAGE ERROR", e.message); });
  await p.goto(`${S.base}/?scene=masks&part=${part}&theme=${theme}`); await p.waitForFunction(() => window.__ready); await p.waitForTimeout(400);
  for (const k of await p.$$eval("[data-k]", (e) => e.map((x) => x.dataset.k))) { const l = p.locator(k.includes("two buttons") ? ".glass-chip[data-removable]" : `[data-k="${k}"]`); await l.scrollIntoViewIfNeeded(); const bx = await l.boundingBox(), M = 6, X = Math.floor(bx.x) - M, Y = Math.floor(bx.y) - M, W = Math.ceil(bx.x + bx.width) + M - X, H = Math.ceil(bx.y + bx.height) + M - Y;
    const shot = async () => read(await p.screenshot({ clip: { x: X, y: Y, width: W, height: H } })); const at = [bx.x + bx.width * (k.includes("two buttons") ? 0.25 : 0.5), bx.y + bx.height / 2];
    await p.mouse.move(2, 897); await p.waitForTimeout(320); const rest = await shot(); await p.mouse.move(...at); await p.waitForTimeout(380); const hover = await shot();
    // a frame clock over the control's own fill and its two layers
    await l.evaluate((e) => { const say = () => ["", "::before", "::after"].map((q) => { const s = getComputedStyle(e, q || null); return `${s.backgroundColor}|${s.backgroundImage}|${s.opacity}`; }).join(";"); const seen = (window.__seen = [say()]); window.__go = true; const t = () => { const v = say(); if (v !== seen.at(-1)) seen.push(v); if (window.__go) requestAnimationFrame(t); }; requestAnimationFrame(t); });
    await p.mouse.down(); await p.waitForTimeout(380); const press = await shot(); const a = await p.evaluate(() => { const n = window.__seen.length; window.__seen.length = 1; return n; });
    const st = await l.evaluate((e) => [getComputedStyle(e).scale, getComputedStyle(e).transform].join(" ")); await p.mouse.move(2, 897); await p.mouse.up(); await p.waitForTimeout(420); await p.evaluate(() => (window.__go = false));
    // the way out on a press of its own: in WebKit a picture taken while two of these were held stopped the clock (leave.mjs)
    await p.mouse.move(...at); await p.waitForTimeout(260); await p.mouse.down(); await p.waitForTimeout(300); await l.evaluate((e) => { const say = () => ["", "::before", "::after"].map((q) => { const s = getComputedStyle(e, q || null); return `${s.backgroundColor}|${s.backgroundImage}|${s.opacity}`; }).join(";"); const seen = (window.__seen = [say()]); window.__go = true; const t = () => { const v = say(); if (v !== seen.at(-1)) seen.push(v); if (window.__go) requestAnimationFrame(t); }; requestAnimationFrame(t); });
    await p.mouse.move(2, 897); await p.mouse.up(); await p.waitForTimeout(420); const z = await p.evaluate(() => { window.__go = false; return window.__seen.length; }); await p.evaluate(() => document.activeElement?.blur()); n++;
    // along the control's middle line, clear of its words: the ground at a quarter of the way in
    const y = H / 2, L = bx.x - X, w = bx.width, q = Math.min(5, w / 6), g = (m) => px(m, L + q, y); let outside = 0;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (i < M - 1 || j < M - 1 || i > W - M || j > H - M) outside = Math.max(outside, far(px(hover, i, j), px(press, i, j)));
    let all = 0; for (let j = M; j < H - M; j++) for (let i = M; i < W - M; i++) all = Math.max(all, far(px(hover, i, j), px(press, i, j)));
    // the ground, 4 px in from the edge all round: the middle value, since a word may stand on some of them
    const ring = []; for (let i = 4; i < w - 4; i += 3) ring.push([L + i, bx.y - Y + 4], [L + i, bx.y - Y + bx.height - 5]); for (let j = 4; j < bx.height - 4; j += 3) ring.push([L + 4, bx.y - Y + j], [L + w - 5, bx.y - Y + j]);
    const sorted = ring.map(([i, j]) => far(px(hover, i, j), px(press, i, j))).sort((m, n) => m - n), moved = sorted[sorted.length >> 1], // a side's strip, top to bottom: the most any row of it moved, since a word that stands on a row moves less than the ground
      side = (x) => Math.max(...Array.from({ length: 17 }, (_, i) => Math.round(bx.y - Y + bx.height * (0.1 + i * 0.05))).map((j) => far(px(hover, x, j), px(press, x, j)))), edge = [0, 1, 2].map((i) => side(Math.ceil(L) + i)).concat([0, 1, 2].map((i) => side(Math.floor(L + w) - 1 - i))), bad = [];
    if (part === "sites") { if (moved < 8) bad.push(`a press moves ${moved}`); if (edge.some((e) => e > moved + 3)) bad.push(`an edge moves ${edge}`); if (edge.some((e, i) => i % 3 === 2 && e < moved - 4) && !/tile on/.test(k)) bad.push(`an edge is left at ${edge} of ${moved}`); if (a < 4 || z < 4) bad.push(`${a} and ${z} steps`); }
    if (!/^(none|1) none$/.test(st)) bad.push(`scale ${st}`); if (outside > 1) bad.push(`${outside} outside its box`);
    if (bad.length) red++; out.push({ theme, motion, part, k, rest: g(rest), hover: g(hover), press: g(press), moved, all, edge, outside, steps: [a, z], bad });
    if (part === "sites" || bad.length) console.log(`${bad.length ? "RED " : "ok  "}${label} ${engine} ${theme} ${motion === "reduce" ? "reduced " : ""}${part} ${k}: hover ${far(g(rest), g(hover))}, press ${moved} (${all}), edges ${edge}, ${a} and ${z} steps ${bad.join("; ")}`); }
} finally { await c.close(); } } } finally { await b.close(); S.close(); }
fs.writeFileSync(path.join(HERE, `../readings/moves-${label}-${engine}${process.env.TAG ?? ""}.json`), JSON.stringify(out).replaceAll("},{", "},\n{")); console.log(`${n} controls, ${red ? `RED ${red}` : "GREEN"}`); process.exit(red ? 1 : 0);
