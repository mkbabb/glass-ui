// hosts.mjs <label> [chromium|webkit]: the label of every control glass has, on every rung, in a Popover and in a Sheet, over the page, black and
// white, at rest, focused, hovered, hovered with the focus, and pressed; and in a menu each status word, the row's own word and its shortcut, on a row
// at rest, highlighted and pressed. Each is read off painted 6px squares under the words, the words taken out; the lowest square counts.
// In light --success, --warning and --info are marks: a word in one is listed, not gated. One browser, a context a page. Exit 1 under 4.5.
import fs from "node:fs"; import path from "node:path";
import { HERE, chromium, hex, mean, ratio, read, serve, webkit } from "./lib.mjs";
const [label, engine = "chromium"] = process.argv.slice(2); const S = await serve(path.join(HERE, "../../witness/builds", label)), rows = [];
const themes = (process.env.THEMES ?? "light,dark").split(",");
const b = await (engine === "webkit" ? webkit.launch() : chromium.launch({ args: ["--force-color-profile=srgb"] }));
try {
  for (const theme of themes) for (const width of (process.env.WIDTHS ?? "1440,390").split(",").map(Number)) for (const [ground, v] of [["paper", ""], ["black", "#000"], ["white", "#fff"]]) for (const scene of ["hosts", "hostpop", "hostsheet", "hostmenu"]) {
    const c = await b.newContext({ viewport: { width: width === 390 ? 470 : width, height: width === 390 ? 2400 : 1000 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    try {
      const p = await c.newPage(); await p.goto(`${S.base}/?scene=${scene}&theme=${theme}&ground=${encodeURIComponent(v)}`); await p.waitForFunction(() => window.__ready === true); await p.waitForTimeout(800);
      await p.addStyleTag({ content: "[data-i], [data-i] *, [data-t], [data-t] * { -webkit-text-fill-color: transparent !important; animation: none !important } * { transition: none !important } [data-i] svg { visibility: hidden }" });
      const say = async (h, state) => {
        const q = await h.evaluate((el) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode()) && !t.textContent.trim()); const r = document.createRange(); r.selectNode(t); const B = r.getBoundingClientRect(); const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); c.fillStyle = getComputedStyle(t.parentElement).color; c.fillRect(0, 0, 1, 1); return { ink: [...c.getImageData(0, 0, 1, 1).data], x: B.x, y: B.y, w: B.width, h: B.height, n: el.dataset.i ?? el.dataset.t }; });
        if (q.y < 0 || q.x < 0 || q.y + q.h > p.viewportSize().height || q.x + q.w > p.viewportSize().width) throw new Error(`${scene} ${theme} ${width} ${ground} ${q.n} ${state} stands outside the screen: ${JSON.stringify(q)}`);
        const im = read(await p.screenshot({ clip: { x: Math.floor(q.x), y: Math.floor(q.y), width: Math.ceil(q.w), height: Math.ceil(q.h) } })), a = q.ink[3] / 255; let low = 99, plate;
        for (let y = 0; y + 6 <= im.height; y += 6) for (let x = 0; x + 6 <= im.width; x += 6) { const g = mean(im, x, y, 6, 6), k = q.ink.slice(0, 3).map((n, i) => n * a + g[i] * (1 - a)), r = ratio(k, g); if (r < low) { low = r; plate = hex(g); } }
        const mark = theme === "light" && /row-(success|warning|info)/.test(q.n); rows.push({ theme, width, ground, n: q.n, state, low, plate, ink: hex(q.ink.slice(0, 3)), pass: mark && low < 4.5 ? null : low >= 4.5 });
      };
      const off = () => p.mouse.move(width === 390 ? 468 : 1438, 2);
      if (scene === "hostmenu") for (const h of await p.locator("[data-row]").all()) {
        const words = await h.locator("[data-t]").all(); await off(); await p.waitForTimeout(40); for (const w of words) await say(w, "rest");
        await h.hover(); await p.waitForTimeout(80); if ((await h.getAttribute("data-highlighted")) === null) throw new Error("the row is not highlighted"); for (const w of words) await say(w, "highlighted");
        await p.mouse.down(); for (const w of words) await say(w, "pressed"); await off(); await p.mouse.up();
      } else {
        await off(); for (const h of await p.locator("[data-t]").all()) await say(h, "rest");
        for (const h of await p.locator("[data-i]").all()) {
          await off(); await say(h, "rest"); await h.evaluate((e) => (e.matches("button, [tabindex]") ? e : e.querySelector("button, [tabindex]") ?? e).focus({ focusVisible: true })); await say(h, "focus");
          await h.hover(); await say(h, "focus hover"); await p.evaluate(() => document.activeElement?.blur()); await say(h, "hover"); await p.mouse.down(); await say(h, "press"); await off(); await p.mouse.up();
        }
      }
    } finally { await c.close(); }
  }
} finally { await b.close(); S.close(); }
fs.writeFileSync(path.join(HERE, `wk-hosts-${label}-${engine}${process.env.THEMES ? `-${process.env.THEMES}` : ""}.json`), JSON.stringify(rows).replaceAll("},{", "},\n{"));
const by = {}; for (const r of rows) { const k = `${r.theme} ${r.n} ${r.state}`; if (!by[k] || r.low < by[k].low) by[k] = r; }
for (const [k, r] of Object.entries(by)) if (r.low < 4.5) console.log(r.pass === null ? "mark" : "FAIL", r.low.toFixed(2), k, r.ground, r.width, r.plate, r.ink);
for (const t of themes) { const q = Object.values(by).filter((r) => r.theme === t && r.pass).sort((x, y) => x.low - y.low).slice(0, 4); console.log(t, "lowest that pass", q.map((r) => `${r.low} ${r.n} ${r.state}`).join(", ")); }
const n = (v) => rows.filter((r) => r.pass === v).length; console.log(`${n(true)} pass, ${n(false)} fail, ${n(null)} light status words listed: hosts ${label} ${engine}`); process.exit(n(false) ? 1 : 0);
