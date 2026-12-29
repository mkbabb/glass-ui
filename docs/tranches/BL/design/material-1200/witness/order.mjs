// order.mjs <label> [chromium|webkit]: how far a primary Button's plate stands from the ground beside its secondary's, neutral and red, on the page
// and on every rung, over the page, black and white, at rest, hovered and pressed, with and without Reduce Motion; and each Button's edge against
// the ground, the better of its border and its plate. GATED in dark over the page on the page, a Card and a resting plate: the primary stands off
// further. The rest is listed. Exit 1 on a gated pair out of order.
import fs from "node:fs"; import path from "node:path"; import { HERE, chromium, webkit, hex, mean, ratio, read, serve, dE } from "./lib.mjs";
const [label, engine = "chromium"] = process.argv.slice(2), S = await serve(path.join(HERE, "builds", label)), rows = [];
const b = await (engine === "webkit" ? webkit.launch() : chromium.launch({ args: ["--force-color-profile=srgb"] }));
try { for (const motion of ["reduce", "no-preference"]) for (const theme of ["light", "dark"]) for (const [ground, v] of [["paper", ""], ["black", "#000"], ["white", "#fff"]]) {
  const c = await b.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, reducedMotion: motion });
  try { const p = await c.newPage(); await p.goto(`${S.base}/?scene=order&theme=${theme}&ground=${encodeURIComponent(v)}`); await p.waitForFunction(() => window.__ready === true); await p.waitForTimeout(700);
    await p.addStyleTag({ content: "[data-b],[data-b] *{-webkit-text-fill-color:transparent!important;animation:none!important}*{transition:none!important}[data-b]{scale:1!important}" });
    const got = {}; const off = () => p.mouse.move(1438, 2);
    for (const h of await p.locator("[data-b]").all()) { const n = await h.getAttribute("data-b"), r = await h.boundingBox();
      const at = async () => { const im = read(await p.screenshot()), y = r.y + r.height / 2; const plate = mean(im, r.x + 8, y - 4, 4, 8), host = mean(im, r.x - 7, y - 2, 3, 4); let edge = ratio(plate, host); for (let i = -1; i < 4; i++) edge = Math.max(edge, ratio(mean(im, r.x + i, y - 3, 1, 6), host)); return { plate, host, edge }; };
      await off(); const rest = await at(); await h.hover(); const hover = await at(); await p.mouse.down(); const press = await at(); await off(); await p.mouse.up(); got[n] = { rest, hover, press }; }
    for (const k of Object.keys(got).filter((k) => k.endsWith("primary"))) for (const s of ["rest", "hover", "press"]) { const P = got[k][s], Q = got[k.replace("primary", "secondary")][s], [host, tone] = k.split("|"), d = (x) => dE(x.plate, got[k].rest.host);
      rows.push({ motion, theme, ground, host, tone, s, primary: d(P), secondary: d(Q), ok: d(P) > d(Q), gate: theme === "dark" && ground === "paper" && ["page", "glass-card", "glass-resting"].includes(host), pe: P.edge, qe: Q.edge, hex: [P.plate, Q.plate, P.host].map(hex).join(" ") }); }
  } finally { await c.close(); } } } finally { await b.close(); S.close(); }
fs.writeFileSync(path.join(HERE, `../readings/order-${label}-${engine}.json`), JSON.stringify(rows).replaceAll("},{", "},\n{"));
const t = {}; for (const r of rows) { const k = `${r.theme} ${r.ground} ${r.tone}`; (t[k] ??= [0, 0, 99, 99])[r.ok ? 0 : 1]++; t[k][2] = Math.min(t[k][2], r.pe); t[k][3] = Math.min(t[k][3], r.qe); }
for (const [k, [y, n, pe, qe]] of Object.entries(t)) console.log(`${k}: ${y} in order, ${n} not; lowest edge ${pe} primary, ${qe} secondary`);
for (const r of rows) if (r.gate) console.log(r.ok ? "ok  " : "FAIL", r.host, r.tone, r.s, r.motion, r.primary, r.secondary, r.hex);
const bad = rows.filter((r) => r.gate && !r.ok).length, g = rows.filter((r) => r.gate).length; console.log(`${g - bad} of ${g} gated pairs in order: order ${label} ${engine}`); process.exit(bad ? 1 : 0);
