// fold.mjs <engine> <out.json>: keyframes.js's own landFold and landStart (origin/master, useFoldLanding.ts) on a FadingScroll in a
// rail of its shape: a flex column with a fixed height, the port (flex 0 1 auto, 8 px of scroll padding at its foot, rows 8 px
// apart) and an opaque ribbon under it. Before: the page at names' commit, where the feather is 11.5.0's, with the site's switching.
// After: the head's page, `box-sizing: border-box` and both feathers on, as SITES.md asks. Reads the row the fold lands on.
import { createRequire } from "node:module"; import { readFileSync, writeFileSync } from "node:fs"; import { dirname, join } from "node:path"; import { fileURLToPath } from "node:url";
import { serve } from "../../w/scroll/tools/serve.mjs";
const H = dirname(fileURLToPath(import.meta.url)), L = join(H, "../..");
const req = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json"); const pw = req("playwright"), { PNG } = req("pngjs"), ts = req("typescript");
const src = readFileSync(join(H, "useFoldLanding.origin-master.ts"), "utf8").replace(/^import .*$/gm, "").replace(/\/\*\* The rail's landed edges, provided[\s\S]*$/, "").replace(/^export /gm, "");
const js = ts.transpile(src, { target: 99, module: 99 }) + ";window.__fold={landFold,landStart};";
const [engine, outFile] = process.argv.slice(2); const out = { engine, at: new Date().toString(), rows: [] };
const browser = await pw[engine].launch({ headless: true }); out.version = browser.version();
try { for (const [side, dist] of [["before", "dist-names"], ["after", "dist-head"], ["tried", "dist-head"], ["held", "dist-head"]]) {
  const server = await serve(join(L, "w/scroll/trees", dist));
  try { for (const scheme of ["light", "dark"]) for (const feather of side === "tried" || side === "held" ? ["0.5rem"] : ["1rem", "0.5rem"]) for (const room of [300, 420, 505, 560]) for (const rm of ["no-preference", "reduce"]) {
    if (rm === "reduce" && room !== 420) continue;
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: rm });
    try { const page = await ctx.newPage(); await page.goto(`http://127.0.0.1:${server.address().port}/?c=fade&which=y&scheme=${scheme}`); await page.waitForFunction(() => window.__ready === true);
      await page.addScriptTag({ content: js });
      const r = await page.evaluate(async ([side, feather, room]) => {
        const port = document.querySelector("[data-testid=port]"), host = document.querySelector("[data-testid=host]"); const raf = () => new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q)));
        host.style.cssText = `position:absolute;left:40px;top:60px;width:300px;height:${room}px;background:#fff;display:flex;flex-direction:column;box-shadow:none`;
        port.style.cssText = `flex:0 1 auto;min-block-size:0;display:flex;flex-direction:column;gap:8px;scroll-padding-block-end:8px;overflow-y:auto;--fade-scroll-width:${feather};${side !== "before" ? "box-sizing:border-box;" : ""}${side === "tried" || side === "held" ? "margin-block-end:0" : ""}`;
        port.replaceChildren(...Array.from({ length: 14 }, (_, i) => { const d = document.createElement("div"); d.textContent = "Row " + i; d.style.cssText = "flex:none;height:40px;box-sizing:border-box;border:2px solid #000;background:#000;color:#000;font:14px/20px sans-serif;padding:8px"; return d; }));
        document.querySelector("[data-testid=ribbon]")?.remove(); const rib = document.createElement("div"); rib.dataset.testid = "ribbon"; rib.style.cssText = "flex:none;height:40px;border-top:1px solid #888"; host.append(rib);
        port.toggleAttribute("data-fade-start", true); port.toggleAttribute("data-fade-end", true); port.scrollTop = 0; await raf();
        const landed = window.__fold.landFold(port);
        if (side === "before" && landed === "foot") port.toggleAttribute("data-fade-end", false); // the site's own switch
        if (side === "held" && landed === "foot") port.style.setProperty("--fade-end", "0px"); // the feather goes and its room stays
        await raf(); await new Promise((q) => setTimeout(q, 250));
        const p = port.getBoundingClientRect(), R = rib.getBoundingClientRect();
        // the row the fold landed on: the last whose foot stands inside the port
        const rows = [...port.children].map((e) => e.getBoundingClientRect()); const i = rows.findLastIndex((b) => b.bottom <= p.bottom + 0.5);
        const top = { landed, cap: port.style.maxBlockSize, port: [p.top, p.bottom], ribbon: R.top, row: i, rowTop: rows[i].top, foot: rows[i].bottom };
        return top;
      }, [side, feather, room]);
      const head = async () => { const h = await page.evaluate(async (side) => { const port = document.querySelector("[data-testid=port]"); const raf = () => new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q)));
          port.toggleAttribute("data-fade-end", true); port.style.maxBlockSize = ""; await raf(); port.scrollTop = 1e5; await raf(); const headed = window.__fold.landStart(port); const y0 = port.lastElementChild.getBoundingClientRect().top; if (side === "before" && headed) port.toggleAttribute("data-fade-start", false); if (side === "held") { port.style.removeProperty("--fade-end"); if (headed) port.style.setProperty("--fade-start", "0px"); }
          await raf(); await new Promise((q) => setTimeout(q, 250)); const p = port.getBoundingClientRect(); const b = [...port.children].map((e) => e.getBoundingClientRect()).find((b) => b.top >= p.top - 0.5); return { moved: port.lastElementChild.getBoundingClientRect().top - y0, headed, portTop: p.top, rowTop: b.top }; }, side);
        const g = PNG.sync.read(await page.screenshot({ clip: { x: 200, y: Math.round(h.rowTop), width: 1, height: 40 } })); h.fadedPx = Array.from({ length: 40 }, (_, i) => g.data[i * 4]).filter((v) => v > 12).length; h.edgeInk = g.data[4]; return h; };
      const png = PNG.sync.read(await page.screenshot({ clip: { x: 200, y: Math.round(r.rowTop), width: 1, height: 40 } })); const px = Array.from({ length: 40 }, (_, i) => png.data[i * 4]);
      if (scheme === "light" && room === 420 && rm !== "reduce") await page.screenshot({ path: outFile.replace(/json$/, `${side}-${feather}.png`), clip: { x: 20, y: 40, width: 340, height: 480 } });
      r.fadedPx = px.filter((v) => v > 12).length; r.footInk = px[38]; r.ribbonOverRow = +(r.foot - r.ribbon).toFixed(2);
      r.atEnd = await head(); const row = { side, scheme, feather, room, rm, ...r }; out.rows.push(row); console.log(JSON.stringify(row));
      if (0) await page.screenshot({ path: outFile.replace(/json$/, `${side}.png`), clip: { x: 20, y: 40, width: 340, height: 480 } });
    } finally { await ctx.close(); } }
  } finally { server.close(); } }
} finally { await browser.close(); writeFileSync(outFile, JSON.stringify(out, null, 1)); }
