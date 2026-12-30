// tone.mjs <build label> [chromium|webkit]: the words of every Chip (seven tones, off and on) and ToggleGroup item at rest, under a pointer and pressed,
// against the plate under them, light and dark, on the page (app/, build.mjs). A red is a word under 4.5, or one that a press takes under
// what it read at rest where rest was already under (a tone is the site's own colour). Each press must also change the plate or the ink.
import fs from "node:fs"; import path from "node:path"; import { HERE, chromium, hex, mean, ratio, read, serve, webkit } from "./lib.mjs";
const [label, engine = "chromium"] = process.argv.slice(2), S = await serve(path.join(HERE, "builds", label)), out = []; let red = 0;
const b = await (engine === "webkit" ? webkit : chromium).launch();
try { for (const theme of ["light", "dark"]) { const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", colorScheme: theme }); await c.addInitScript((t) => { try { localStorage.setItem("vueuse-color-scheme", t); } catch {} }, theme); try {
  const p = await c.newPage(); await p.goto(`${S.base}/?scene=tones&theme=${theme}`); await p.waitForFunction(() => window.__ready); await p.waitForTimeout(500);
  for (const id of await p.evaluate(() => [...document.querySelectorAll("[data-i]")].map((e) => e.dataset.i))) {
    const h = p.locator(`[data-i="${id}"]`), box = await h.boundingBox(), at = {};
    for (const s of ["rest", "hover", "press"]) { if (s === "rest") await p.mouse.move(2, 890); else await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); if (s === "press") await p.mouse.down(); await p.waitForTimeout(300);
      const q = await h.evaluate((el) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode()) && !t.textContent.trim()); const r = document.createRange(); r.selectNodeContents(t); const b = r.getBoundingClientRect(), c = document.createElement("canvas").getContext("2d"); c.fillStyle = getComputedStyle(t.parentElement).color; c.fillRect(0, 0, 1, 1); return { ink: [...c.getImageData(0, 0, 1, 1).data], x: b.x, y: b.y, w: b.width, h: b.height }; });
      const st = await p.addStyleTag({ content: "[data-i], [data-i] * { -webkit-text-fill-color: transparent !important }" }); await p.waitForTimeout(60); const im = read(await p.screenshot({ clip: { x: Math.floor(q.x), y: Math.floor(q.y), width: Math.ceil(q.w), height: Math.ceil(q.h) } })); await st.evaluate((e) => e.remove());
      const g = mean(im, 0, 0, im.width, im.height), a = q.ink[3] / 255, ink = q.ink.slice(0, 3).map((v, i) => v * a + g[i] * (1 - a)); at[s] = { c: ratio(ink, g), ink: hex(ink), plate: hex(g) }; }
    await p.mouse.move(2, 890); await p.mouse.up(); const bad = [];
    for (const s of ["rest", "hover", "press"]) if (at[s].c < 4.5 && (s === "rest" ? false : at[s].c < at.rest.c - 0.3 || at.rest.c >= 4.5)) bad.push(`${s} ${at[s].c}`); if (at.rest.c < 4.5) bad.push(`(rest ${at.rest.c})`); if (at.press.ink === at.hover.ink && at.press.plate === at.hover.plate) bad.push("no tone");
    if (bad.some((x) => !x.startsWith("("))) red++; out.push({ theme, id, ...at, bad }); if (bad.length) console.log(`${label} ${engine} ${theme} ${id}: ${bad.join("; ")}   ${["rest", "hover", "press"].map((s) => `${at[s].ink}/${at[s].plate}`).join(" ")}`);
  } } finally { await c.close(); } } } finally { await b.close(); S.close(); }
fs.writeFileSync(path.join(HERE, `../readings/tone-${label}-${engine}.json`), JSON.stringify(out, null, 1)); console.log(`${out.length} labels, lowest ${Math.min(...out.flatMap((r) => [r.rest.c, r.hover.c, r.press.c]))}, ${red ? `RED ${red}` : "GREEN"}`); process.exit(red ? 1 : 0);
