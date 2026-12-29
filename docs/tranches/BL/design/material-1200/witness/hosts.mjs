// hosts.mjs <label> [chromium|webkit]: the words of everything glass draws, on everything it stands on, over the page, black and white.
//   labels: every control on every rung, in a Popover and in a Sheet, at rest, focused, hovered, hovered with the focus, and pressed;
//   rows: each coloured word, the row's own word, its shortcut, and a row that is red itself, on a row at rest, highlighted and pressed, in a menu
//     (glass, solid, firm, and with every row the current page), a Select, and a Command on the page, on every rung, in a Sheet and as the palette;
//   fields: value and placeholder, valid and invalid, on the page and on every rung, at rest, hovered, focused and both.
// Each is read off painted 6px squares under the words, the words taken out; the lowest square counts. A word that computes clear fails.
// In light --success, --warning and --info are marks: a word in one is listed, not gated. One browser, a context a page. Exit 1 under 4.5.
// SCENES, THEMES, WIDTHS, MOTION (reduce, no-preference) and NAMES (a pattern on a control's name) narrow or widen the run.
import fs from "node:fs"; import path from "node:path";
import { HERE, chromium, hex, mean, ratio, read, serve, webkit } from "./lib.mjs";
const [label, engine = "chromium"] = process.argv.slice(2); const S = await serve(path.join(HERE, "builds", label)), rows = [];
const env = (k, d) => (process.env[k] ?? d).split(","), themes = env("THEMES", "light,dark"), motions = env("MOTION", "reduce");
const ROWS = ["hostmenu", "hostmenu&solid=1", "hostmenu&firm=1", "hostmenu&cur=1", "hostselect", "hostcmds", "hostcmdsheet", "hostpalette"];
const SCENES = process.env.SCENES === "new" ? [...ROWS, "hostfields"] : env("SCENES", ["hosts", "hostpop", "hostsheet", ...ROWS, "hostfields"].join(","));
const b = await (engine === "webkit" ? webkit.launch() : chromium.launch({ args: ["--force-color-profile=srgb"] }));
const skip = new Set();
try {
  for (const motion of motions) for (const theme of themes) for (const width of env("WIDTHS", "1440,390").map(Number)) for (const [ground, v] of [["paper", ""], ["black", "#000"], ["white", "#fff"]]) for (const scene of SCENES) {
    const c = await b.newContext({ viewport: { width: width === 390 ? 470 : width, height: width === 390 ? 2400 : 1000 }, deviceScaleFactor: 1, reducedMotion: motion });
    try {
      const p = await c.newPage(), load = async () => { await p.goto(`${S.base}/?theme=${theme}&ground=${encodeURIComponent(v)}&scene=${scene}`); await p.waitForFunction(() => window.__ready === true); await p.waitForTimeout(800);
      await p.addStyleTag({ content: "[data-i], [data-i] *, [data-t], [data-t] *, [data-f] { -webkit-text-fill-color: transparent !important; animation: none !important; caret-color: transparent !important } * { transition: none !important } [data-i] svg { visibility: hidden } [data-i] { scale: 1 !important }" }); };
      await load();
      const say = async (h, state) => {
        const q = await h.evaluate((el) => {
          const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true }), of = (colour) => { c.clearRect(0, 0, 1, 1); c.fillStyle = colour; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data]; };
          if (el.dataset.f) { const B = el.getBoundingClientRect(), s = getComputedStyle(el); return { ink: of(getComputedStyle(el, el.dataset.f.includes("placeholder") ? "::placeholder" : undefined).color), x: B.x + parseFloat(s.paddingLeft), y: B.y + 6, w: 48, h: Math.min(B.height - 12, 24), n: el.dataset.f }; }
          const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode()) && !t.textContent.trim()); const r = document.createRange(); r.selectNode(t); const B = r.getBoundingClientRect(); return { ink: of(getComputedStyle(t.parentElement).color), x: B.x, y: B.y, w: B.width, h: B.height, n: el.dataset.i ?? el.dataset.t };
        });
        if (q.y < 0 || q.x < 0 || q.y + q.h > p.viewportSize().height || q.x + q.w > p.viewportSize().width) throw new Error(`${scene} ${theme} ${width} ${ground} ${q.n} ${state} stands outside the screen: ${JSON.stringify(q)}`);
        const im = read(await p.screenshot({ clip: { x: Math.floor(q.x), y: Math.floor(q.y), width: Math.ceil(q.w), height: Math.ceil(q.h) } })), a = q.ink[3] / 255; let low = 99, plate;
        for (let y = 0; y + 6 <= im.height; y += 6) for (let x = 0; x + 6 <= im.width; x += 6) { const g = mean(im, x, y, 6, 6), k = q.ink.slice(0, 3).map((n, i) => n * a + g[i] * (1 - a)), r = ratio(k, g); if (r < low) { low = r; plate = hex(g); } }
        const mark = theme === "light" && /row-(success|warning|info)/.test(q.n); rows.push({ motion, theme, width, ground, n: q.n, state, low, plate, ink: hex(q.ink.slice(0, 3)), pass: mark && low < 4.5 ? null : low >= 4.5 });
      };
      const off = () => p.mouse.move(width === 390 ? 468 : 1438, 2);
      if (ROWS.includes(scene) && !(await p.locator("[data-row]").count())) { // on the lanes ahead a Command in a Sheet opens with no list until a key is typed
        await p.locator(".command__input").first().click(); await p.keyboard.type("i"); await p.waitForTimeout(200); await p.keyboard.press("Backspace"); await p.waitForTimeout(300);
        if (!(await p.locator("[data-row]").count())) throw new Error(`${scene}: no rows to read`); skip.add(`${scene}: opened with no rows; a key brought them`); }
      if (ROWS.includes(scene)) { for (const [i, h] of (await p.locator("[data-row]").all()).entries()) {
        // on the lanes ahead a press in one Command empties the others on the page, so each starts on a fresh one
        if (scene === "hostcmds" && i && i % 7 === 0) await load(); // seven rows each
        const words = await h.locator("[data-t]").all(); if (ground !== "paper" && (await words[0].getAttribute("data-t")).startsWith("command on page|")) continue; // words on the bare page are the theme's own pair
        await off(); await p.waitForTimeout(40);
        if ((await h.getAttribute("data-highlighted")) === null) for (const w of words) await say(w, "rest"); else skip.add(`${scene}: its first row opens highlighted`);
        await h.hover(); await p.waitForTimeout(80); if ((await h.getAttribute("data-highlighted")) === null) throw new Error(`${scene}: the row is not highlighted`); for (const w of words) await say(w, "highlighted");
        if (scene === "hostselect") continue; // a press picks the row and shuts the list
        await p.mouse.down(); for (const w of words) await say(w, "pressed"); await off(); await p.mouse.up();
      } } else {
        await off(); for (const h of await p.locator("[data-t]").all()) await say(h, "rest");
        for (const h of await p.locator("[data-f]").all()) { await off(); await say(h, "rest"); await h.hover(); await say(h, "hover"); await h.focus(); await say(h, "focus hover"); await off(); await say(h, "focus"); await h.blur(); }
        for (const h of await p.locator("[data-i]").all()) { if (process.env.NAMES && !(await h.getAttribute("data-i")).match(process.env.NAMES)) continue;
          await off(); await say(h, "rest"); await h.evaluate((e) => (e.matches("button, [tabindex]") ? e : e.querySelector("button, [tabindex]") ?? e).focus({ focusVisible: true })); await say(h, "focus");
          await h.hover(); await say(h, "focus hover"); await p.evaluate(() => document.activeElement?.blur()); await say(h, "hover"); await p.mouse.down(); await say(h, "press"); await off(); await p.mouse.up();
        }
      }
    } finally { await c.close(); }
  }
} finally { await b.close(); S.close(); }
fs.writeFileSync(path.join(HERE, `../readings/hosts-${label}-${engine}${process.env.TAG ?? ""}.json`), JSON.stringify(rows).replaceAll("},{", "},\n{"));
const by = {}; for (const r of rows) { const k = `${r.theme} ${r.n} ${r.state}`; if (!by[k] || r.low < by[k].low) by[k] = r; }
for (const [k, r] of Object.entries(by)) if (r.low < 4.5) console.log(r.pass === null ? "mark" : "FAIL", r.low.toFixed(2), k, r.ground, r.width, r.motion, r.plate, r.ink);
for (const t of themes) { const q = Object.values(by).filter((r) => r.theme === t && r.pass).sort((x, y) => x.low - y.low).slice(0, 4); console.log(t, "lowest that pass", q.map((r) => `${r.low} ${r.n} ${r.state}`).join(", ")); }
for (const x of skip) console.log(x);
const n = (v) => rows.filter((r) => r.pass === v).length; console.log(`${n(true)} pass, ${n(false)} fail, ${n(null)} light status words listed: hosts ${label} ${engine} ${motions}`); process.exit(n(false) ? 1 : 0);
