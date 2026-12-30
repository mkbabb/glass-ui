// parts.mjs <demo label> [chromium|webkit]: every control the demo mounts, hovered, pressed and opened, over the built demo.
// Red when a hover or a press outside the exceptions changes scale, transform, translate or a filter; when a press shows no change of tone past
// the hover, or cuts to it with nothing running; when any animation or transition outside the dock runs a filter; when a removed token resolves on the page. It lists the
// animations it saw (property, longest clock), the most on one element at once, and every exception with its name.
// One browser, a context a cell. THEMES, WIDTHS, MOTION and ROUTES narrow it; PLANT adds a sheet of its own.
import fs from "node:fs"; import path from "node:path"; import { HERE as _H, chromium, serve, webkit } from "../lib.mjs";
const HERE = path.join(_H, "critic-r1"); const [label, engine = "chromium"] = process.argv.slice(2), S = await serve(path.join(HERE, "../demo", label)), env = (k, d) => (process.env[k] ?? d).split(",");
const ROUTES = env("ROUTES", fs.readFileSync(path.join(HERE, "../routes.txt"), "utf8").trim().split("\n").join(","));
const GONE = ["--glass-specular-size", "--glass-specular-x", "--specular-x", "--scale-press", "--scale-press-sm", "--scale-hover", "--glass-reveal-blur", "--enter-overlay-blur", "--enter-menu-blur", "--enter-menu-slide", "--enter-tooltip-blur", "--top-layer-enter-blur"];
const init = () => {
  const sig = (e) => { let n = e; while (n && !n.dataset?.slot && !n.dataset?.engagement && n.parentElement && !(n.className?.baseVal ?? n.className)) n = n.parentElement; return `${n?.dataset?.slot ?? ""}.${String(n?.className?.baseVal ?? n?.className ?? "").split(" ").slice(0, 2).join(".")}`; };
  window.__sig = sig; window.__an = {}; window.__most = {}; window.__ran = new Set();
  window.__exc = (e) => (e.closest?.(".glass-dock, .dock-indicator, [data-dock]") ? "dock" : e.closest?.('.slider, [data-slot^="slider"], .slider-shell') ? "slider" : e.closest?.('[data-slot^="number-field"], .number-field') ? "number-field" : e.closest?.(".sortable-list, .sortable-ghost") ? "sortable" : "");
  const tick = () => { const per = new Map(); for (const a of document.getAnimations?.() ?? []) { if (a.playState !== "running" || !a.effect) continue; const el = a.effect.target; if (!el) continue; if (window.__on && a.effect.getComputedTiming().iterations !== Infinity && (window.__on.contains(el) || el.contains(window.__on))) window.__ran.add(`${sig(el)}${a.effect.pseudoElement ?? ""}|${a.transitionProperty ?? a.animationName}`); const props = a.transitionProperty ? [a.transitionProperty] : [...new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k)))].filter((k) => !/^(offset|easing|composite|computedOffset)$/.test(k)); const t = a.effect.getComputedTiming(); for (const q of props) { const k = `${window.__exc(el)}|${sig(el)}${a.effect.pseudoElement ?? ""}|${q}`; const ms = Math.round(+t.duration + (+t.delay || 0)); if (!(k in window.__an) || window.__an[k] < ms) window.__an[k] = t.iterations === Infinity ? -1 : ms; } if (t.iterations !== Infinity) { const c = el; per.set(c, (per.get(c) ?? 0) + (/translate|scale|rotate|transform|rows|width|height/.test(props.join()) ? 1 : 0)); } } for (const [e, n] of per) { const k = sig(e); if (n > (window.__most[k] ?? 0)) window.__most[k] = n; } requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  window.__snap = (el) => [el, ...el.querySelectorAll("*")].slice(0, 40).flatMap((e, i) => ["", "::before", "::after"].map((p) => { const c = getComputedStyle(e, p || undefined); if (p && c.content === "none") return null; const id = (s) => (s === "none" || /^1( 1)*$/.test(s) || /^0px( 0px)*$/.test(s) || s === "matrix(1, 0, 0, 1, 0, 0)" ? "-" : s); return { i, p, scale: id(c.scale), transform: id(c.transform), translate: id(c.translate), filter: c.filter, tone: [c.backgroundColor, c.backgroundImage, c.color, c.opacity, c.borderTopColor, c.boxShadow, c.fill, c.textDecorationLine].join(";") }; })).filter(Boolean);
};
const b = await (engine === "webkit" ? webkit : chromium).launch(), out = {}; let red = 0;
try {
  for (const motion of env("MOTION", "no-preference,reduce")) for (const theme of env("THEMES", "light,dark")) for (const width of env("WIDTHS", "1440,390").map(Number)) {
    const cell = `${motion === "reduce" ? "reduce" : "motion"} ${theme} ${width}`, done = new Set(), R = (out[cell] = { bad: [], exceptions: {}, controls: 0, list: [], skips: [], runs: {}, animations: {}, most: {} });
    const c = await b.newContext({ viewport: { width, height: 900 }, colorScheme: theme, reducedMotion: motion });
    try {
      await c.addInitScript((t) => { try { localStorage.setItem("vueuse-color-scheme", t); } catch {} }, theme); await c.addInitScript(init); if (process.env.PLANT) await c.addInitScript((css) => addEventListener("DOMContentLoaded", () => { const e = document.createElement("style"); e.textContent = css; document.head.append(e); }), process.env.PLANT);
      const p = await c.newPage(); p.setDefaultTimeout(4000);
      for (const route of ROUTES) {
        await p.goto(S.base + route); await p.waitForSelector("main h1", { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(500);
        if (route === ROUTES[0]) { const left = await p.evaluate((g) => g.filter((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim()), GONE); if (left.length) R.bad.push(`tokens: ${left.join(" ")}`); if (await p.evaluate(() => !!document.querySelector(".glass-specular-track"))) R.bad.push("gleam: .glass-specular-track on the page"); }
        const list = await p.evaluate(() => [...document.querySelectorAll('button, [role="button"], [role="option"], [role="tab"], [data-engagement="pressed"], [data-engagement="chosen"], [data-engagement="disclosed"]')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(e).visibility === "visible" && !e.matches(":disabled, [data-disabled], [aria-disabled=true]") && !e.closest("[inert], [aria-hidden=true]"); }).map((e, i) => { e.dataset.w = i; const on = e.getAttribute("aria-pressed") ?? e.getAttribute("aria-selected") ?? e.getAttribute("aria-checked") ?? ""; return { i, k: `${window.__sig(e)} ${e.dataset.emphasis ?? ""} ${e.dataset.tone ?? ""} ${on}`, exc: window.__exc(e), slot: e.dataset.slot ?? "", site: !e.dataset.engagement && !e.dataset.slot, held: e.matches('.segmented-tab[data-active], [data-active][role=tab], .goo-blob-hit'), opens: e.hasAttribute("aria-haspopup") || e.hasAttribute("aria-expanded") }; }));
        for (const q of list) {
          if (done.has(q.k)) continue; done.add(q.k); const h = p.locator(`[data-w="${q.i}"]`).first();
          try {
            await h.scrollIntoViewIfNeeded({ timeout: 1500 }); const bx = await h.boundingBox(); if (!bx) continue; const x = bx.x + Math.min(bx.width / 2, bx.width - 3), y = bx.y + bx.height / 2;
            if (!(await h.evaluate((e, [x, y]) => { const t = document.elementFromPoint(x, y); return !!t && (e === t || e.contains(t)); }, [x, y]))) { done.delete(q.k); continue; }
            await p.mouse.move(1, 1); await p.waitForTimeout(motion === "reduce" ? 180 : 240); const rest = await h.evaluate((e) => window.__snap(e));
            await p.mouse.move(x, y); await p.waitForTimeout(280); const hover = await h.evaluate((e) => window.__snap(e));
            await h.evaluate((e) => { window.__ran = new Set(); window.__on = e; }); await p.mouse.down(); await p.waitForTimeout(280); const ran = await p.evaluate(() => [...window.__ran]).catch(() => null); const press = await h.evaluate((e) => window.__snap(e)).catch(() => null); const shown = await p.evaluate((i) => { const m = document.querySelector("[data-press]"); return !!m && !m.closest(`[data-w="${i}"]`) && !m.querySelector(`[data-w="${i}"]`); }, q.i).catch(() => false); const mark = await h.evaluate((e) => e.hasAttribute("data-press")).catch(() => null);
            if (q.opens) await p.mouse.up(); else { await p.mouse.move(1, 1); await p.mouse.up(); }
            R.controls++; const moved = (a, z, w) => { for (const s of z) { const o = a.find((r) => r.i === s.i && r.p === s.p); if (!o) continue; for (const k of ["scale", "transform", "filter", ...(w === "press" ? ["translate"] : [])]) if (o[k] !== s[k]) return `${k}${s.p} ${o[k]} to ${s[k]}`; } return ""; };
            const hm = moved(rest, hover, "hover"), pm = press && !q.opens ? moved(hover, press, "press") : ""; const say = (m) => { if (q.exc) R.exceptions[`${q.exc}: ${m} at ${q.k}`] = route; else R.bad.push(`${m} at ${route} ${q.k}`); };
            if (hm) say(`hover ${hm}`); if (pm) say(`press ${pm}`);
            R.list.push(`${route} ${q.k}${shown ? " (shown on its part)" : ""}`); if (press && !shown && !q.exc && !q.site && !q.held && !press.some((s) => { const o = hover.find((r) => r.i === s.i && r.p === s.p); return !o || o.tone !== s.tone; })) say(`no tone${mark ? "" : " and no data-press"}`);
            if (press && ran && !q.exc && !q.site && !q.held && !ran.length && press.some((s) => { const o = hover.find((r) => r.i === s.i && r.p === s.p); return o && o.tone !== s.tone; })) say("the press cuts: nothing ran"); if (ran) R.runs[q.k] = Math.max(R.runs[q.k] ?? 0, ran.filter((x) => !/outline/.test(x)).length);
            if (q.opens) { await p.waitForTimeout(420); await p.keyboard.press("Escape"); await p.waitForTimeout(420); if (!p.url().endsWith(route)) { await p.goto(S.base + route); await p.waitForTimeout(500); break; } }
          } catch (e) { R.skipped = (R.skipped ?? 0) + 1; R.skips.push(`${route} ${q.k}: ${String(e.message).split("\n")[0].slice(0, 120)}`); await p.keyboard.press("Escape").catch(() => {}); }
        }
        const { an, most } = await p.evaluate(() => ({ an: window.__an, most: window.__most })); for (const [k, v] of Object.entries(an)) R.animations[k] = Math.max(v, R.animations[k] ?? -2); for (const [k, v] of Object.entries(most)) if (v > 1) R.most[k] = Math.max(v, R.most[k] ?? 0);
      }
      for (const k of Object.keys(R.animations)) if (/\|(filter|webkitFilter)$/.test(k)) { if (/^dock|goo-blob/.test(k)) R.exceptions[`animation ${k}`] = 1; else R.bad.push(`animation ${k}`); }
    } finally { await c.close(); }
    R.bad = [...new Set(R.bad)]; red += R.bad.length; console.log(`${label} ${engine} ${cell}: ${R.controls} controls, ${R.skipped ?? 0} skipped, ${R.bad.length} red`); for (const m of R.bad.slice(0, 60)) console.log(`   ${m}`.slice(0, 260));
  }
} finally { await b.close(); S.close(); }
fs.writeFileSync(path.join(HERE, `../../readings/critic-r1/parts-${label}-${engine}${process.env.TAG ?? ""}.json`), JSON.stringify(out, null, 1)); console.log(red ? `RED ${red}` : "GREEN"); process.exit(red ? 1 : 0);
