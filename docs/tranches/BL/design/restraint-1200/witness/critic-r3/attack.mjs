// attack.mjs <build> [chromium|webkit] [width]: folds in the seats a site gives them, frame by frame.
import path from "node:path"; import { HERE, chromium, serve, webkit } from "./lib.mjs";
const [label, engine = "chromium"] = process.argv.slice(2), S = await serve(path.join(HERE, "builds", label));
const b = await (engine === "webkit" ? webkit : chromium).launch();
const errors = [];
try { for (const reduce of [false, true]) { const c = await b.newContext({ viewport: { width: 1440, height: 2400 }, reducedMotion: reduce ? "reduce" : "no-preference" }); try {
  const p = await c.newPage(); p.on("pageerror", (e) => errors.push(String(e))); p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await p.goto(`${S.base}/?scene=attack&theme=light`); await p.waitForFunction(() => window.__ready); await p.waitForTimeout(500);
  await p.evaluate(() => { window.film = (sel, ms, act) => new Promise((ok) => { const f = [], t0 = performance.now(); const el = () => { const e = document.querySelector(sel); return e?.matches("[role=region]") ? e : e?.querySelector("[role=region]") ?? e; }; const at = () => { const e = el(), r = e?.getBoundingClientRect(), n = document.querySelector(`[data-after="${sel.match(/"(.*?)"/)[1].replace(/acc-./, "single")}"]`)?.getBoundingClientRect().top; return [+(performance.now() - t0).toFixed(0), +(r?.height ?? -1).toFixed(1), n && +n.toFixed(1), e ? +(+getComputedStyle(e).opacity).toFixed(2) : 0]; }; f.push(at()); act(); const s = () => { f.push(at()); performance.now() - t0 < ms ? requestAnimationFrame(s) : ok(f); }; requestAnimationFrame(s); }); });
  const say = (n, f) => { const h = f.map((x) => x[1]), nx = f.map((x) => x[2] ?? 0), d = (a) => Math.max(...a.slice(1).map((v, i) => Math.abs(v - a[i]))); console.log(`${label} ${engine}${reduce ? " reduce" : ""} ${n}: ${h[0]} -> ${h.at(-1)}, ${new Set(h).size} heights, greatest step ${d(h).toFixed(1)}; after it, greatest step ${d(nx).toFixed(1)} of ${Math.abs(nx[0] - nx.at(-1)).toFixed(1)}; first ${h.slice(0, 4).join(",")} last ${h.slice(-3).join(",")}`); };
  const go = async (n, sel, key, v) => say(n, await p.evaluate(([sel, key, v]) => film(sel, 600, () => { window.__s[key].value = v; }), [sel, key, v]));
  for (const [n, k] of [["flex", "flex"], ["margin", "pad"], ["style", "pad"], ["wide", "pad"], ["nest", "nest"], ["rail", "rail"]]) { await go(`${n} close`, `[data-r="${n}"]`, k, false); await go(`${n} open`, `[data-r="${n}"]`, k, true); }
  for (const [n, k] of [["inner", "inner"], ["kept", "kept"], ["forced", "forced"], ["ka", "abs"]]) { await go(`${n} open`, `[data-r="${n}"]`, k, true); await go(`${n} close`, `[data-r="${n}"]`, k, false); }
  say("accordion swap, x leaving", await p.evaluate(() => film('[data-r="acc-x"]', 600, () => { window.__s.single.value = "y"; })));
  // both edges at once: a parent that closes while its child opens
  await p.evaluate(async () => { window.__s.nest.value = true; window.__s.inner.value = false; await new Promise((r) => setTimeout(r, 500)); });
  say("parent closes as child opens", await p.evaluate(() => film('[data-r="nest"]', 700, () => { window.__s.inner.value = true; window.__s.nest.value = false; })));
  // six turns, 30 ms apart
  say("six turns", await p.evaluate(() => film('[data-r="kept"]', 900, () => { let k = 0; const t = setInterval(() => { window.__s.kept.value = !window.__s.kept.value; if (++k === 6) clearInterval(t); }, 30); })));
  // unmounted mid-flight then shown again
  console.log(label, engine, reduce ? "reduce" : "", "kept alive, hidden mid-way:", JSON.stringify(await p.evaluate(async () => { const w = (ms) => new Promise((r) => setTimeout(r, ms)), s = window.__s; s.abs.value = true; await w(60); s.tab.value = "b"; await w(100); s.abs.value = false; await w(100); s.tab.value = "a"; await w(400); const e = document.querySelector('[data-r="ka"]'); const a = [e.dataset.state, e.hidden, e.dataset.armed ?? null, e.getBoundingClientRect().height]; s.abs.value = true; await w(500); return [a, [e.dataset.state, e.hidden, e.dataset.armed ?? null, e.getBoundingClientRect().height]]; })));
  // focus inside while it closes; disabled kept one
  console.log(label, engine, reduce ? "reduce" : "", "kept, disabled while closed, opened by its model:", JSON.stringify(await p.evaluate(async () => { const w = (ms) => new Promise((r) => setTimeout(r, ms)), s = window.__s; s.kept.value = false; await w(400); s.dis.value = true; await w(50); s.kept.value = true; await w(400); const e = document.querySelector('[data-r="kept"]'); const r = [e.dataset.state, e.getAttribute("hidden"), e.getBoundingClientRect().height, e.textContent.trim()]; s.dis.value = false; return r; })));
  await p.evaluate(async () => { window.__s.dlg.value = true; await new Promise((r) => setTimeout(r, 600)); });
  await go("in a dialog open", '[data-r="dcol"]', "dcol", true); await go("in a dialog close", '[data-r="dcol"]', "dcol", false);
} finally { await c.close(); } } } finally { await b.close(); S.close(); }
console.log("page errors", errors.length, errors.slice(0, 3).join(" | "));
