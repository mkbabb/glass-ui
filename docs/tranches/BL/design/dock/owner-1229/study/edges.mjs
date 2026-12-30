// node edges.mjs <port> <name> : counts the outlines one seat paints. It reads the colour along lines that leave
// the seat square to its border (24 points round it), from 9 px inside to 7 px outside, half a pixel apart, takes the
// median at each distance, and lists every place the colour turns by more than 0.8 (OKLab distance x 100) in 1 px.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const [port, name] = process.argv.slice(2);
const PAGES = [["canvas-tools", '.dock-icon-button[data-active]'], ["nav", '[aria-current="page"]'], ["dials", '.segmented-tab[data-active]'], ["action-row", '[aria-pressed="true"]'], ["rail", '.dock-icon-button[aria-pressed="true"]'], ["nav", ".dark-mode-toggle-button"]];
const b = await pw.chromium.launch(); const out = {};
const profile = async (p, el) => {
  const g = await el.evaluate((e) => { const m = e.closest(".dock-run")?.querySelector(".dock-run-mark"); const q = e.getBoundingClientRect(); const s = getComputedStyle(e); return { x: q.x, y: q.y, w: q.width, h: q.height, r: Math.min(parseFloat(s.borderTopLeftRadius) || 0, q.width / 2, q.height / 2) }; });
  const clip = { x: g.x - 12, y: g.y - 12, width: g.w + 24, height: g.h + 24 }; const buf = await p.screenshot({ clip });
  return p.evaluate(async ([u, g]) => {
    const i = new Image(); i.src = u; await i.decode(); const k = document.createElement("canvas"); k.width = i.width; k.height = i.height; const c = k.getContext("2d"); c.drawImage(i, 0, 0); const s = i.width / (g.w + 24);
    const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    const lab = ([r, G, b]) => { r = lin(r); G = lin(G); b = lin(b); const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * G + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * G + 0.1073969566 * b), S = Math.cbrt(0.0883024619 * r + 0.2817188376 * G + 0.6299787005 * b); return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * S, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * S, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * S]; };
    const lum = ([r, G, b]) => 0.2126 * lin(r) + 0.7152 * lin(G) + 0.0722 * lin(b);
    // points on the border with their outward normal
    const pts = []; const { w, h, r } = g; const n = 6;
    const cs = [[w - r, r, -90], [w - r, h - r, 0], [r, h - r, 90], [r, r, 180]];
    for (const [cx, cy, a0] of cs) for (let j = 0; j < n; j++) { const a = ((a0 + (90 * (j + 0.5)) / n) * Math.PI) / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a), Math.cos(a), Math.sin(a)]); }
    if (w - 2 * r > 6) for (const f of [0.2, 0.8]) { pts.push([r + (w - 2 * r) * f, 0, 0, -1], [r + (w - 2 * r) * f, h, 0, 1]); }
    const prof = [];
    for (let d = -9; d <= 7; d += 0.5) { const v = pts.map(([x, y, nx, ny]) => [...c.getImageData(Math.min(k.width - 1, Math.max(0, Math.round((x + nx * d + 12) * s - 0.5))), Math.min(k.height - 1, Math.max(0, Math.round((y + ny * d + 12) * s - 0.5))), 1, 1).data].slice(0, 3)); prof.push([d, [0, 1, 2].map((q) => v.map((z) => z[q]).sort((a, b) => a - b)[v.length >> 1])]); }
    const dE = (a, b) => { const A = lab(a), B = lab(b); return 100 * Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
    const steps = []; for (let j = 2; j < prof.length; j++) steps.push([prof[j - 1][0], dE(prof[j][1], prof[j - 2][1])]);
    const edges = []; for (let j = 0; j < steps.length; j++) if (steps[j][1] > 0.8 && steps[j][1] >= (steps[j - 1]?.[1] ?? 0) && steps[j][1] > (steps[j + 1]?.[1] ?? 0)) edges.push([steps[j][0], +steps[j][1].toFixed(1)]);
    const at = (d) => prof.find((q) => q[0] === d)[1]; const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
    return { box: [g.w, g.h, g.r].map((v) => +v.toFixed(1)), edges, in6: at(-6), in2: at(-2), out6: at(6), fillToDock: cr(at(-6), at(6)), strongestToDock: Math.max(...prof.filter((q) => q[0] > -5 && q[0] < 5).map((q) => cr(q[1], at(6)))) };
  }, ["data:image/png;base64," + buf.toString("base64"), g]);
};
try {
  for (const [page, sel] of PAGES) for (const scheme of ["light", "dark"]) {
    const c = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: scheme, deviceScaleFactor: 2, reducedMotion: "reduce" });
    const key = `${page} ${sel.includes("dark-mode") ? "theme toggle" : "current seat"} ${scheme}`; const o = (out[key] = {});
    try {
      const p = await c.newPage(); p.setDefaultTimeout(5000); await p.goto(`http://localhost:${port}/dock/${page}`, { waitUntil: "load", timeout: 40000 });
      const d = p.locator("main .glass-dock").first(); await d.waitFor({ timeout: 20000 }); await p.waitForTimeout(900);
      const s = d.locator(sel).filter({ visible: true }).last();
      o.rest = await profile(p, s);
      await s.hover({ force: true }); await p.waitForTimeout(900); o.hover = await profile(p, s);
      await p.mouse.down(); await p.waitForTimeout(300); o.press = await profile(p, s); await p.mouse.move(3, 3); await p.mouse.up();
      await p.keyboard.press("Tab"); await s.focus(); await p.waitForTimeout(700); o.focus = await profile(p, s);
    } catch (e) { o.err = String(e).slice(0, 160); } finally { await c.close(); }
  }
} finally { await b.close(); }
writeFileSync(new URL(`./shots/edges-${name}.json`, import.meta.url), JSON.stringify(out, null, 1));
for (const [k, o] of Object.entries(out)) console.log(name, "|", k, "|", o.err ?? "", ["rest", "hover", "press", "focus"].filter((q) => o[q]).map((q) => `${q}: ${o[q].edges.length} edges ${o[q].edges.map((e) => e[0] + "(" + e[1] + ")").join(" ")} fill ${o[q].fillToDock} best ${o[q].strongestToDock}`).join(" | "));
