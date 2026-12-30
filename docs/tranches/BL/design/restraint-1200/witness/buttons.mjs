// buttons.mjs <demo dist> <label> [chromium|webkit] [css file]: the label of every Button against its own plate. Four emphases, two
// tones, off and on, at rest, focused, hovered, pressed and focused while hovered, light and dark, with and without Reduce Motion, over the
// demo's own ground at four places of three routes (1440) and two (390), on a Card, and in the Buttons page's own stage. The plate is read under the words, with the words
// taken out of the paint, in 6px squares; the lowest square counts. ON names the mark an "on" cell sets (aria-pressed=true). One browser, a context a page. Exit 1 when any label reads under 4.5.
import fs from "node:fs"; import path from "node:path";
import { chromium, webkit, hex, mean, ratio, read, serve } from "./lib.mjs";
const [, , dist, label, engine = "chromium", cssFile = ""] = process.argv; const HERE = path.dirname(new URL(import.meta.url).pathname), css = cssFile ? fs.readFileSync(cssFile, "utf8") : "";
const S = await serve(dist); const b = await (engine === "webkit" ? webkit : chromium).launch(engine === "webkit" ? {} : { args: ["--force-color-profile=srgb"] }); const rows = [];
const EM = ["primary", "secondary", "quiet", "text"], TO = ["neutral", "destructive"];
try {
  for (const theme of (process.env.THEMES ?? "light,dark").split(",")) for (const [width, motion] of [[1440, "reduce"], [1440, "no-preference"], [390, "reduce"]]) for (const route of ["/display/buttons", "/forms/select", "/dock/nav"]) {
    if (motion !== "reduce" && route !== "/display/buttons") continue;
    const ctx = await b.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, colorScheme: theme, reducedMotion: motion });
    try {
      const p = await ctx.newPage(); await p.addInitScript((t) => { try { localStorage.setItem("vueuse-color-scheme", t); } catch {} }, theme);
      await p.goto(S.base + "/display/buttons"); await p.waitForSelector("[data-scenario=button-destructive-text]", { timeout: 20000 });
      const html = await p.evaluate(([EM, TO]) => TO.flatMap((t) => EM.map((e) => document.querySelector(`[data-scenario=button-${t}-${e}]`).outerHTML)), [EM, TO]);
      if (route !== "/display/buttons") { await p.goto(S.base + route); await p.waitForSelector("main h1", { timeout: 20000 }); }
      await p.addStyleTag({ content: `${css}\n[data-at] .button, [data-at] .button::before, [data-at] .button *, [data-own] .button, [data-own] .button::before, [data-own] .button * { transition: none !important; -webkit-text-fill-color: transparent !important; scale: 1 !important } [data-at] .button svg, [data-own] .button svg { visibility: hidden }` }); await p.waitForTimeout(1200);
      const ats = await p.evaluate(([html, w]) => {
        document.querySelector("main").style.visibility = "hidden"; document.querySelectorAll(".glass-dock").forEach((e) => (e.style.visibility = "hidden"));
        const ats = [], put = (host, at, x, y) => { ats.push(at); html.forEach((h, k) => { const d = document.createElement("div"); d.dataset.at = at; d.dataset.k = k; d.style.cssText = `position:${host === document.body ? "fixed" : "absolute"};left:${x + (k % 4) * (w > 600 ? 120 : 88)}px;top:${y + (k > 3 ? 48 : 0)}px;z-index:50`; d.innerHTML = h; host.append(d); }); };
        if (w > 600) [[60, 40], [860, 40], [60, 760], [860, 500]].forEach(([x, y], i) => put(document.body, `page ${i}`, x, y)); else [[8, 40], [8, 560]].forEach(([x, y], i) => put(document.body, `page ${i}`, x, y));
        const card = document.createElement("div"); card.className = "glass-card"; card.style.cssText = `position:fixed;left:${w > 600 ? 420 : 4}px;top:290px;width:${w > 600 ? 500 : 380}px;height:130px;z-index:49;border-radius:16px`; document.body.append(card); put(card, "card", w > 600 ? 10 : 4, 18); return ats;
      }, [html, width]); await p.waitForTimeout(400); if (route === "/display/buttons") ats.push("stage");
      for (const at of ats) for (let k = 0; k < 8; k++) for (const on of [false, true]) {
        if (on && motion !== "reduce") continue;
        const h = at === "stage" ? p.locator(`main [data-scenario=button-${TO[k > 3 ? 1 : 0]}-${EM[k % 4]}]`) : p.locator(`[data-at="${at}"][data-k="${k}"] .button`);
        if (at === "stage" && k === 0 && !on) await p.evaluate(() => { document.querySelector("main").style.visibility = ""; document.querySelectorAll("[data-at]").forEach((d) => (d.style.display = "none")); document.querySelectorAll("body > .glass-card").forEach((d) => (d.style.display = "none")); document.querySelector("main .buttons-stage").scrollIntoView({ block: "center" }); document.querySelectorAll("main .buttons-stage > .button").forEach((e) => e.parentElement.dataset.own = ""); }); await h.evaluate((e, on) => (on ? e.setAttribute(on[0], on[1]) : ["aria-pressed", "aria-current", "aria-expanded"].forEach((k) => e.removeAttribute(k))), on && (process.env.ON ?? "aria-pressed=true").split("=")); const r = await h.boundingBox();
        const say = async (state) => {
          const q = await h.evaluate((el) => { const w = document.createRange(); w.selectNodeContents(el); const t = [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()); if (t) w.selectNode(t); const b = w.getBoundingClientRect(); const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); c.fillStyle = getComputedStyle(el).color; c.fillRect(0, 0, 1, 1); return { ink: [...c.getImageData(0, 0, 1, 1).data], x: b.x, y: b.y, w: b.width, h: b.height }; });
          const im = read(await p.screenshot({ clip: { x: Math.floor(q.x), y: Math.floor(q.y), width: Math.ceil(q.w), height: Math.ceil(q.h) } })); let low = 99, plate; const a = q.ink[3] / 255;
          for (let y = 0; y + 6 <= im.height; y += 6) for (let x = 0; x + 6 <= im.width; x += 6) { const g = mean(im, x, y, 6, 6), ink = q.ink.slice(0, 3).map((v, i) => v * a + g[i] * (1 - a)), c = ratio(ink, g); if (c < low) { low = c; plate = hex(g); } }
          rows.push({ theme, width, motion, route, at, tone: TO[k > 3 ? 1 : 0], emphasis: EM[k % 4], on, state, ink: hex(q.ink.slice(0, 3)), plate, low, pass: low >= 4.5 });
        };
        await p.mouse.move(2, 896); await say("rest"); await h.evaluate((e) => e.focus({ focusVisible: true })); await say("focus"); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await say("focus hover");
        await h.evaluate((e) => e.blur()); await say("hover"); await p.mouse.down(); await say("press"); await p.mouse.move(2, 896); await p.mouse.up(); await p.waitForTimeout(170); /* the mark of a press stays 120 ms */
      }
    } finally { await ctx.close(); }
  }
} finally { await b.close(); S.close(); }
fs.writeFileSync(`${HERE}/../readings/contrast-${label}-${engine}${process.env.THEMES ? `-${process.env.THEMES}` : ""}.json`, JSON.stringify(rows).replaceAll("},{", "},\n{"));
for (const theme of (process.env.THEMES ?? "light,dark").split(",")) for (const tone of TO) for (const e of EM) for (const on of [false, true]) { const q = rows.filter((r) => r.theme === theme && r.tone === tone && r.emphasis === e && r.on === on); console.log(label, engine, theme, tone, e, on ? "on " : "off", ["rest", "focus", "hover", "focus hover", "press"].map((s) => { const c = q.filter((r) => r.state === s); return `${s} ${Math.min(...c.map((r) => r.low))}`; }).join("  "), q.some((r) => !r.pass) ? `FAIL ${q.filter((r) => !r.pass).length} of ${q.length}` : "pass"); }
const bad = rows.filter((r) => !r.pass).length; console.log(`${rows.length - bad}/${rows.length} contrast ${label} ${engine}`); process.exit(bad ? 1 : 0);
